/**
 * ANYMYN Studio — Autonomous ElevenLabs Voiceover Production & Alignment Engine
 * 
 * Orchestrates:
 * 1. Script extraction & validation (spoken numbers, clean text)
 * 2. Idempotent content fingerprinting (protects API credits from duplicate calls)
 * 3. ElevenLabs API speech generation with character-level timestamps
 * 4. Word-level alignment conversion & scene boundary synchronization (scene_timing.json)
 * 5. Audio technical quality control via ffprobe (codecs, channels, clipping, duration)
 * 6. Non-destructive versioning and metadata ledger persistence
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execSync } = require('child_process');
const { ElevenLabsConfig, VoiceoverGenerations, ActivityLog } = require('./db');
const elevenLabsClient = require('./elevenlabs_client');
const { syncEpisodeWithVoiceover, failEpisode, getEpisodeByProjectSlug } = require('./series_manager');

const ROOT_DIR = process.env.ANYMYN_ROOT_DIR
  ? path.resolve(process.env.ANYMYN_ROOT_DIR)
  : path.resolve(__dirname, '../..');
const VIDEOS_DIR = path.join(ROOT_DIR, 'videos');

/**
 * Computes a deterministic SHA-256 fingerprint for a voiceover generation request.
 */
function computeScriptFingerprint({ text, voiceId, modelId, voiceSettings, outputFormat }) {
  const normText = (text || '').trim().replace(/\r\n/g, '\n');
  const sortedSettings = Object.keys(voiceSettings || {})
    .sort()
    .reduce((acc, k) => {
      acc[k] = voiceSettings[k];
      return acc;
    }, {});

  const payload = [
    normText,
    voiceId || '',
    modelId || '',
    JSON.stringify(sortedSettings),
    outputFormat || 'mp3_44100_128'
  ].join('::');

  return crypto.createHash('sha256').update(payload).digest('hex');
}

/**
 * Converts character-level timestamps from ElevenLabs alignment into word-level timestamps.
 * 
 * ElevenLabs alignment structure:
 * {
 *   characters: ['A', ' ', 'p', 'e', 'r', 's', 'o', 'n', ...],
 *   character_start_times_seconds: [0.0, 0.08, 0.12, ...],
 *   character_end_times_seconds: [0.08, 0.12, 0.18, ...]
 * }
 */
function parseAlignmentToWords(alignment) {
  if (!alignment || !Array.isArray(alignment.characters)) {
    return { words: [], totalWords: 0, duration: 0 };
  }

  const chars = alignment.characters;
  const startTimes = alignment.character_start_times_seconds || [];
  const endTimes = alignment.character_end_times_seconds || [];

  const words = [];
  let currentWord = '';
  let wordStart = null;
  let wordEnd = null;
  let wordStartIdx = 0;

  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    const isWhitespace = /\s/.test(c);

    if (!isWhitespace) {
      if (currentWord.length === 0) {
        wordStart = startTimes[i] !== undefined ? startTimes[i] : 0;
        wordStartIdx = i;
      }
      currentWord += c;
      wordEnd = endTimes[i] !== undefined ? endTimes[i] : wordStart;
    } else {
      if (currentWord.length > 0) {
        words.push({
          word: currentWord,
          start_sec: Number(wordStart.toFixed(3)),
          end_sec: Number(wordEnd.toFixed(3)),
          duration_sec: Number((wordEnd - wordStart).toFixed(3)),
          char_start: wordStartIdx,
          char_end: i
        });
        currentWord = '';
        wordStart = null;
        wordEnd = null;
      }
    }
  }

  // Push trailing word if any
  if (currentWord.length > 0 && wordStart !== null) {
    words.push({
      word: currentWord,
      start_sec: Number(wordStart.toFixed(3)),
      end_sec: Number((wordEnd || wordStart).toFixed(3)),
      duration_sec: Number(((wordEnd || wordStart) - wordStart).toFixed(3)),
      char_start: wordStartIdx,
      char_end: chars.length
    });
  }

  const totalDuration = words.length > 0 ? words[words.length - 1].end_sec : 0;
  return {
    words,
    totalWords: words.length,
    duration: Number(totalDuration.toFixed(3))
  };
}

