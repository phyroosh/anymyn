/**
 * ANYMYN Studio — Multi-Channel, Multi-OAuth, UI State Persistence & Voice Preset Test Suite
 *
 * Uses an isolated temporary workspace and SQLite database.
 */

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { execSync, execFileSync } = require('child_process');

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'anymyn-multichannel-'));
fs.mkdirSync(path.join(tmpRoot, 'videos'), { recursive: true });
fs.mkdirSync(path.join(tmpRoot, 'series'), { recursive: true });
fs.mkdirSync(path.join(tmpRoot, 'studio', 'renders'), { recursive: true });
fs.mkdirSync(path.join(tmpRoot, 'studio', 'config'), { recursive: true });
fs.copyFileSync(
  path.resolve(__dirname, '../config/localization.json'),
  path.join(tmpRoot, 'studio', 'config', 'localization.json')
);
const dbPath = path.join(tmpRoot, 'test_multichannel.db');

process.env.ANYMYN_ROOT_DIR = tmpRoot;
process.env.ANYMYN_DB_PATH = dbPath;

const {
  ChannelsDAO,
  YouTubeOAuthApps,
  YouTubeAuth,
  ProjectMeta,
  AppStateDAO
} = require('./db');
const { getOAuthClient, getAuthUrl, decodeOAuthState } = require('./youtube_client');
const { generateProjectMetadata, stripFormatQualifiers, buildSeriesAwareTitle } = require('./metadata_generator');
const { resolveThumbnailPath } = require('./scanner');
const seriesManager = require('./series_manager');
const { detectSeriesIntent } = require('./series_detector');
const { app } = require('./server');

function makeTinyMp4(outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  execSync(
    `ffmpeg -y -f lavfi -i "color=c=0x1E4E79:s=360x640:d=1.2" -f lavfi -i "sine=frequency=440:duration=1.2" -c:v libopenh264 -pix_fmt yuv420p -c:a aac -shortest "${outPath}"`,
    { stdio: 'ignore', timeout: 10000 }
  );
}

function makeTinyPng(outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  execSync(
    `ffmpeg -y -f lavfi -i "color=c=0xC58A35:s=180x320" -frames:v 1 "${outPath}"`,
    { stdio: 'ignore', timeout: 5000 }
  );
}

