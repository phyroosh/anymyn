const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const { ProjectMeta, UploadLedger, SeriesDAO, SeriesEpisodesDAO, YouTubeVideos, ChannelsDAO, DEFAULT_SCHEDULE_TIMEZONE } = require('./db');

const ROOT_DIR = process.env.ANYMYN_ROOT_DIR
  ? path.resolve(process.env.ANYMYN_ROOT_DIR)
  : path.resolve(__dirname, '../..');
const VIDEOS_DIR = path.join(ROOT_DIR, 'videos');
const STUDIO_RENDERS_DIR = path.join(ROOT_DIR, 'studio', 'renders');
const DATA_DIR = process.env.ANYMYN_DB_PATH
  ? path.dirname(path.resolve(process.env.ANYMYN_DB_PATH))
  : path.join(__dirname, 'data');

// In-memory cache for ffprobe outputs keyed by filepath + mtime
const probeCache = new Map();

function evaluateQcReport(qcReportAbs, hasValidRender) {
  if (!fs.existsSync(qcReportAbs)) {
    return {
      qcPassed: false,
      qcVerdict: 'missing',
      qcMessage: 'QC report (qc/qc_report.md) is missing.'
    };
  }
  try {
    const qcText = fs.readFileSync(qcReportAbs, 'utf8');
    const hasFail = /\b(?:overall\s+(?:status|verdict)|status|verdict)\b[^.\n]*(?:fail(?:ed)?|blocked|rejected)/i.test(qcText) ||
                    /^\s*(?:\*\*|[-*])?\s*verdict\s*:?\s*\*?\*?\s*fail/im.test(qcText);
    const hasPass = /\b(?:pass(?:ed)?|approved|broadcast[\s-]ready|verified)\b/i.test(qcText);
    if (hasFail) {
      return {
        qcPassed: false,
        qcVerdict: 'failed',
        qcMessage: 'QC report indicates failed or blocked checks.'
      };
    }
    if (!hasPass) {
      return {
        qcPassed: false,
        qcVerdict: 'pending',
        qcMessage: 'QC report has not confirmed a passed verdict yet.'
      };
    }
    if (!hasValidRender) {
      return {
        qcPassed: false,
        qcVerdict: 'pending',
        qcMessage: 'Valid rendered master MP4 is missing.'
      };
    }
    return {
      qcPassed: true,
      qcVerdict: 'passed',
      qcMessage: 'All required QC checks passed.'
    };
  } catch (_) {
    return {
      qcPassed: false,
      qcVerdict: 'unreadable',
      qcMessage: 'QC report could not be read.'
    };
  }
}

function findPreferredFramePath(projectDir) {
  const framesDir = path.join(projectDir, 'qc', 'frames');
  if (!fs.existsSync(framesDir)) return null;
  try {
    const files = fs.readdirSync(framesDir)
      .filter(f => /\.(png|jpe?g|webp)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (files.length === 0) return null;
    // Choose a representative non-opening frame (~25% into the milestone frames)
    const idx = files.length > 2 ? Math.min(files.length - 1, Math.floor(files.length * 0.25)) : 0;
    return path.join(framesDir, files[idx]);
  } catch (_) {
    return null;
  }
}

function probeVideo(filePath) {
  try {
    if (!fs.existsSync(filePath)) return null;
    const stats = fs.statSync(filePath);
    const cacheKey = `${filePath}:${stats.mtimeMs}`;
    if (probeCache.has(cacheKey)) {
      return probeCache.get(cacheKey);
    }

    const stdout = execSync(
      `ffprobe -v error -show_format -show_streams -of json "${filePath}"`,
      { encoding: 'utf8', timeout: 5000 }
    );
    const data = JSON.parse(stdout);

    const videoStream = (data.streams || []).find(s => s.codec_type === 'video');
    const audioStream = (data.streams || []).find(s => s.codec_type === 'audio');

    let fps = 30;
    if (videoStream && videoStream.r_frame_rate) {
      const [num, den] = videoStream.r_frame_rate.split('/');
      fps = den ? Math.round(Number(num) / Number(den)) : Number(num);
    }

    const duration = data.format ? parseFloat(data.format.duration || 0) : 0;
    const size = data.format ? parseInt(data.format.size || 0, 10) : stats.size;
    const bitrate = data.format ? parseInt(data.format.bit_rate || 0, 10) : 0;

    const probeResult = {
      width: videoStream ? videoStream.width : 1080,
      height: videoStream ? videoStream.height : 1920,
      fps: fps || 30,
      duration: duration,
      durationFormatted: formatDuration(duration),
      size: size,
      sizeFormatted: formatBytes(size),
      bitrate: bitrate,
      videoCodec: videoStream ? videoStream.codec_name : 'h264',
      audioCodec: audioStream ? audioStream.codec_name : 'aac',
      sampleRate: audioStream ? parseInt(audioStream.sample_rate || 48000, 10) : 48000,
      channels: audioStream ? audioStream.channels : 2
    };

    probeCache.set(cacheKey, probeResult);
    return probeResult;
  } catch (err) {
    console.error(`Error probing ${filePath}:`, err.message);
    return null;
  }
}

function formatDuration(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 10);
  return `${mins}:${secs.toString().padStart(2, '0')}.${ms}s`;
}

