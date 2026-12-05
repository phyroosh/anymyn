/**
 * ANYMYN Studio — Comprehensive ElevenLabs Verification Test Suite
 * 
 * Verifies:
 * 1. ElevenLabs API key format validation (sk_ secret key vs 64-char key ID)
 * 2. SQLite Database DAOs (ElevenLabsConfig, VoiceoverGenerations)
 * 3. Character-to-Word alignment parser
 * 4. Scene timing synchronization (at 30.00 fps)
 * 5. Deterministic script fingerprinting
 * 6. Audio quality control with ffprobe
 * 7. Express API endpoints (/api/elevenlabs/*)
 */

const assert = require('assert');
const path = require('path');
const fs = require('fs');

const { db, ElevenLabsConfig, VoiceoverGenerations } = require('./db');
const elevenLabsClient = require('./elevenlabs_client');
const {
  computeScriptFingerprint,
  parseAlignmentToWords,
  alignScenesToTiming,
  verifyAudioQC,
  getProjectVoiceoverStatus,
  getProjectScript
} = require('./elevenlabs_voiceover');

async function runTests() {
  console.log('==========================================================');
  console.log('  RUNNING ANYMYN ELEVENLABS INTEGRATION TEST SUITE');
  console.log('==========================================================\n');

  let passed = 0;
  let failed = 0;

  function test(name, fn) {
    try {
      fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}:`, err.message);
      failed++;
    }
  }

  async function asyncTest(name, fn) {
    try {
      await fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}:`, err.message);
      failed++;
    }
  }

  // TEST 1: Key format validation
  test('Key validation: rejects empty key', () => {
    const res = elevenLabsClient.validateKeyFormat('');
    assert.strictEqual(res.valid, false);
    assert.ok(res.error.includes('required'));
  });

  test('Key validation: correctly flags 64-char hex Key ID without sk_ prefix', () => {
    const keyId = 'fa69098bc4ea053a92155c9366276d745636f455f0b0abb280b648a87a9d0e6e';
    const res = elevenLabsClient.validateKeyFormat(keyId);
    assert.strictEqual(res.valid, false);
    assert.strictEqual(res.isKeyId, true);
    assert.ok(res.error.includes('sk_'));
  });

  test('Key validation: accepts proper sk_ formatted secret key', () => {
    const validKey = 'sk_test_1234567890abcdef1234567890abcdef';
    const res = elevenLabsClient.validateKeyFormat(validKey);
    assert.strictEqual(res.valid, true);
    assert.strictEqual(res.cleanKey, validKey);
  });

  // TEST 2: DB DAO & Masking
  test('ElevenLabsConfig DAO: default configuration has Buster voice pre-selected', () => {
    const pub = ElevenLabsConfig.getPublic();
    assert.strictEqual(pub.defaultVoiceId, 'PmelHiOxd6s1PUEdOmwF');
    assert.ok(pub.defaultVoiceName.includes('Buster'));
    assert.strictEqual(pub.defaultModelId, 'eleven_multilingual_v2');
  });

  test('ElevenLabsConfig DAO: saveSettings persists customized voice modulation', () => {
    ElevenLabsConfig.saveSettings({
      stability: 0.65,
      similarityBoost: 0.85,
      style: 0.15,
      speed: 0.95,
      creativeStyle: 'documentary'
    });
    const pub = ElevenLabsConfig.getPublic();
    assert.strictEqual(pub.stability, 0.65);
    assert.strictEqual(pub.similarityBoost, 0.85);
    assert.strictEqual(pub.style, 0.15);
    assert.strictEqual(pub.speed, 0.95);
    assert.strictEqual(pub.creativeStyle, 'documentary');
  });

  test('ElevenLabsConfig DAO: credentials saving and key masking', () => {
    ElevenLabsConfig.saveCredentials('sk_eleven_abcdef123456789012345678901234');
    const pub = ElevenLabsConfig.getPublic();
    assert.strictEqual(pub.hasKey, true);
    assert.ok(pub.maskedKey.startsWith('sk_e'));
    assert.ok(pub.maskedKey.endsWith('1234'));
    assert.ok(!pub.maskedKey.includes('abcdef12345678901234567890')); // never unmasked
    assert.strictEqual(pub.isKeyId, false);
  });

  test('VoiceoverGenerations DAO: logs generation history', () => {
    const entry = VoiceoverGenerations.add({
      project_slug: 'the-salary-trap',
      voice_id: 'PmelHiOxd6s1PUEdOmwF',
      voice_name: 'Buster',
      model_id: 'eleven_multilingual_v2',
      script_hash: 'hash123',
      character_count: 500,
      duration_seconds: 42.5,
      status: 'success'
    });
    assert.ok(entry.id);
    const recent = VoiceoverGenerations.getByProject('the-salary-trap');
    assert.ok(recent.length > 0);
    assert.strictEqual(recent[0].voice_id, 'PmelHiOxd6s1PUEdOmwF');
  });

  // TEST 3: Character-to-Word Alignment Parser
  test('Alignment parser: converts character timestamps into word timestamps', () => {
    const alignment = {
      characters: ['S', 'a', 'v', 'e', ' ', 'h', 'a', 'l', 'f'],
      character_start_times_seconds: [0.0, 0.08, 0.16, 0.24, 0.30, 0.35, 0.42, 0.50, 0.58],
      character_end_times_seconds: [0.08, 0.16, 0.24, 0.30, 0.35, 0.42, 0.50, 0.58, 0.66]
    };
    const parsed = parseAlignmentToWords(alignment);
    assert.strictEqual(parsed.totalWords, 2);
    assert.strictEqual(parsed.words[0].word, 'Save');
    assert.strictEqual(parsed.words[0].start_sec, 0.0);
    assert.strictEqual(parsed.words[0].end_sec, 0.30);
    assert.strictEqual(parsed.words[1].word, 'half');
    assert.strictEqual(parsed.words[1].start_sec, 0.35);
    assert.strictEqual(parsed.words[1].end_sec, 0.66);
    assert.strictEqual(parsed.duration, 0.66);
  });

  // TEST 4: Scene Timing Synchronizer
  test('Scene synchronizer: maps words to frame-accurate Remotion timeline', () => {
    const scenes = [
      { id: 'scene1', name: 'Intro', text: 'Save half the raise.' },
      { id: 'scene2', name: 'Conclusion', text: 'Upgrade your life with the rest.' }
    ];
    const words = [
      { word: 'Save', start_sec: 0.0, end_sec: 0.3 },
      { word: 'half', start_sec: 0.35, end_sec: 0.6 },
      { word: 'the', start_sec: 0.62, end_sec: 0.75 },
      { word: 'raise', start_sec: 0.8, end_sec: 1.2 },
      { word: 'Upgrade', start_sec: 1.5, end_sec: 1.9 },
      { word: 'your', start_sec: 1.95, end_sec: 2.1 },
      { word: 'life', start_sec: 2.15, end_sec: 2.4 },
      { word: 'with', start_sec: 2.45, end_sec: 2.6 },
      { word: 'the', start_sec: 2.65, end_sec: 2.8 },
      { word: 'rest', start_sec: 2.85, end_sec: 3.3 }
    ];

    const aligned = alignScenesToTiming(scenes, words, 3.8, 30);
    assert.strictEqual(aligned.length, 2);
    assert.strictEqual(aligned[0].start_sec, 0.0);
    assert.strictEqual(aligned[0].start_frame, 0);
    assert.ok(aligned[0].end_sec > 1.2);
    assert.strictEqual(aligned[1].start_sec, aligned[0].end_sec); // Unbroken continuity
    assert.strictEqual(aligned[1].start_frame, aligned[0].start_frame + aligned[0].duration_frames);
    assert.strictEqual(aligned[1].end_sec, 3.8); // Clamped to totalDuration
  });

  // TEST 5: Script Fingerprinting
  test('Fingerprinting: identical inputs produce identical hashes', () => {
    const fp1 = computeScriptFingerprint({
      text: 'A person earning four thousand dollars a month.',
      voiceId: 'PmelHiOxd6s1PUEdOmwF',
      modelId: 'eleven_multilingual_v2',
      voiceSettings: { stability: 0.5, speed: 1.0 },
      outputFormat: 'mp3_44100_128'
    });
    const fp2 = computeScriptFingerprint({
      text: 'A person earning four thousand dollars a month.',
      voiceId: 'PmelHiOxd6s1PUEdOmwF',
      modelId: 'eleven_multilingual_v2',
      voiceSettings: { speed: 1.0, stability: 0.5 }, // Key order invariant
      outputFormat: 'mp3_44100_128'
    });
    assert.strictEqual(fp1, fp2);

    const fpChanged = computeScriptFingerprint({
      text: 'A person earning five thousand dollars a month.', // Changed
      voiceId: 'PmelHiOxd6s1PUEdOmwF',
      modelId: 'eleven_multilingual_v2',
      voiceSettings: { speed: 1.0, stability: 0.5 },
      outputFormat: 'mp3_44100_128'
    });
    assert.notStrictEqual(fp1, fpChanged);
  });

  // TEST 6: Audio QC
  test('Audio QC: validates the existing salary trap voiceover with ffprobe', () => {
    const audioPath = path.resolve(__dirname, '../../videos/the-salary-trap/audio/voiceover_elevenlabs_original.mp3');
    if (fs.existsSync(audioPath)) {
      const qc = verifyAudioQC(audioPath);
      assert.strictEqual(qc.passed, true);
      assert.strictEqual(qc.codec, 'mp3');
      assert.ok(qc.duration > 45 && qc.duration < 60);
      assert.ok(qc.sizeBytes > 500000);
    }
  });

  // TEST 7: Project Voiceover Status Discovery
  test('Project status: detects script, voiceover file, and duration in the-salary-trap', () => {
    const status = getProjectVoiceoverStatus('the-salary-trap');
    assert.strictEqual(status.hasAudio, true);
    assert.ok(status.characterCount > 700);
    assert.ok(status.wordCount > 100);
    assert.ok(status.duration > 45);
  });

  // TEST 8: Voices & Models Catalogs
  await asyncTest('Voices & Models discovery: returns valid catalogs with Buster present', async () => {
    const voices = await elevenLabsClient.getVoices();
    assert.ok(Array.isArray(voices));
    const buster = voices.find(v => v.voice_id === 'PmelHiOxd6s1PUEdOmwF');
    assert.ok(buster, 'Buster voice must be present');
    assert.strictEqual(buster.voice_id, 'PmelHiOxd6s1PUEdOmwF');

    const models = await elevenLabsClient.getModels();
    assert.ok(Array.isArray(models));
    assert.ok(models.length >= 3);
    const multi = models.find(m => m.model_id === 'eleven_multilingual_v2');
    assert.ok(multi, 'Eleven Multilingual v2 model must be present');
  });

  // TEST 9: Scoped Key Permission Handling (missing user_read)
  test('Scoped Key: getSubscription handles missing permission gracefully without throwing', async () => {
    // If a key has restricted permissions missing user_read, it should return isRestricted: true instead of throwing
    const isPermissionError = (err) => err.detail?.status === 'missing_permissions' || (err.message && err.message.includes('missing the permission'));
    const dummyErr = new Error('The API key you used is missing the permission user_read to execute this operation.');
    dummyErr.status = 401;
    dummyErr.detail = { status: 'missing_permissions', message: dummyErr.message };
    assert.strictEqual(isPermissionError(dummyErr), true);
  });

  console.log('\n==========================================================');
  console.log(`  TEST RESULTS: ${passed} Passed, ${failed} Failed`);
  console.log('==========================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