function httpReq(port, method, reqPath, body = null) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = http.request({
      hostname: '127.0.0.1',
      port,
      path: reqPath,
      method,
      headers: {
        ...(data ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } : {})
      }
    }, res => {
      const chunks = [];
      res.on('data', d => chunks.push(d));
      res.on('end', () => {
        const text = Buffer.concat(chunks).toString('utf8');
        try {
          resolve({ status: res.statusCode, body: JSON.parse(text) });
        } catch {
          resolve({ status: res.statusCode, body: text });
        }
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function run() {
  console.log('\n==========================================================');
  console.log('  ANYMYN STUDIO — MULTI-CHANNEL & VOICE PRESET SUITE');
  console.log('==========================================================\n');

  let passed = 0;
  let failed = 0;

  function ok(name) {
    console.log(`  ✓ ${name}`);
    passed++;
  }

  function check(name, fn) {
    try {
      fn();
      ok(name);
    } catch (err) {
      console.error(`  ✗ ${name}: ${err.message}`);
      failed++;
    }
  }

  // 1. Default finance channel seeded automatically
  check('Default ANYMYN Finance channel seeded on DB initialization', () => {
    const def = ChannelsDAO.getDefault();
    assert(def && def.id === 'anymyn-finance');
    assert.strictEqual(def.niche, 'finance');
    assert.strictEqual(def.tts_voice_id, 'en-us-koda');
    assert.strictEqual(def.voice_preset_id, 'koda_finance');
    assert(def.tts_style.includes('sharp creator talking directly to the viewer'));
    assert.strictEqual(def.default_publish_time, '00:00');
  });

  // 2. Multiple OAuth apps & per-channel token isolation
  check('Supports multiple OAuth Client IDs and isolated per-channel YouTube tokens', () => {
    YouTubeOAuthApps.save({
      id: 'default',
      label: 'Primary App',
      clientId: 'client-primary-111.apps.googleusercontent.com',
      clientSecret: 'secret-primary-111'
    });
    YouTubeOAuthApps.save({
      id: 'app_self_imp',
      label: 'Second Email App',
      clientId: 'client-second-222.apps.googleusercontent.com',
      clientSecret: 'secret-second-222'
    });

    const arloStyle = 'Speak in a grounded, relaxed, and conversational tone—like a smart friend explaining a topic on a podcast. Keep a brisk, tight, continuous flow with minimal pauses between sentences. Do not linger on periods or commas—keep the momentum moving forward for a short-form video.';
    ChannelsDAO.upsert({
      id: 'self-improvement',
      name: 'Self Improvement',
      niche: 'self_improvement',
      accent_color: '#1E4E79',
      tts_voice_id: 'en-us-arlo',
      tts_voice_name: 'Arlo — Confident and clear, Deep pitch',
      tts_style: arloStyle,
      tts_temperature: 2.0,
      voice_preset_id: 'arlo_self_improvement',
      disclaimer_text: 'Educational personal development content only.',
      default_hashtags_json: JSON.stringify(['#SelfImprovement', '#Habits']),
      default_tags_json: JSON.stringify(['self improvement', 'habits', 'mindset']),
      oauth_app_id: 'app_self_imp',
      default_publish_time: '00:00',
      default_timezone: 'America/New_York'
    });

    // Authorize both channels independently
    YouTubeAuth.saveTokens(
      { access_token: 'tok_fin', refresh_token: 'ref_fin', scope: 'https://www.googleapis.com/auth/youtube.upload' },
      { id: 'UC_FINANCE_1', title: 'ANYMYN Finance YT' },
      'anymyn-finance',
      'default'
    );
    YouTubeAuth.saveTokens(
      { access_token: 'tok_si', refresh_token: 'ref_si', scope: 'https://www.googleapis.com/auth/youtube.upload' },
      { id: 'UC_SELFIMP_2', title: 'Self Improvement YT' },
      'self-improvement',
      'app_self_imp'
    );

    const clientFin = getOAuthClient(4242, 'anymyn-finance');
    const clientSi = getOAuthClient(4242, 'self-improvement');
    assert.strictEqual(clientFin._clientId, 'client-primary-111.apps.googleusercontent.com');
    assert.strictEqual(clientFin.credentials.access_token, 'tok_fin');
    assert.strictEqual(clientSi._clientId, 'client-second-222.apps.googleusercontent.com');
    assert.strictEqual(clientSi.credentials.access_token, 'tok_si');

    const url = getAuthUrl('client-second-222.apps.googleusercontent.com', 'secret-second-222', 4242, null, {
      channelKey: 'self-improvement',
      oauthAppId: 'app_self_imp'
    });
    const parsedUrl = new URL(url);
    const decodedState = decodeOAuthState(parsedUrl.searchParams.get('state'));
    assert.strictEqual(decodedState.channelKey, 'self-improvement');
    assert.strictEqual(decodedState.oauthAppId, 'app_self_imp');
  });

  // 3. Non-finance metadata generation (no finance bleed!)
  check('Metadata generator uses channel niche, tags, hashtags, and disclaimer instead of finance defaults', () => {
    const serRes = seriesManager.createSeries({
      canonicalTitle: 'Daily Habit Systems',
      channelKey: 'self-improvement',
      generalTopic: 'Habit formation and focus'
    });
    assert.strictEqual(serRes.series.channelKey, 'self-improvement');

    const epRes = seriesManager.startEpisode({
      seriesIdOrSlug: serRes.series.seriesId,
      channelKey: 'self-improvement',
      partNumber: 1,
      episodeTitle: 'The 2-Minute Friction Rule',
      projectSlug: 'habit-systems-part-1',
      centralTopic: 'Reducing friction to start hard habits'
    });
    assert.strictEqual(epRes.success, true);

    const meta = generateProjectMetadata('habit-systems-part-1');
    assert.strictEqual(meta.channelKey, 'self-improvement');
    assert(!meta.description.toLowerCase().includes('financial or investment advice'), 'Should not include financial disclaimer');
    assert(meta.description.includes('Educational personal development content only.'), 'Should include channel disclaimer');
    assert(!meta.tags.includes('personal finance'), 'Should not include personal finance tag');
    assert(meta.tags.includes('habits'));
  });

  // 4. Python generate_gemini_tts.py resolves Arlo + Temperature 2.0 + full style prompt
  check('generate_gemini_tts.py resolves Arlo preset & channel config with temperature=2.0', () => {
    const pyCheck = `
import json, sys
from pathlib import Path
sys.path.insert(0, ${JSON.stringify(path.resolve(__dirname, '../../scripts'))})
import generate_gemini_tts as g
d_preset = g.load_tts_defaults(Path(${JSON.stringify(tmpRoot)}), voice_preset="arlo_self_improvement")
d_chan = g.load_tts_defaults(Path(${JSON.stringify(tmpRoot)}), slug="habit-systems-part-1", db_path=${JSON.stringify(dbPath)})
d_koda = g.load_tts_defaults(Path(${JSON.stringify(tmpRoot)}), voice_preset="koda_finance")
print(json.dumps({"preset": d_preset, "chan": d_chan, "koda": d_koda}))
`;
    const out = execFileSync('python3', ['-c', pyCheck], { encoding: 'utf8' });
    const parsed = JSON.parse(out);
    for (const key of ['preset', 'chan']) {
      assert.strictEqual(parsed[key].voice, 'en-us-arlo');
      assert.strictEqual(parsed[key].temperature, 2.0);
      assert(parsed[key].style.includes('grounded, relaxed, and conversational tone—like a smart friend'));
      assert(parsed[key].style.includes('keep the momentum moving forward for a short-form video.'));
    }
    assert.strictEqual(parsed.koda.voice, 'en-us-koda');
    assert.strictEqual(parsed.koda.temperature, null);
    assert(parsed.koda.style.includes('sharp creator talking directly to the viewer'));
    assert(parsed.koda.style.includes('keep the energy high and snappy for a short-form video.'));
  });

  // 5. HTTP Server endpoints: channels, voice-presets, ui-state, channel-scoped projects, cross-channel upload block
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const port = server.address().port;

  try {
    // Prepare ready-to-upload render for habit-systems-part-1
    const projDir = path.join(tmpRoot, 'videos', 'habit-systems-part-1');
    makeTinyMp4(path.join(projDir, 'renders', 'habit_systems_part_1_master.mp4'));
    makeTinyPng(path.join(projDir, 'qc', 'frames', 'frame_01.png'));
    fs.writeFileSync(path.join(projDir, 'qc', 'qc_report.md'), '# QC\n**Overall Status:** **PASSED**\n', 'utf8');

    const presetsRes = await httpReq(port, 'GET', '/api/voice-presets');
    assert.strictEqual(presetsRes.status, 200);
    assert(presetsRes.body.presets.some(p => p.id === 'koda_finance' && p.voiceId === 'en-us-koda'));
    assert(presetsRes.body.presets.some(p => p.id === 'arlo_self_improvement' && p.temperature === 2.0));
    assert(presetsRes.body.presets.some(p => p.id === 'eli10_storyteller'));
    ok('HTTP GET /api/voice-presets returns Koda, Arlo, Mako & ELI10 Storyteller presets');

    // ELI10 script-audit API verification
    fs.mkdirSync(path.join(projDir, 'script'), { recursive: true });
    fs.writeFileSync(
      path.join(projDir, 'script', 'script.md'),
      `# Test ELI10\n\n## 1. Full Spoken Script\n\nImagine a tiny snowball sitting at the top of a snowy hill. At first, it moves super slow. You'd think nothing is happening! Then every bit of snow it grabs starts grabbing more snow on its own. Soon it's huge while you're asleep. Don't kick your snowball while it's tiny.\n\n---\n`,
      'utf8'
    );
    const eliAuditRes = await httpReq(port, 'GET', '/api/projects/habit-systems-part-1/script-audit');
    assert.strictEqual(eliAuditRes.status, 200);
    assert.strictEqual(eliAuditRes.body.success, true);
    assert.strictEqual(eliAuditRes.body.audit.passed, true);
    ok('HTTP GET /api/projects/:slug/script-audit evaluates ELI10 clarity cleanly');

    const uiPut = await httpReq(port, 'PUT', '/api/ui-state', {
      activeChannelKey: 'self-improvement',
      currentTab: 'series'
    });
    assert.strictEqual(uiPut.status, 200);
    const uiGet = await httpReq(port, 'GET', '/api/ui-state');
    assert.strictEqual(uiGet.body.state.activeChannelKey, 'self-improvement');
    assert.strictEqual(uiGet.body.state.currentTab, 'series');
    assert.strictEqual(AppStateDAO.get('studio_ui_state').activeChannelKey, 'self-improvement');
    ok('HTTP GET/PUT /api/ui-state persists active channel & view across reloads');

    const projSi = await httpReq(port, 'GET', '/api/projects?channelKey=self-improvement');
    assert.strictEqual(projSi.status, 200);
    assert(projSi.body.projects.some(p => p.slug === 'habit-systems-part-1'));

    const projFin = await httpReq(port, 'GET', '/api/projects?channelKey=anymyn-finance');
    assert(!projFin.body.projects.some(p => p.slug === 'habit-systems-part-1'));
    ok('HTTP GET /api/projects?channelKey=... isolates channel projects');

    const ytSi = await httpReq(port, 'GET', '/api/youtube/status?channelKey=self-improvement');
    assert.strictEqual(ytSi.body.channel.channelId, 'UC_SELFIMP_2');
    const ytFin = await httpReq(port, 'GET', '/api/youtube/status?channelKey=anymyn-finance');
    assert.strictEqual(ytFin.body.channel.channelId, 'UC_FINANCE_1');
    ok('HTTP GET /api/youtube/status?channelKey=... isolates connected YouTube profiles');

    // Cross-channel upload guard: trying to upload habit-systems-part-1 (self-improvement) under anymyn-finance must 409!
    const mismatchRes = await httpReq(port, 'POST', '/api/youtube/upload/habit-systems-part-1', {
      channelKey: 'anymyn-finance',
      title: 'Test Upload',
      privacyStatus: 'private'
    });
    assert.strictEqual(mismatchRes.status, 409);
    assert(mismatchRes.body.error.includes('Channel mismatch'));
    ok('Upload safety guardrail blocks mismatched channel upload with HTTP 409');

    // 6. Channel-first interactive decision pipeline (discoverChannelsForNextVideo, scoped list, detectSeriesIntent, CLI, HTTP /api/series/detect)
    seriesManager.createSeries({
      channelKey: 'anymyn-finance',
      canonicalTitle: 'Money Psychology Secrets'
    });
    seriesManager.createSeries({
      channelKey: 'self-improvement',
      canonicalTitle: 'Dopamine Reset Protocol'
    });

    const chDisc = seriesManager.discoverChannelsForNextVideo();
    assert(chDisc.totalChannels >= 2);
    assert.strictEqual(chDisc.askQuestion.question, 'Which channel would you like to create this video for?');
    assert(chDisc.askQuestion.options[0].startsWith('(Recommended) '));
    assert(chDisc.askQuestion.options.some(o => o.includes('self-improvement') && o.includes('en-us-arlo')));
    assert.strictEqual(chDisc.askQuestion.options[chDisc.askQuestion.options.length - 1], 'Create a brand-new niche channel');
    ok('discoverChannelsForNextVideo builds clickable channel ask_question payload');

    const siList = seriesManager.discoverSeriesForFreshChat({ channelKey: 'self-improvement' });
    assert.strictEqual(siList.channelKey, 'self-improvement');
    assert.strictEqual(siList.series.length, 2);
    assert(siList.series.every(s => s.channelKey === 'self-improvement'));
    assert(siList.series.some(s => s.canonicalTitle === 'Dopamine Reset Protocol'));
    assert(siList.series.some(s => s.canonicalTitle === 'Daily Habit Systems'));
    assert(!siList.series.some(s => s.canonicalTitle === 'Money Psychology Secrets'));
    assert(siList.askQuestion.question.includes('Self Improvement'));
    assert(siList.askQuestion.options.includes('Start a new multi-part series'));
    assert(siList.askQuestion.options.includes('Create a one-off standalone video'));
    ok('discoverSeriesForFreshChat scopes ask_question cleanly to selected channel');

    const allChannels = ChannelsDAO.getAll({ status: 'active' });
    const allSeries = seriesManager.listAllSeries({ sync: false });

    const detGenericVideo = detectSeriesIntent("Let's create next video", allSeries, allChannels);
    assert.strictEqual(detGenericVideo.intent, 'list_for_continuation');
    assert.strictEqual(detGenericVideo.needsChannelSelection, true);
    assert.strictEqual(detGenericVideo.channelKey, null);

    const detGenericEp = detectSeriesIntent("Let's create next episode.", allSeries, allChannels);
    assert.strictEqual(detGenericEp.intent, 'list_for_continuation');
    assert.strictEqual(detGenericEp.needsChannelSelection, true);

    const detChannelHint = detectSeriesIntent("Let's create next video for Self Improvement", allSeries, allChannels);
    assert.strictEqual(detChannelHint.intent, 'list_for_continuation');
    assert.strictEqual(detChannelHint.needsChannelSelection, false);
    assert.strictEqual(detChannelHint.channelKey, 'self-improvement');
    assert.strictEqual(detChannelHint.candidates.length, 2);
    assert(detChannelHint.candidates.every(s => s.channelKey === 'self-improvement'));

    const detAmbiguousTopic = detectSeriesIntent('Sleep optimization habits', allSeries, allChannels);
    assert.strictEqual(detAmbiguousTopic.needsChannelSelection, true);
    ok('detectSeriesIntent resolves channel hints and flags multi-channel disambiguation when omitted');

    const httpDetectGeneric = await httpReq(port, 'POST', '/api/series/detect', { prompt: "Let's create next video" });
    assert.strictEqual(httpDetectGeneric.status, 200);
    assert.strictEqual(httpDetectGeneric.body.detection.needsChannelSelection, true);
    assert(httpDetectGeneric.body.channelAskQuestion && httpDetectGeneric.body.channelAskQuestion.options.length >= 3);

    const cliChannelsRaw = execFileSync('node', [path.resolve(__dirname, 'series_cli.js'), 'channels', '--json'], {
      env: { ...process.env, ANYMYN_ROOT_DIR: tmpRoot, ANYMYN_DB_PATH: dbPath },
      encoding: 'utf8'
    });
    const cliChannels = JSON.parse(cliChannelsRaw);
    assert.strictEqual(cliChannels.success, true);
    assert(cliChannels.askQuestion && cliChannels.askQuestion.options.length >= 3);

    const cliDetectRaw = execFileSync('node', [path.resolve(__dirname, 'series_cli.js'), 'detect', "Let's create next video", '--json'], {
      env: { ...process.env, ANYMYN_ROOT_DIR: tmpRoot, ANYMYN_DB_PATH: dbPath },
      encoding: 'utf8'
    });
    const cliDetect = JSON.parse(cliDetectRaw);
    assert.strictEqual(cliDetect.detection.needsChannelSelection, true);
    assert.strictEqual(cliDetect.detection.needsFormatSelection, true);
    assert(cliDetect.channelAskQuestion && cliDetect.channelAskQuestion.options.length >= 3);
    assert(cliDetect.formatAskQuestion && cliDetect.formatAskQuestion.options.length === 2);
    assert(cliDetect.formatAskQuestion.options[0].includes('Short-Form'));
    assert(cliDetect.formatAskQuestion.options[1].includes('Long-Form'));

    const detLong = detectSeriesIntent('Create a 16:9 long-form video about compounding', allSeries, allChannels);
    assert.strictEqual(detLong.videoFormat, 'longform');
    assert.strictEqual(detLong.needsFormatSelection, false);

    const detShort = detectSeriesIntent('Make a YouTube Short on budgeting', allSeries, allChannels);
    assert.strictEqual(detShort.videoFormat, 'short');
    assert.strictEqual(detShort.needsFormatSelection, false);

    assert(cliChannels.formatAskQuestion && cliChannels.formatAskQuestion.options.length === 2);
    assert(siList.formatAskQuestion && siList.formatAskQuestion.options.length === 2);
    assert(httpDetectGeneric.body.formatAskQuestion && httpDetectGeneric.body.formatAskQuestion.options.length === 2);

    const epLong = seriesManager.startEpisode({
      seriesIdOrSlug: 'dopamine-reset-protocol',
      channelKey: 'self-improvement',
      episodeTitle: 'Deep Dive Dopamine Architecture',
      projectSlug: 'dopamine-longform-ep1',
      videoFormat: 'longform'
    });
    const manifestJson = JSON.parse(
      fs.readFileSync(path.join(tmpRoot, 'videos', 'dopamine-longform-ep1', 'production_manifest.json'), 'utf8')
    );
    assert.strictEqual(epLong.episode.projectSlug, 'dopamine-longform-ep1');
    assert.strictEqual(manifestJson.format, 'longform');
    assert.strictEqual(manifestJson.aspectRatio, '16:9');
    assert.strictEqual(manifestJson.width, 1920);
    assert.strictEqual(manifestJson.height, 1080);
    ok('HTTP POST /api/series/detect, series_cli.js, and startEpisode support formatAskQuestion & longform manifests');

    // 7. Standalone OAuth Client ID save (appOnly) + add_channel authUrl state roundtrip
    const origFinanceApp = YouTubeAuth.get('anymyn-finance')?.oauth_app_id;
    const credAppRes = await httpReq(port, 'POST', '/api/youtube/credentials', {
      appOnly: true,
      oauthAppId: 'app_third_email',
      label: 'Third Email App',
      clientId: 'client-third-333.apps.googleusercontent.com',
      clientSecret: 'secret-third-333'
    });
    assert.strictEqual(credAppRes.status, 200);
    assert.strictEqual(credAppRes.body.oauthAppId, 'app_third_email');
    assert.strictEqual(YouTubeAuth.get('anymyn-finance')?.oauth_app_id, origFinanceApp, 'appOnly save must never overwrite existing channel auth');

    const addAuthRes = await httpReq(
      port,
      'GET',
      '/api/youtube/auth-url?mode=add_channel&oauthAppId=app_third_email&channelName=HealthLab&niche=health&voicePresetId=arlo_self_improvement&nonce=testnonce1'
    );
    assert.strictEqual(addAuthRes.status, 200);
    const parsedUrl = new URL(addAuthRes.body.authUrl);
    const decodedAddState = decodeOAuthState(parsedUrl.searchParams.get('state'));
    assert.strictEqual(decodedAddState.mode, 'add_channel');
    assert.strictEqual(decodedAddState.oauthAppId, 'app_third_email');
    assert.strictEqual(decodedAddState.channelName, 'HealthLab');
    assert.strictEqual(decodedAddState.niche, 'health');
    assert.strictEqual(decodedAddState.nonce, 'testnonce1');
    ok('Standalone OAuth Client ID save preserves existing channel auth & encodes add_channel Google login flow');

    // 8. Public title humanization (zero format labels, hook-first <=60 chars) + qc/thumbnail priority resolution
    assert.strictEqual(stripFormatQualifiers('Learn Money Like a Baby (Long-Form)'), 'Learn Money Like a Baby');
    assert.strictEqual(stripFormatQualifiers('Focus Habits [Short-Form] (16:9)'), 'Focus Habits');
    const cleanLongTitle = buildSeriesAwareTitle('Learn Money Like a Baby (Long-Form)', 1, 'The Whole Money Game From Zero (4 Rules Nobody Taught You)');
    assert(!/long[- ]?form|short[- ]?form|16:9/i.test(cleanLongTitle), `Public title leaked format tag: ${cleanLongTitle}`);
    assert(cleanLongTitle.length <= 60, `Public title exceeded 60 chars (${cleanLongTitle.length}): ${cleanLongTitle}`);
    assert(!cleanLongTitle.startsWith('Learn Money Like a Baby'), `Title should front-load hook instead of series name: ${cleanLongTitle}`);

    const cleanSeries = seriesManager.startEpisode({
      channelKey: 'anymyn-finance',
      canonicalTitle: 'Money Mindset (Long-Form)',
      seriesSlug: 'money-mindset-longform',
      partNumber: 1,
      episodeTitle: 'Why Most People Stay Broke',
      projectSlug: 'money-mindset-part-1',
      videoFormat: 'longform'
    });
    const fakeProjDir = path.join(tmpRoot, 'videos', 'money-mindset-part-1');
    fs.mkdirSync(path.join(fakeProjDir, 'audio'), { recursive: true });
    fs.mkdirSync(path.join(fakeProjDir, 'qc'), { recursive: true });
    fs.writeFileSync(path.join(fakeProjDir, 'audio', 'scene_timing.json'), JSON.stringify({
      video_frame_rate: 60,
      scenes: [{ name: 'S01_Glass_Box', start_sec: 0 }]
    }));
    const genMeta = generateProjectMetadata('money-mindset-part-1', { force: true });
    assert(!/long[- ]?form/i.test(genMeta.title), `Generated title leaked Long-Form: ${genMeta.title}`);
    assert(genMeta.title.length <= 60, `Generated title exceeded 60 chars: ${genMeta.title}`);
    assert.strictEqual(genMeta.titleAngles.length, 5, 'Must generate 5 distinct psychological title+thumbnail angles');
    assert(genMeta.tags.every(t => t.length <= 35), 'All tags must be concise <=35 chars');
    assert.strictEqual(genMeta.qualityAudit.passed, true, 'Generated metadata must pass qualityAudit');
    assert(!/long[- ]?form/i.test(genMeta.description), `Generated description leaked Long-Form`);
    assert(genMeta.hashtags.every(h => !/longform/i.test(h)), `Generated hashtags leaked LongForm: ${genMeta.hashtags.join(',')}`);
    assert.strictEqual(genMeta.chapters[0].title, 'Glass Box');

    const qcThumbFile = path.join(fakeProjDir, 'qc', 'thumbnail.png');
    fs.writeFileSync(qcThumbFile, Buffer.from('89504e470d0a1a0a', 'hex'));
    const resolvedQcThumb = resolveThumbnailPath('money-mindset-part-1', {}, fakeProjDir, null);
    assert.strictEqual(resolvedQcThumb.source, 'custom_qc');
    assert.strictEqual(resolvedQcThumb.path, qcThumbFile);
    assert(cleanSeries.episode.projectSlug === 'money-mindset-part-1');
    ok('Public title sanitization strips Long-Form qualifiers & scanner prioritizes qc/thumbnail.png');
  } finally {
    server.close();
  }

  console.log(`\nResults: ${passed} passed, ${failed} failed.\n`);
  if (failed > 0) process.exit(1);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