function formatBytes(bytes, decimals = 1) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

function cleanTitleFromSlug(slug) {
  return slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function resolveThumbnailPath(slug, dbMeta, projectDir, masterRenderPath) {
  // 1. Custom thumbnail saved via Studio
  if (dbMeta?.custom_thumbnail_path) {
    const customAbs = path.isAbsolute(dbMeta.custom_thumbnail_path)
      ? dbMeta.custom_thumbnail_path
      : path.join(ROOT_DIR, dbMeta.custom_thumbnail_path);
    if (fs.existsSync(customAbs)) {
      return { path: customAbs, source: 'custom' };
    }
  }

  // 2. Dedicated episode thumbnail in videos/<slug>/qc/thumbnail.{png,jpg,jpeg,webp}
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    const qcThumb = path.join(projectDir, 'qc', `thumbnail.${ext}`);
    if (fs.existsSync(qcThumb)) {
      return { path: qcThumb, source: 'custom_qc' };
    }
  }

  // 2. Pre-rendered single QC milestone frame (clean single frame, instant serve)
  const preferredFrame = findPreferredFramePath(projectDir);
  if (preferredFrame) {
    return { path: preferredFrame, source: 'frame' };
  }

  // 3. Cached ffmpeg-extracted frame in data/
  const cachedThumb = path.join(DATA_DIR, `thumb_${slug}.png`);
  if (fs.existsSync(cachedThumb)) {
    return { path: cachedThumb, source: 'video_frame' };
  }

  // 4. Video render exists (can extract on-demand once when requested)
  if (masterRenderPath && fs.existsSync(masterRenderPath)) {
    return { path: null, source: 'video_frame' };
  }

  // 5. Fallback to contact sheet only if no single frame or video exists
  const contactSheet = path.join(projectDir, 'qc', 'contact_sheet.png');
  if (fs.existsSync(contactSheet)) {
    return { path: contactSheet, source: 'contact_sheet' };
  }

  return { path: null, source: 'none' };
}