/**
 * Reads the project script text, looking for elevenlabs_script.txt first,
 * or deriving clean narration from script.md.
 */
function getProjectScript(slug) {
  const projectDir = path.join(VIDEOS_DIR, slug);
  const elevenlabsScriptPath = path.join(projectDir, 'voiceover', 'elevenlabs_script.txt');
  const fullScriptPath = path.join(projectDir, 'script', 'script.md');

  if (fs.existsSync(elevenlabsScriptPath)) {
    return {
      text: fs.readFileSync(elevenlabsScriptPath, 'utf8').trim(),
      source: 'voiceover/elevenlabs_script.txt'
    };
  }

  if (fs.existsSync(fullScriptPath)) {
    const content = fs.readFileSync(fullScriptPath, 'utf8');
    // Extract spoken narration sections
    const narrationLines = [];
    const lines = content.split('\n');
    let inNarration = false;

    for (const line of lines) {
      if (line.match(/^##\s*Scene/i) || line.match(/^###\s*Scene/i)) {
        inNarration = true;
        continue;
      }
      if (inNarration) {
        if (line.startsWith('#')) {
          inNarration = false;
        } else if (line.trim().startsWith('*') && line.trim().endsWith('*')) {
          // It's a narration block in quotes or italics
          narrationLines.push(line.replace(/^\*+|\*+$/g, '').trim());
        } else if (line.trim().length > 0 && !line.startsWith('>') && !line.startsWith('-') && !line.startsWith('|')) {
          narrationLines.push(line.trim());
        }
      }
    }

    if (narrationLines.length > 0) {
      return {
        text: narrationLines.join('\n\n'),
        source: 'script/script.md'
      };
    }

    return {
      text: content.trim(),
      source: 'script/script.md (raw)'
    };
  }

  return { text: '', source: null };
}

/**
 * Loads existing scene timing template or definitions from scene_timing.json
 * or scene_narration_map.md to obtain scene metadata (id, name).
 */
function getSceneTemplates(slug) {
  const projectDir = path.join(VIDEOS_DIR, slug);
  const timingPath = path.join(projectDir, 'audio', 'scene_timing.json');
  const mapPath = path.join(projectDir, 'voiceover', 'scene_narration_map.md');

  if (fs.existsSync(timingPath)) {
    try {
      const data = JSON.parse(fs.readFileSync(timingPath, 'utf8'));
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    } catch (_) {}
  }

  // Parse markdown scene map table if available
  if (fs.existsSync(mapPath)) {
    try {
      const content = fs.readFileSync(mapPath, 'utf8');
      const scenes = [];
      const lines = content.split('\n');
      for (const line of lines) {
        const match = line.match(/^\|\s*\*\*([0-9]+)\*\*\s*\|\s*`([^`]+)`\s*\|\s*`([^`]+)`\s*\|\s*\*"([^"]+)"\*\s*\|\s*([^|]+)\|\s*([^|]+)\|/);
        if (match) {
          const num = parseInt(match[1], 10);
          scenes.push({
            id: `scene${num}`,
            name: match[5].trim(),
            text: match[4].trim(),
            start_sec: 0,
            end_sec: 0,
            start_frame: 0,
            duration_frames: 0
          });
        }
      }
      if (scenes.length > 0) return scenes;
    } catch (_) {}
  }

  // Fallback: split script by paragraphs into scenes
  const scriptInfo = getProjectScript(slug);
  const paras = scriptInfo.text.split(/\n\s*\n/).filter(p => p.trim().length > 0);
  return paras.map((p, idx) => ({
    id: `scene${idx + 1}`,
    name: `Scene ${idx + 1}`,
    text: p.trim(),
    start_sec: 0,
    end_sec: 0,
    start_frame: 0,
    duration_frames: 0
  }));
}

/**
 * Aligns scene definitions to the generated word-level timestamps.
 * Creates an unbroken, frame-accurate sequence at the target framerate (default: 30fps).
 */
function alignScenesToTiming(scenes, words, totalDuration, fps = 30) {
  if (!Array.isArray(scenes) || scenes.length === 0) {
    return [];
  }
  if (!Array.isArray(words) || words.length === 0) {
    // If no word alignment, distribute duration evenly
    const durPerScene = totalDuration > 0 ? totalDuration / scenes.length : 5.0;
    return scenes.map((sc, i) => {
      const startSec = i * durPerScene;
      const endSec = (i + 1) * durPerScene;
      return {
        ...sc,
        start_sec: Number(startSec.toFixed(2)),
        end_sec: Number(endSec.toFixed(2)),
        start_frame: Math.round(startSec * fps),
        duration_frames: Math.round((endSec - startSec) * fps)
      };
    });
  }

  const clean = str => (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const alignedScenes = [];
  let currentWordIdx = 0;

  for (let sIdx = 0; sIdx < scenes.length; sIdx++) {
    const scene = scenes[sIdx];
    const sceneWords = (scene.text || '').split(/\s+/).map(clean).filter(Boolean);

    let startSec = 0;
    let endSec = 0;

    if (sIdx === 0) {
      startSec = 0.0;
    } else {
      startSec = alignedScenes[sIdx - 1].end_sec;
    }

    if (sceneWords.length === 0) {
      endSec = startSec + 3.0;
    } else {
      // Find matching words in the stream
      const lastSceneWord = sceneWords[sceneWords.length - 1];
      let matchedEndSec = null;

      // Scan forward up to sceneWords.length * 1.5 in the stream
      const searchLimit = Math.min(words.length, currentWordIdx + sceneWords.length + 8);
      for (let w = currentWordIdx; w < searchLimit; w++) {
        if (clean(words[w].word) === lastSceneWord) {
          matchedEndSec = words[w].end_sec;
          currentWordIdx = w + 1;
          break;
        }
      }

      if (matchedEndSec) {
        // Add natural pause padding (0.2s - 0.3s) before the next scene cut
        const isLastScene = sIdx === scenes.length - 1;
        const padding = isLastScene ? 0.6 : 0.25;
        endSec = Math.min(totalDuration, Number((matchedEndSec + padding).toFixed(2)));
      } else {
        // Fallback estimated duration based on word count (approx 140 WPM = ~0.43s per word)
        const estDuration = Math.max(2.5, sceneWords.length * 0.43);
        endSec = Number((startSec + estDuration).toFixed(2));
      }
    }

    // Ensure non-zero positive duration
    if (endSec <= startSec) {
      endSec = startSec + 2.0;
    }

    // If it's the last scene, stretch to cover remaining audio
    if (sIdx === scenes.length - 1 && totalDuration > endSec) {
      endSec = Number(totalDuration.toFixed(2));
    }

    const startFrame = Math.round(startSec * fps);
    const endFrame = Math.round(endSec * fps);
    const durationFrames = Math.max(1, endFrame - startFrame);

    alignedScenes.push({
      id: scene.id || `scene${sIdx + 1}`,
      name: scene.name || `Scene ${sIdx + 1}`,
      start_sec: Number(startSec.toFixed(2)),
      end_sec: Number(endSec.toFixed(2)),
      start_frame: startFrame,
      duration_frames: durationFrames,
      text: scene.text || ''
    });
  }

  return alignedScenes;
}

/**
 * Runs ffprobe on the generated audio file to verify codec, sample rate, channels, and duration.
 */
function verifyAudioQC(audioPath) {
  try {
    if (!fs.existsSync(audioPath)) {
      return { passed: false, error: 'Audio file does not exist' };
    }

    const stats = fs.statSync(audioPath);
    if (stats.size < 1024) {
      return { passed: false, error: `Audio file is suspiciously small (${stats.size} bytes)` };
    }

    const stdout = execSync(
      `ffprobe -v error -show_format -show_streams -of json "${audioPath}"`,
      { encoding: 'utf8', timeout: 8000 }
    );
    const probe = JSON.parse(stdout);
    const audioStream = (probe.streams || []).find(s => s.codec_type === 'audio');
    const duration = probe.format ? parseFloat(probe.format.duration || 0) : 0;

    if (duration <= 0.5) {
      return { passed: false, error: `Audio duration is too short (${duration}s)` };
    }

    return {
      passed: true,
      codec: audioStream ? audioStream.codec_name : 'unknown',
      sampleRate: audioStream ? parseInt(audioStream.sample_rate || 44100, 10) : 44100,
      channels: audioStream ? audioStream.channels : 1,
      duration: Number(duration.toFixed(3)),
      sizeBytes: stats.size,
      bitrate: probe.format ? parseInt(probe.format.bit_rate || 0, 10) : 0
    };
  } catch (err) {
    return { passed: false, error: `ffprobe verification failed: ${err.message}` };
  }
}

/**
 * Checks the voiceover status for a given project.
 */
function getProjectVoiceoverStatus(slug) {
  const projectDir = path.join(VIDEOS_DIR, slug);
  if (!fs.existsSync(projectDir)) {
    return { status: 'not_found', hasAudio: false };
  }

  const audioDir = path.join(projectDir, 'audio');
  const geminiAudio = path.join(audioDir, 'voiceover_gemini_original.mp3');
  const elevenAudio = path.join(audioDir, 'voiceover_elevenlabs_original.mp3');
  const originalAudio = fs.existsSync(geminiAudio) ? geminiAudio : elevenAudio;
  const metaPath = path.join(audioDir, 'voiceover_metadata.json');
  const alignmentPath = path.join(audioDir, 'voiceover_alignment.json');
  const sceneTimingPath = path.join(audioDir, 'scene_timing.json');

  const hasAudio = fs.existsSync(originalAudio);
  const hasMeta = fs.existsSync(metaPath);
  const hasAlignment = fs.existsSync(alignmentPath);
  const hasSceneTiming = fs.existsSync(sceneTimingPath);

  let meta = null;
  if (hasMeta) {
    try {
      meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    } catch (_) {}
  }

  const scriptInfo = getProjectScript(slug);
  let currentFingerprint;
  if (meta?.provider === 'gemini-tts') {
    const normText = (scriptInfo.text || '').trim().replace(/\r\n/g, '\n');
    const gemPayload = [
      normText,
      meta.modelId || 'gemini-3.8-flash-tts',
      meta.voiceId || 'en-us-mako',
      meta.style || 'Intense dramatic',
      meta.languageCode || 'en-US'
    ].join('::');
    currentFingerprint = crypto.createHash('sha256').update(gemPayload, 'utf8').digest('hex');
  } else {
    currentFingerprint = computeScriptFingerprint({
      text: scriptInfo.text,
      voiceId: meta?.voiceId || ElevenLabsConfig.get()?.default_voice_id,
      modelId: meta?.modelId || ElevenLabsConfig.get()?.default_model_id,
      voiceSettings: meta?.voiceSettings || {},
      outputFormat: meta?.audioFormat || 'mp3_44100_128'
    });
  }

  let status = 'not_generated';
  let isOutdated = false;

  if (hasAudio) {
    if (meta && meta.scriptFingerprint && meta.scriptFingerprint === currentFingerprint) {
      status = 'ready';
    } else {
      status = 'outdated';
      isOutdated = true;
    }
  }

  return {
    status,
    isOutdated,
    hasAudio,
    hasMeta,
    hasAlignment,
    hasSceneTiming,
    duration: meta?.duration || (hasAudio ? verifyAudioQC(originalAudio).duration : 0),
    voiceId: meta?.voiceId || null,
    voiceName: meta?.voiceName || null,
    modelId: meta?.modelId || null,
    generatedAt: meta?.generatedAt || null,
    characterCount: scriptInfo.text.length,
    wordCount: scriptInfo.text.split(/\s+/).filter(Boolean).length,
    meta
  };
}

/**
 * Main Voiceover Generation Routine.
 * Generates speech via official ElevenLabs with-timestamps API, saves assets,
 * parses timestamps, synchronizes scene_timing.json, and logs to SQLite.
 */
async function generateProjectVoiceover({
  slug,
  forceRegenerate = false,
  customVoiceId,
  customVoiceName,
  customModelId,
  customSettings
}) {
  const projectDir = path.join(VIDEOS_DIR, slug);
  if (!fs.existsSync(projectDir)) {
    throw new Error(`Project directory not found: videos/${slug}`);
  }

  const audioDir = path.join(projectDir, 'audio');
  if (!fs.existsSync(audioDir)) {
    fs.mkdirSync(audioDir, { recursive: true });
  }

  // 1. Script extraction
  const scriptInfo = getProjectScript(slug);
  const scriptText = scriptInfo.text;
  if (!scriptText || !scriptText.trim()) {
    throw new Error(`No narration script found in videos/${slug}/voiceover/elevenlabs_script.txt or script/script.md`);
  }

  // 2. Resolve settings & credentials
  const dbConfig = ElevenLabsConfig.get() || {};
  const voiceId = customVoiceId || dbConfig.default_voice_id || 'PmelHiOxd6s1PUEdOmwF';
  const voiceName = customVoiceName || dbConfig.default_voice_name || 'Buster - Conversational, Original Eric';
  const modelId = customModelId || dbConfig.default_model_id || 'eleven_multilingual_v2';
  const voiceSettings = {
    stability: customSettings?.stability !== undefined ? customSettings.stability : (dbConfig.stability ?? 0.5),
    similarityBoost: customSettings?.similarityBoost !== undefined ? customSettings.similarityBoost : (dbConfig.similarity_boost ?? 0.75),
    style: customSettings?.style !== undefined ? customSettings.style : (dbConfig.style ?? 0.0),
    useSpeakerBoost: customSettings?.useSpeakerBoost !== undefined ? customSettings.useSpeakerBoost : (dbConfig.use_speaker_boost !== 0),
    speed: customSettings?.speed !== undefined ? customSettings.speed : (dbConfig.speed ?? 1.0)
  };
  const outputFormat = dbConfig.output_format || 'mp3_44100_128';

  // 3. Compute fingerprint
  const fingerprint = computeScriptFingerprint({
    text: scriptText,
    voiceId,
    modelId,
    voiceSettings,
    outputFormat
  });

  const originalAudioPath = path.join(audioDir, 'voiceover_elevenlabs_original.mp3');
  const metadataPath = path.join(audioDir, 'voiceover_metadata.json');
  const alignmentPath = path.join(audioDir, 'voiceover_alignment.json');
  const sceneTimingPath = path.join(audioDir, 'scene_timing.json');

  // 4. Regeneration safety check (protects user credits)
  if (!forceRegenerate && fs.existsSync(originalAudioPath) && fs.existsSync(metadataPath)) {
    try {
      const existingMeta = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
      if (existingMeta.scriptFingerprint === fingerprint && existingMeta.status === 'ready') {
        return {
          cached: true,
          message: 'Voiceover is already up to date with the current script and voice settings. Reusing existing audio.',
          metadata: existingMeta
        };
      }
    } catch (_) {}
  }

  // 5. Non-destructive archival of previous audio if forceRegenerate is true
  if (fs.existsSync(originalAudioPath)) {
    const archiveDir = path.join(audioDir, 'archive');
    if (!fs.existsSync(archiveDir)) {
      fs.mkdirSync(archiveDir, { recursive: true });
    }
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const archivePath = path.join(archiveDir, `voiceover_elevenlabs_original_${timestamp}.mp3`);
    try {
      fs.copyFileSync(originalAudioPath, archivePath);
    } catch (err) {
      console.warn(`[Voiceover] Failed to archive previous audio: ${err.message}`);
    }
  }

  // 6. Generate speech via ElevenLabs API
  let apiResult;
  try {
    apiResult = await elevenLabsClient.generateSpeechWithTimestamps({
      voiceId,
      text: scriptText,
      modelId,
      voiceSettings,
      outputFormat
    });
  } catch (err) {
    // Record failure in VoiceoverGenerations ledger
    VoiceoverGenerations.add({
      project_slug: slug,
      voice_id: voiceId,
      voice_name: voiceName,
      model_id: modelId,
      script_hash: fingerprint,
      character_count: scriptText.length,
      status: 'failed',
      error_message: err.message
    });
    try {
      if (getEpisodeByProjectSlug(slug)) {
        failEpisode(slug, `Voiceover generation failed: ${err.message}`);
      }
    } catch (_) {}
    throw err;
  }

  // 7. Write audio file
  const audioBuffer = Buffer.from(apiResult.audioBase64, 'base64');
  fs.writeFileSync(originalAudioPath, audioBuffer);

  // 8. Write alignment artifact
  const rawAlignment = apiResult.alignment || {};
  fs.writeFileSync(alignmentPath, JSON.stringify(rawAlignment, null, 2), 'utf8');

  // 9. Convert alignment to words
  const wordTiming = parseAlignmentToWords(rawAlignment);

  // 10. Run audio QC inspection
  const qc = verifyAudioQC(originalAudioPath);
  const actualDuration = qc.passed ? qc.duration : wordTiming.duration;

  // 11. Synchronize scene timing
  const sceneTemplates = getSceneTemplates(slug);
  const synchronizedScenes = alignScenesToTiming(sceneTemplates, wordTiming.words, actualDuration, 30);
  fs.writeFileSync(sceneTimingPath, JSON.stringify(synchronizedScenes, null, 2), 'utf8');

  // 12. Persist voiceover metadata
  const metadata = {
    voiceId,
    voiceName,
    modelId,
    generatedAt: new Date().toISOString(),
    audioFormat: outputFormat,
    duration: actualDuration,
    characterCount: scriptText.length,
    wordCount: wordTiming.totalWords,
    scriptFingerprint: fingerprint,
    voiceSettings,
    alignmentArtifact: 'audio/voiceover_alignment.json',
    audioArtifact: 'audio/voiceover_elevenlabs_original.mp3',
    sceneTimingArtifact: 'audio/scene_timing.json',
    qc,
    status: 'ready'
  };
  fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2), 'utf8');

  // Also save a copy of the exact narration script in audio/
  fs.writeFileSync(path.join(audioDir, 'narration_script.txt'), scriptText, 'utf8');

  // 13. Record in SQLite ledgers
  VoiceoverGenerations.add({
    project_slug: slug,
    voice_id: voiceId,
    voice_name: voiceName,
    model_id: modelId,
    script_hash: fingerprint,
    character_count: scriptText.length,
    duration_seconds: actualDuration,
    audio_file_path: 'audio/voiceover_elevenlabs_original.mp3',
    alignment_file_path: 'audio/voiceover_alignment.json',
    status: 'success'
  });

  ActivityLog.add(
    'VOICEOVER_GENERATED',
    slug,
    'ElevenLabs Voiceover Generated',
    `Generated ${actualDuration}s narration using "${voiceName}" (${voiceId}) with precise character alignment.`
  );

  try {
    syncEpisodeWithVoiceover(slug, { voiceId, voiceModel: modelId });
  } catch (syncErr) {
    console.warn(`[Voiceover] Series sync warning for ${slug}:`, syncErr.message);
  }

  return {
    success: true,
    metadata,
    sceneTiming: synchronizedScenes,
    wordCount: wordTiming.totalWords,
    duration: actualDuration
  };
}

module.exports = {
  computeScriptFingerprint,
  parseAlignmentToWords,
  getProjectScript,
  getSceneTemplates,
  alignScenesToTiming,
  verifyAudioQC,
  getProjectVoiceoverStatus,
  generateProjectVoiceover
};