function scanProject(slug, { includeDocuments = true } = {}) {
  const projectDir = path.join(VIDEOS_DIR, slug);
  if (!fs.existsSync(projectDir) || !fs.statSync(projectDir).isDirectory()) {
    return null;
  }

  // Find master render
  const rendersDir = path.join(projectDir, 'renders');
  let masterRenderPath = null;
  let renderStats = null;
  let probe = null;

  if (fs.existsSync(rendersDir)) {
    const files = fs.readdirSync(rendersDir).filter(f => f.endsWith('.mp4'));
    const masterFile = files.find(f => f.includes('master')) || files[0];
    if (masterFile) {
      masterRenderPath = path.join(rendersDir, masterFile);
      renderStats = fs.statSync(masterRenderPath);
      probe = probeVideo(masterRenderPath);
    }
  }

  // Also check if render is in studio/renders/<slug>_master.mp4
  if (!masterRenderPath) {
    const studioMaster = path.join(STUDIO_RENDERS_DIR, `${slug.replace(/-/g, '_')}_master.mp4`);
    if (fs.existsSync(studioMaster)) {
      masterRenderPath = studioMaster;
      renderStats = fs.statSync(masterRenderPath);
      probe = probeVideo(masterRenderPath);
    }
  }

  const renderReady = Boolean(
    masterRenderPath &&
    renderStats &&
    renderStats.size > 1024 &&
    probe &&
    probe.duration > 0 &&
    probe.width > 0 &&
    probe.height > 0
  );

  // Discover artifacts
  const scriptPath = path.join(projectDir, 'script', 'script.md');
  const elevenlabsScriptPath = path.join(projectDir, 'voiceover', 'elevenlabs_script.txt');
  const voiceoverDirDoc = path.join(projectDir, 'voiceover', 'voiceover_direction.md');
  const sceneNarrationMapPath = path.join(projectDir, 'voiceover', 'scene_narration_map.md');
  const storyboardPath = path.join(projectDir, 'storyboard', 'storyboard.md');
  const retentionMapPath = path.join(projectDir, 'retention_map.md');
  const qcReportPath = path.join(projectDir, 'qc', 'qc_report.md');
  const contactSheetPath = path.join(projectDir, 'qc', 'contact_sheet.png');
  const manifestPath = path.join(projectDir, 'production_manifest.json');
  const calculationsPath = path.join(projectDir, 'research', 'verified_calculations.json');
  const audioDir = path.join(projectDir, 'audio');

  // Audio files discovery
  let voiceoverOriginalPath = null;
  let masterAudioPath = null;
  let soundtrackPath = null;
  let audioStems = [];

  if (fs.existsSync(audioDir)) {
    const audioFiles = fs.readdirSync(audioDir);
    const voOriginal = audioFiles.find(f =>
      f.startsWith('voiceover_gemini_original') ||
      f.startsWith('voiceover_elevenlabs_original') ||
      f.includes('voiceover_full')
    );
    if (voOriginal) voiceoverOriginalPath = path.join(audioDir, voOriginal);

    const mAudio = audioFiles.find(f => f === 'master_audio.mp3');
    if (mAudio) masterAudioPath = path.join(audioDir, mAudio);

    const stAudio = audioFiles.find(f => f === 'soundtrack_master.mp3' || f === 'soundtrack_raw.wav');
    if (stAudio) soundtrackPath = path.join(audioDir, stAudio);

    audioStems = audioFiles.filter(f => f.includes('scene') && f.endsWith('.mp3'));
  }

  // Read manifest if available
  let manifest = null;
  if (fs.existsSync(manifestPath)) {
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    } catch (_) {}
  }

  // Derive title
  let title = manifest ? manifest.title : null;
  let scriptText = null;
  if (fs.existsSync(scriptPath)) {
    try {
      scriptText = fs.readFileSync(scriptPath, 'utf8');
      if (!title) {
        const titleMatch = scriptText.match(/##\s*Title:\s*(.+)$/m) ||
                           scriptText.match(/^#\s*ANYMYN Script\s*[—–-]\s*["']?([^"\n\r]+)["']?/im) ||
                           scriptText.match(/^#\s+(.+)$/m);
        if (titleMatch) {
          title = titleMatch[1].replace(/ANYMYN Script\s*[—–-]\s*/i, '').replace(/\(V[0-9.]+\)/, '').replace(/["']/g, '').trim();
        }
      }
    } catch (_) {}
  }
  if (!title || title.includes('Narrative Script') || title.includes('Phonetic Guide')) {
    title = cleanTitleFromSlug(slug);
  }

  // Read script word count & excerpt
  let scriptExcerpt = '';
  let scriptWordCount = 0;
  if (scriptText) {
    scriptWordCount = scriptText.split(/\s+/).filter(Boolean).length;
    scriptExcerpt = scriptText.slice(0, 300) + '...';
  }

  // Check upload ledger from DB
  const uploads = UploadLedger.getByProject(slug);
  const latestUpload = uploads.length > 0 ? uploads[0] : null;
  const latestSuccessUpload = uploads.find(u => (u.status === 'success' || u.status === 'scheduled') && u.youtube_video_id) || null;
  const activeUpload = uploads.find(u => u.status === 'uploading') || null;

  // Load custom project metadata from DB
  const dbMeta = ProjectMeta.get(slug) || {};

  // Check if this project belongs to a registered series
  let seriesInfo = null;
  let seriesChannelKey = null;
  const epRow = SeriesEpisodesDAO.getByProjectSlug(slug);
  if (epRow) {
    const serRow = SeriesDAO.get(epRow.series_id);
    if (serRow) {
      seriesChannelKey = serRow.channel_key || null;
      seriesInfo = {
        seriesId: serRow.id,
        seriesSlug: serRow.slug,
        seriesTitle: serRow.canonical_title,
        seriesStatus: serRow.status,
        channelKey: serRow.channel_key || 'anymyn-finance',
        episodeId: epRow.id,
        partNumber: epRow.part_number,
        episodeTitle: epRow.episode_title,
        episodeStatus: epRow.status,
        qcPassed: !!epRow.qc_passed,
        youtubePlaylistId: epRow.youtube_playlist_id || serRow.youtube_playlist_id || null
      };
    }
  }

  // Evaluate honest QC & production completion
  const qcEval = evaluateQcReport(qcReportPath, renderReady);
  const hasAudioTrack = Boolean(
    voiceoverOriginalPath ||
    masterAudioPath ||
    audioStems.length > 0 ||
    (probe && probe.audioCodec)
  );
  const manifestFailed = Boolean(manifest?.status && /fail|error|abort/i.test(String(manifest.status)));
  const seriesFailed = seriesInfo?.episodeStatus === 'failed';
  const productionComplete = Boolean(renderReady && hasAudioTrack && !manifestFailed && !seriesFailed);

  // Load AI Generated YouTube Metadata if available
  const aiMetadataPath = path.join(projectDir, 'youtube_metadata.json');
  let aiMetadata = null;
  let isMetadataOutdated = false;
  if (fs.existsSync(aiMetadataPath)) {
    try {
      aiMetadata = JSON.parse(fs.readFileSync(aiMetadataPath, 'utf8'));
      if (aiMetadata.generatedAt) {
        const genTime = new Date(aiMetadata.generatedAt).getTime();
        const scriptMtime = fs.existsSync(scriptPath) ? fs.statSync(scriptPath).mtimeMs : 0;
        const renderMtime = renderStats ? renderStats.mtimeMs : 0;
        if (scriptMtime > genTime || renderMtime > genTime) {
          isMetadataOutdated = true;
        }
      }
    } catch (err) {
      console.warn(`[Scanner] Error reading ${aiMetadataPath}:`, err.message);
    }
  }

  // Determine metadata status (approved, user_edited, ai_generated, draft)
  let metadataStatus = 'draft';
  if (dbMeta.is_approved === 1 || (dbMeta.is_approved === undefined && aiMetadata?.isApproved)) {
    metadataStatus = 'approved';
  } else if (dbMeta.is_edited === 1 || (dbMeta.is_edited === undefined && aiMetadata?.isEditedByHuman)) {
    metadataStatus = 'user_edited';
  } else if (aiMetadata || dbMeta.metadata_status === 'ai_generated') {
    metadataStatus = 'ai_generated';
  }

  // Honest metadata readiness checks (never fabricate description/tags readiness)
  const rawTitle = (dbMeta.youtube_title || aiMetadata?.title || '').trim();
  const rawDesc = (dbMeta.youtube_description || aiMetadata?.description || '').trim();
  const rawTags = (dbMeta.tags !== undefined && dbMeta.tags !== null && String(dbMeta.tags).trim() !== '')
    ? String(dbMeta.tags).trim()
    : (aiMetadata?.tags
      ? (Array.isArray(aiMetadata.tags) ? aiMetadata.tags.join(', ').trim() : String(aiMetadata.tags).trim())
      : '');
  const resolvedCategory = dbMeta.category_id || (aiMetadata ? aiMetadata.category : '27') || '27';
  const resolvedLanguage = dbMeta.default_language || (aiMetadata ? aiMetadata.language : 'en') || 'en';
  const thumbInfo = resolveThumbnailPath(slug, dbMeta, projectDir, masterRenderPath);
  const hasThumbnail = thumbInfo.source !== 'none';

  const tagsList = rawTags ? rawTags.split(',').map(t => t.trim()).filter(Boolean) : [];
  const hasTitle = rawTitle.length > 0;
  const hasDescription = rawDesc.length > 0;
  const hasTags = tagsList.length > 0;
  const missingMetadata = [];
  if (!hasTitle) missingMetadata.push('YouTube Title');
  if (!hasDescription) missingMetadata.push('Description');
  if (!hasTags) missingMetadata.push('Tags');
  if (!hasThumbnail) missingMetadata.push('Thumbnail');

  const metadataReady = hasTitle && hasDescription && hasTags;
  const metadataChecks = {
    hasTitle,
    hasDescription,
    hasTags,
    hasThumbnail,
    thumbnailSource: thumbInfo.source,
    hasCategory: Boolean(resolvedCategory),
    hasLanguage: Boolean(resolvedLanguage),
    descriptionLength: rawDesc.length,
    tagsCount: tagsList.length,
    chaptersCount: Array.isArray(aiMetadata?.chapters) ? aiMetadata.chapters.length : 0,
    missing: missingMetadata
  };

  // Effective titles and descriptions
  const resolvedTitle = rawTitle || title;
  const resolvedDesc = rawDesc;
  const resolvedTags = rawTags;

  // Reconcile YouTube live status from UploadLedger + synced channel videos + ProjectMeta
  const effectiveVideoId = latestSuccessUpload ? latestSuccessUpload.youtube_video_id : null;
  const effectiveVideoUrl = latestSuccessUpload ? latestSuccessUpload.youtube_url : null;
  const syncedVideo = effectiveVideoId ? YouTubeVideos.get(effectiveVideoId) : null;
  const liveVideo = syncedVideo && !syncedVideo.is_deleted ? syncedVideo : null;

  const effectiveScheduledTime =
    (liveVideo ? liveVideo.publish_at : null) ||
    dbMeta.scheduled_publish_time ||
    latestSuccessUpload?.scheduled_publish_time ||
    null;

  const effectivePrivacy =
    (liveVideo ? liveVideo.privacy_status : null) ||
    (effectiveVideoId ? (dbMeta.privacy_status || latestSuccessUpload?.privacy_status) : dbMeta.privacy_status) ||
    'private';

  const scheduledMs = effectiveScheduledTime ? new Date(effectiveScheduledTime).getTime() : null;
  const hasFutureSchedule = Boolean(effectiveVideoId && scheduledMs && !isNaN(scheduledMs) && scheduledMs > Date.now());
  const hasPastSchedule = Boolean(effectiveVideoId && scheduledMs && !isNaN(scheduledMs) && scheduledMs <= Date.now());

  // Determine pipeline status (backward compatible for existing views)
  let status = 'IN_PRODUCTION';
  if (effectiveVideoId) {
    if (hasFutureSchedule) {
      status = 'SCHEDULED';
    } else if (effectivePrivacy === 'public' || hasPastSchedule) {
      status = 'PUBLISHED';
    } else {
      status = 'UPLOADED';
    }
  } else if (dbMeta.scheduled_publish_time && new Date(dbMeta.scheduled_publish_time).getTime() > Date.now()) {
    status = 'SCHEDULED';
  } else if (renderReady && qcEval.qcPassed) {
    status = 'READY_TO_PUBLISH';
  } else if (renderReady) {
    status = 'COMPLETED';
  } else if (voiceoverOriginalPath) {
    status = 'AWAITING_RENDER';
  } else if (fs.existsSync(elevenlabsScriptPath) && !voiceoverOriginalPath) {
    status = 'AWAITING_VOICEOVER';
  } else if (fs.existsSync(scriptPath)) {
    status = 'SCRIPT_COMPLETE';
  }

  // Concise Studio Home upload status (§6)
  let publishStatus = 'in_production';
  if (activeUpload) {
    publishStatus = 'uploading';
  } else if (effectiveVideoId) {
    if (hasFutureSchedule) {
      publishStatus = 'scheduled';
    } else if (effectivePrivacy === 'public' || hasPastSchedule) {
      publishStatus = 'published';
    } else if (effectivePrivacy === 'unlisted') {
      publishStatus = 'uploaded_unlisted';
    } else {
      publishStatus = 'uploaded_private';
    }
  } else if (!renderReady) {
    publishStatus = 'in_production';
  } else if (!productionComplete || !qcEval.qcPassed) {
    publishStatus = 'qc_required';
  } else if (!metadataReady) {
    publishStatus = 'metadata_required';
  } else if (latestUpload && latestUpload.status === 'failed') {
    publishStatus = 'upload_failed';
  } else {
    publishStatus = 'ready_to_upload';
  }

  const missingRequirements = [];
  if (!renderReady) missingRequirements.push('Final rendered MP4 is missing or invalid.');
  if (renderReady && !productionComplete) missingRequirements.push('Production checks are incomplete (missing audio stream or failed status).');
  if (renderReady && !qcEval.qcPassed) missingRequirements.push(qcEval.qcMessage);
  if (!metadataReady) missingRequirements.push(`Missing YouTube metadata: ${missingMetadata.filter(m => m !== 'Thumbnail').join(', ')}.`);

  const isEligibleToUpload = Boolean(
    renderReady &&
    productionComplete &&
    qcEval.qcPassed &&
    metadataReady &&
    !effectiveVideoId
  );

  const resolvedChannelKey =
    dbMeta.channel_key ||
    seriesChannelKey ||
    manifest?.channelKey ||
    manifest?.channel_key ||
    aiMetadata?.channelKey ||
    'anymyn-finance';
  const channelObj = ChannelsDAO.get(resolvedChannelKey) || ChannelsDAO.getDefault();

  const projectDirStat = fs.statSync(projectDir);

  return {
    slug,
    title,
    channelKey: resolvedChannelKey,
    channel: channelObj ? {
      id: channelObj.id,
      name: channelObj.name,
      niche: channelObj.niche,
      accentColor: channelObj.accent_color,
      ttsVoiceId: channelObj.tts_voice_id,
      ttsVoiceName: channelObj.tts_voice_name,
      defaultPublishTime: channelObj.default_publish_time || '00:00',
      defaultTimezone: channelObj.default_timezone || DEFAULT_SCHEDULE_TIMEZONE
    } : null,
    status,
    publishStatus,
    isEligibleToUpload,
    renderReady,
    productionComplete,
    qcPassed: qcEval.qcPassed,
    qcVerdict: qcEval.qcVerdict,
    qcMessage: qcEval.qcMessage,
    metadataReady,
    metadataChecks,
    missingRequirements,
    hasRender: renderReady,
    hasRenderedVideo: renderReady,
    renderPath: masterRenderPath ? path.relative(ROOT_DIR, masterRenderPath) : null,
    videoPath: masterRenderPath,
    renderFilename: masterRenderPath ? path.basename(masterRenderPath) : null,
    renderModified: renderStats ? renderStats.mtime.toISOString() : null,
    projectModified: projectDirStat.mtime.toISOString(),
    probe: probe || {
      width: 1080,
      height: 1920,
      fps: 30,
      duration: 0,
      durationFormatted: '0:00',
      size: 0,
      sizeFormatted: '0 B',
      videoCodec: 'h264',
      audioCodec: 'aac'
    },
    videoStream: probe ? {
      width: probe.width,
      height: probe.height,
      fps: probe.fps,
      duration: probe.duration,
      codec: probe.videoCodec,
      audioCodec: probe.audioCodec,
      bitrate: probe.bitrate,
      size: probe.size
    } : null,
    thumbnail: hasThumbnail ? `/api/media/thumbnail/${slug}` : null,
    thumbnailSource: thumbInfo.source,
    hasCustomThumbnail: thumbInfo.source === 'custom',
    hasContactSheet: fs.existsSync(contactSheetPath),
    contactSheetPath: fs.existsSync(contactSheetPath) ? path.relative(ROOT_DIR, contactSheetPath) : null,
    hasScript: fs.existsSync(scriptPath),
    hasVoiceover: !!voiceoverOriginalPath || audioStems.length > 0,
    hasRetentionMap: fs.existsSync(retentionMapPath),
    hasStoryboard: fs.existsSync(storyboardPath),
    hasQcReport: fs.existsSync(qcReportPath),
    hasCalculations: fs.existsSync(calculationsPath),
    hasAlignment: fs.existsSync(path.join(audioDir, 'voiceover_alignment.json')),
    hasSceneTiming: fs.existsSync(path.join(audioDir, 'scene_timing.json')),
    voiceoverMeta: includeDocuments && fs.existsSync(path.join(audioDir, 'voiceover_metadata.json'))
      ? (() => { try { return JSON.parse(fs.readFileSync(path.join(audioDir, 'voiceover_metadata.json'), 'utf8')); } catch { return null; } })()
      : null,
    sceneTiming: includeDocuments && fs.existsSync(path.join(audioDir, 'scene_timing.json'))
      ? (() => {
          try {
            const parsed = JSON.parse(fs.readFileSync(path.join(audioDir, 'scene_timing.json'), 'utf8'));
            if (Array.isArray(parsed)) return parsed;
            if (parsed && Array.isArray(parsed.scenes)) {
              const fpsVal = parsed.video_frame_rate || 60;
              return parsed.scenes.map(sc => ({
                ...sc,
                text: sc.text || sc.narration_excerpt || '',
                duration_frames: sc.duration_frames ?? sc.frame_count ?? 0,
                fps: sc.fps || fpsVal
              }));
            }
            return [];
          } catch {
            return null;
          }
        })()
      : null,
    script: includeDocuments ? scriptText : null,
    elevenLabsScript: includeDocuments && fs.existsSync(elevenlabsScriptPath) ? fs.readFileSync(elevenlabsScriptPath, 'utf8') : null,
    retentionMap: includeDocuments && fs.existsSync(retentionMapPath) ? fs.readFileSync(retentionMapPath, 'utf8') : null,
    storyboard: includeDocuments && fs.existsSync(storyboardPath) ? fs.readFileSync(storyboardPath, 'utf8') : null,
    qcReport: includeDocuments && fs.existsSync(qcReportPath) ? fs.readFileSync(qcReportPath, 'utf8') : null,
    calculations: includeDocuments && fs.existsSync(calculationsPath)
      ? (() => { try { return JSON.parse(fs.readFileSync(calculationsPath, 'utf8')); } catch { return null; } })()
      : null,
    assets: {
      hasScript: fs.existsSync(scriptPath),
      scriptPath: fs.existsSync(scriptPath) ? path.relative(ROOT_DIR, scriptPath) : null,
      scriptWordCount,
      scriptExcerpt,
      hasElevenLabsScript: fs.existsSync(elevenlabsScriptPath),
      elevenlabsScriptPath: fs.existsSync(elevenlabsScriptPath) ? path.relative(ROOT_DIR, elevenlabsScriptPath) : null,
      hasVoiceoverDirection: fs.existsSync(voiceoverDirDoc),
      hasSceneNarrationMap: fs.existsSync(sceneNarrationMapPath),
      hasStoryboard: fs.existsSync(storyboardPath),
      hasRetentionMap: fs.existsSync(retentionMapPath),
      hasQcReport: fs.existsSync(qcReportPath),
      hasCalculations: fs.existsSync(calculationsPath),
      hasManifest: !!manifest,
      hasVoiceoverOriginal: !!voiceoverOriginalPath,
      voiceoverOriginalFilename: voiceoverOriginalPath ? path.basename(voiceoverOriginalPath) : null,
      hasMasterAudio: !!masterAudioPath,
      hasSoundtrack: !!soundtrackPath,
      hasAlignment: fs.existsSync(path.join(audioDir, 'voiceover_alignment.json')),
      hasSceneTiming: fs.existsSync(path.join(audioDir, 'scene_timing.json')),
      hasVoiceoverMetadata: fs.existsSync(path.join(audioDir, 'voiceover_metadata.json')),
      stemCount: audioStems.length
    },
    metadata: {
      youtubeTitle: resolvedTitle,
      youtubeDescription: resolvedDesc,
      youtubeVideoId: effectiveVideoId,
      youtubeUrl: effectiveVideoUrl,
      uploadedAt: latestSuccessUpload ? latestSuccessUpload.created_at : null,
      tags: resolvedTags,
      categoryId: resolvedCategory,
      defaultLanguage: resolvedLanguage,
      localizationProfile: dbMeta.localization_profile || (aiMetadata ? aiMetadata.localizationProfile : 'usa') || 'usa',
      targetMarket: dbMeta.target_market || (aiMetadata ? aiMetadata.targetMarket : 'United States') || 'United States',
      currency: dbMeta.currency || (aiMetadata ? aiMetadata.currency : 'USD') || 'USD',
      languageLocale: dbMeta.language_locale || (aiMetadata ? aiMetadata.languageLocale : 'en-US') || 'en-US',
      privacyStatus: effectivePrivacy,
      scheduledPublishTime: effectiveScheduledTime,
      schedulingTimezone: dbMeta.scheduling_timezone || (latestSuccessUpload ? latestSuccessUpload.scheduling_timezone : (channelObj?.default_timezone || DEFAULT_SCHEDULE_TIMEZONE)),
      isSyntheticMedia: dbMeta.is_synthetic_media !== undefined ? !!dbMeta.is_synthetic_media : (aiMetadata ? !!aiMetadata.isSynthetic : true),
      metadataStatus,
      isApproved: metadataStatus === 'approved',
      isEdited: metadataStatus === 'user_edited',
      isMetadataOutdated,
      alternativeTitles: aiMetadata ? (aiMetadata.alternativeTitles || aiMetadata.alternative_titles || []) : [],
      chapters: aiMetadata ? (aiMetadata.chapters || []) : [],
      notes: dbMeta.notes || ''
    },
    aiMetadata,
    hasAiMetadata: !!aiMetadata,
    isMetadataOutdated,
    metadataStatus,
    alternativeTitles: aiMetadata ? (aiMetadata.alternativeTitles || aiMetadata.alternative_titles || []) : [],
    titleAngles: aiMetadata ? (aiMetadata.titleAngles || []) : [],
    thumbnailHook: aiMetadata ? (aiMetadata.thumbnailHook || '') : '',
    qualityAudit: aiMetadata ? (aiMetadata.qualityAudit || null) : null,
    chapters: aiMetadata ? (aiMetadata.chapters || []) : [],
    latestUpload: latestUpload ? {
      id: latestUpload.id,
      youtubeVideoId: latestUpload.youtube_video_id,
      youtubeUrl: latestUpload.youtube_url,
      privacyStatus: latestUpload.privacy_status,
      status: latestUpload.status,
      errorMessage: latestUpload.error_message,
      scheduledPublishTime: latestUpload.scheduled_publish_time,
      schedulingTimezone: latestUpload.scheduling_timezone,
      uploadedAt: latestUpload.created_at
    } : null,
    latestSuccessUpload: latestSuccessUpload ? {
      id: latestSuccessUpload.id,
      youtubeVideoId: latestSuccessUpload.youtube_video_id,
      youtubeUrl: latestSuccessUpload.youtube_url,
      privacyStatus: effectivePrivacy,
      status: latestSuccessUpload.status,
      scheduledPublishTime: effectiveScheduledTime,
      schedulingTimezone: latestSuccessUpload.scheduling_timezone,
      uploadedAt: latestSuccessUpload.created_at
    } : null,
    series: seriesInfo
  };
}

function compareProjectRecency(a, b) {
  const timeA = a.renderModified ? new Date(a.renderModified).getTime() : 0;
  const timeB = b.renderModified ? new Date(b.renderModified).getTime() : 0;
  if (timeA && !timeB) return -1;
  if (!timeA && timeB) return 1;
  if (timeB !== timeA) return timeB - timeA;
  const modA = a.projectModified ? new Date(a.projectModified).getTime() : 0;
  const modB = b.projectModified ? new Date(b.projectModified).getTime() : 0;
  if (modB !== modA) return modB - modA;
  return a.slug.localeCompare(b.slug);
}

/**
 * Intelligently selects the latest completed video for the upload-first home screen:
 * 1. Valid final render exists + production complete + QC passed + metadata ready + not yet published/uploaded
 * 2. Valid final render + production complete, not yet uploaded, needing QC or metadata (explains what is missing)
 * 3. Completed + QC-passed video already uploaded/scheduled/published (shows real YouTube status)
 * 4. Any valid rendered video
 * 5. null when no completed video exists yet
 */
function selectLatestStudioProject(projects = []) {
  if (!Array.isArray(projects) || projects.length === 0) return null;

  const tier1 = projects
    .filter(p => p.isEligibleToUpload)
    .sort(compareProjectRecency);
  if (tier1.length > 0) return tier1[0];

  const tier2 = projects
    .filter(p => p.renderReady && p.productionComplete && !p.metadata?.youtubeVideoId)
    .sort(compareProjectRecency);
  if (tier2.length > 0) return tier2[0];

  const tier3 = projects
    .filter(p => p.renderReady && p.productionComplete && p.qcPassed && !!p.metadata?.youtubeVideoId)
    .sort(compareProjectRecency);
  if (tier3.length > 0) return tier3[0];

  const tier4 = projects
    .filter(p => p.renderReady)
    .sort(compareProjectRecency);
  if (tier4.length > 0) return tier4[0];

  return null;
}

function scanAllProjects({ includeDocuments = true, channelKey = null } = {}) {
  if (!fs.existsSync(VIDEOS_DIR)) return [];
  const entries = fs.readdirSync(VIDEOS_DIR);
  const projects = [];

  for (const entry of entries) {
    const fullPath = path.join(VIDEOS_DIR, entry);
    if (fs.statSync(fullPath).isDirectory() && !entry.startsWith('.')) {
      const proj = scanProject(entry, { includeDocuments });
      if (proj && (!channelKey || channelKey === 'all' || proj.channelKey === channelKey)) {
        projects.push(proj);
      }
    }
  }

  projects.sort(compareProjectRecency);
  return projects;
}

function getOverviewStats(preScannedProjects = null) {
  const projects = preScannedProjects || scanAllProjects({ includeDocuments: false });
  const allUploads = UploadLedger.getAll();

  const total = projects.length;
  const completed = projects.filter(p => p.hasRender).length;
  const awaitingVo = projects.filter(p => p.status === 'AWAITING_VOICEOVER').length;
  const awaitingRender = projects.filter(p => p.status === 'AWAITING_RENDER').length;
  const readyToPublish = projects.filter(p => p.status === 'READY_TO_PUBLISH').length;
  const scheduled = projects.filter(p => p.status === 'SCHEDULED').length;
  const uploaded = projects.filter(p => p.status === 'UPLOADED' || p.status === 'SCHEDULED' || p.status === 'PUBLISHED').length;
  const published = projects.filter(p => p.status === 'PUBLISHED').length;

  const totalRenderBytes = projects.reduce((acc, p) => acc + (p.probe.size || 0), 0);
  const totalDurationSecs = projects.reduce((acc, p) => acc + (p.probe.duration || 0), 0);

  return {
    total,
    totalProjects: total,
    completed,
    renderedProjects: completed,
    awaitingVo,
    awaitingRender,
    readyToPublish,
    scheduled,
    scheduledProjects: scheduled,
    uploaded,
    published,
    totalSizeBytes: totalRenderBytes,
    totalRenderBytesFormatted: formatBytes(totalRenderBytes),
    totalDurationFormatted: formatDuration(totalDurationSecs),
    totalDurationSeconds: Math.round(totalDurationSecs),
    recentUploadsCount: allUploads.length
  };
}

module.exports = {
  ROOT_DIR,
  VIDEOS_DIR,
  STUDIO_RENDERS_DIR,
  DATA_DIR,
  probeVideo,
  evaluateQcReport,
  findPreferredFramePath,
  resolveThumbnailPath,
  scanProject,
  scanAllProjects,
  selectLatestStudioProject,
  getOverviewStats,
  formatBytes,
  formatDuration
};
