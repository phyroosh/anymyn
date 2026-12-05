/**
 * ANYMYN Studio — Upload-First Redesign Verification Suite
 *
 * Runs against an isolated temporary workspace and SQLite database
 * so real production data and the real YouTube channel are untouched.
 */

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { execSync } = require('child_process');

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'anymyn-upload-first-'));
fs.mkdirSync(path.join(tmpRoot, 'videos'), { recursive: true });
fs.mkdirSync(path.join(tmpRoot, 'series'), { recursive: true });
fs.mkdirSync(path.join(tmpRoot, 'studio', 'renders'), { recursive: true });
const dbPath = path.join(tmpRoot, 'test_studio.db');

process.env.ANYMYN_ROOT_DIR = tmpRoot;
process.env.ANYMYN_DB_PATH = dbPath;

const { scanAllProjects, selectLatestStudioProject } = require('./scanner');
const { YouTubeAuth, UploadLedger, ProjectMeta } = require('./db');

function makeTinyMp4(outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  execSync(
    `ffmpeg -y -f lavfi -i "color=c=0xF3EFE5:s=360x640:d=1.5" -f lavfi -i "sine=frequency=440:duration=1.5" -c:v libopenh264 -pix_fmt yuv420p -c:a aac -shortest "${outPath}"`,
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

function createProject(slug, {
  withRender = true,
  qcStatus = 'passed', // 'passed' | 'failed' | 'missing' | 'pending'
  withMetadata = true,
  withFrame = true,
  mtimeOffsetMs = 0
} = {}) {
  const dir = path.join(tmpRoot, 'videos', slug);
  fs.mkdirSync(path.join(dir, 'script'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'qc'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'script', 'script.md'), `# ${slug}\n\nTest script content.\n`, 'utf8');

  if (withRender) {
    const mp4 = path.join(dir, 'renders', `${slug}_master.mp4`);
    makeTinyMp4(mp4);
    const t = new Date(Date.now() + mtimeOffsetMs);
    fs.utimesSync(mp4, t, t);
  }

  if (withFrame) {
    makeTinyPng(path.join(dir, 'qc', 'frames', 'frame_01.png'));
  }

  if (qcStatus === 'passed') {
    fs.writeFileSync(path.join(dir, 'qc', 'qc_report.md'), '# QC\n**Overall Status:** **PASSED / BROADCAST READY**\n', 'utf8');
  } else if (qcStatus === 'failed') {
    fs.writeFileSync(path.join(dir, 'qc', 'qc_report.md'), '# QC\n**Overall Status:** **FAILED**\n', 'utf8');
  } else if (qcStatus === 'pending') {
    fs.writeFileSync(path.join(dir, 'qc', 'qc_report.md'), '# QC\nNotes pending inspection.\n', 'utf8');
  }

  if (withMetadata) {
    fs.writeFileSync(path.join(dir, 'youtube_metadata.json'), JSON.stringify({
      slug,
      title: `Title for ${slug}`,
      description: `Detailed educational breakdown for ${slug}.`,
      tags: ['finance', 'money', 'anymyn'],
      category: '27',
      language: 'en',
      isSynthetic: true
    }, null, 2), 'utf8');
  }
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
        const buf = Buffer.concat(chunks);
        const text = buf.toString('utf8');
        try {
          resolve({ status: res.statusCode, headers: res.headers, body: JSON.parse(text), raw: buf });
        } catch {
          resolve({ status: res.statusCode, headers: res.headers, body: text, raw: buf });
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
  console.log('  ANYMYN STUDIO — UPLOAD-FIRST BACKEND & API TEST SUITE');
  console.log('==========================================================\n');

  let passed = 0;
  const test = async (name, fn) => {
    try {
      await fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}:`, err.message);
      throw err;
    }
  };

  // 1. Empty state when no projects or no rendered videos
  await test('Empty state: returns null when only unrendered script projects exist', () => {
    createProject('draft-only-video', { withRender: false, qcStatus: 'passed', withMetadata: true });
    const projects = scanAllProjects({ includeDocuments: false });
    const selected = selectLatestStudioProject(projects);
    assert.strictEqual(selected, null);
    assert.strictEqual(projects[0].publishStatus, 'in_production');
    assert.strictEqual(projects[0].renderReady, false);
  });

  // 2. Missing QC & Missing Metadata reporting
  await test('Readiness honesty: missing QC report and failed QC block eligibility with exact reasons', () => {
    createProject('missing-qc-video', { withRender: true, qcStatus: 'missing', withMetadata: true, mtimeOffsetMs: 1000 });
    createProject('failed-qc-video', { withRender: true, qcStatus: 'failed', withMetadata: true, mtimeOffsetMs: 2000 });
    createProject('missing-meta-video', { withRender: true, qcStatus: 'passed', withMetadata: false, mtimeOffsetMs: 3000 });

    const projects = scanAllProjects({ includeDocuments: false });
    const missingQc = projects.find(p => p.slug === 'missing-qc-video');
    const failedQc = projects.find(p => p.slug === 'failed-qc-video');
    const missingMeta = projects.find(p => p.slug === 'missing-meta-video');

    assert.strictEqual(missingQc.publishStatus, 'qc_required');
    assert.strictEqual(missingQc.qcPassed, false);
    assert.strictEqual(missingQc.isEligibleToUpload, false);

    assert.strictEqual(failedQc.publishStatus, 'qc_required');
    assert.strictEqual(failedQc.qcVerdict, 'failed');
    assert.strictEqual(failedQc.isEligibleToUpload, false);

    assert.strictEqual(missingMeta.publishStatus, 'metadata_required');
    assert.strictEqual(missingMeta.qcPassed, true);
    assert.strictEqual(missingMeta.metadataReady, false);
    assert.ok(missingMeta.metadataChecks.missing.includes('Description'));
    assert.ok(missingMeta.metadataChecks.missing.includes('Tags'));
  });

  // 3. Intelligent selection prioritizes completed + QC passed + metadata ready + not uploaded
  await test('Selection prioritizes valid render + QC passed + metadata ready + not uploaded over newer incomplete video', () => {
    createProject('eligible-older', { withRender: true, qcStatus: 'passed', withMetadata: true, mtimeOffsetMs: -10000 });
    const projects = scanAllProjects({ includeDocuments: false });
    const selected = selectLatestStudioProject(projects);
    assert.strictEqual(selected.slug, 'eligible-older');
    assert.strictEqual(selected.publishStatus, 'ready_to_upload');
    assert.strictEqual(selected.isEligibleToUpload, true);
  });

  // 4. Newer eligible video wins over older eligible video; already-uploaded video loses to un-uploaded eligible
  await test('Selection prefers newer eligible video and shows uploaded status once all eligible are uploaded', () => {
    createProject('eligible-newer', { withRender: true, qcStatus: 'passed', withMetadata: true, mtimeOffsetMs: 10000 });
    let projects = scanAllProjects({ includeDocuments: false });
    assert.strictEqual(selectLatestStudioProject(projects).slug, 'eligible-newer');

    // Simulate eligible-newer uploaded privately
    UploadLedger.create({
      id: 'up_test_1',
      project_slug: 'eligible-newer',
      youtube_video_id: 'YT_MOCK_ID_1',
      title: 'Title for eligible-newer',
      privacy_status: 'private',
      status: 'success',
      bytes_uploaded: 1000,
      total_bytes: 1000,
      youtube_url: 'https://youtu.be/YT_MOCK_ID_1'
    });

    projects = scanAllProjects({ includeDocuments: false });
    // Now eligible-older (un-uploaded) should be prioritized over already-uploaded eligible-newer!
    assert.strictEqual(selectLatestStudioProject(projects).slug, 'eligible-older');

    // Upload eligible-older too (public)
    UploadLedger.create({
      id: 'up_test_2',
      project_slug: 'eligible-older',
      youtube_video_id: 'YT_MOCK_ID_2',
      title: 'Title for eligible-older',
      privacy_status: 'public',
      status: 'success',
      bytes_uploaded: 1000,
      total_bytes: 1000,
      youtube_url: 'https://youtu.be/YT_MOCK_ID_2'
    });
    ProjectMeta.save('eligible-older', { privacy_status: 'public', youtube_status: 'published' });

    // Re-add a clean un-uploaded eligible vs check fallback when all completed are uploaded
    // Currently missing-qc-video / missing-meta-video are tier 2 (incomplete), let's verify status of uploaded ones:
    const newerProj = scanAllProjects({ includeDocuments: false }).find(p => p.slug === 'eligible-newer');
    const olderProj = scanAllProjects({ includeDocuments: false }).find(p => p.slug === 'eligible-older');
    assert.strictEqual(newerProj.publishStatus, 'uploaded_private');
    assert.strictEqual(newerProj.isEligibleToUpload, false);
    assert.strictEqual(olderProj.publishStatus, 'published');
    assert.strictEqual(olderProj.isEligibleToUpload, false);
  });

  // 5. HTTP Server integration: overview, single-frame thumbnail, pre-flight guards, duplicate block, metadata save
  // Mock googleapis youtube.videos.insert BEFORE requiring server.js
  const { google } = require('googleapis');
  const origYoutubeFactory = google.youtube;
  google.youtube = () => ({
    videos: {
      insert: async (params, opts) => {
        if (opts && opts.onUploadProgress) {
          opts.onUploadProgress({ bytesRead: 1024 });
        }
        const isSched = Boolean(params.requestBody?.status?.publishAt);
        return {
          data: {
            id: isSched ? 'MOCK_SCHED_123' : 'MOCK_PRIV_456',
            status: {
              privacyStatus: params.requestBody.status.privacyStatus,
              publishAt: params.requestBody.status.publishAt || undefined
            }
          }
        };
      }
    },
    thumbnails: {
      set: async () => ({ data: {} })
    }
  });

  const { startServer } = require('./server');
  const server = startServer(0);
  await new Promise(resolve => server.once('listening', resolve));
  const port = server.address().port;

  try {
    createProject('ready-to-test-upload', { withRender: true, qcStatus: 'passed', withMetadata: true, mtimeOffsetMs: 50000 });

    await test('HTTP GET /api/overview returns latestStudioSlug pointing to eligible video', async () => {
      const res = await httpReq(port, 'GET', '/api/overview');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.success, true);
      assert.strictEqual(res.body.latestStudioSlug, 'ready-to-test-upload');
    });

    await test('HTTP GET /api/media/thumbnail/:slug serves single PNG frame without 404', async () => {
      const res = await httpReq(port, 'GET', '/api/media/thumbnail/ready-to-test-upload');
      assert.strictEqual(res.status, 200);
      assert.ok(String(res.headers['content-type']).includes('image/png'));
      assert.ok(res.raw.length > 100);
    });

    await test('Upload pre-flight rejects when YouTube account is disconnected', async () => {
      const res = await httpReq(port, 'POST', '/api/youtube/upload', {
        projectSlug: 'ready-to-test-upload',
        title: 'Test',
        privacyStatus: 'private'
      });
      assert.strictEqual(res.status, 400);
      assert.strictEqual(res.body.requiresAuth, true);
    });

    // Connect mocked OAuth tokens in isolated DB
    YouTubeAuth.saveCredentials('mock-client-id', 'mock-client-secret');
    YouTubeAuth.saveTokens(
      { access_token: 'mock-access', refresh_token: 'mock-refresh', expiry_date: Date.now() + 3600000 },
      { id: 'UC_MOCK_1', title: 'Mock Finance Channel', thumbnail: '' }
    );

    await test('Upload pre-flight rejects QC-failed video', async () => {
      const res = await httpReq(port, 'POST', '/api/youtube/upload', {
        projectSlug: 'failed-qc-video',
        title: 'Should Fail QC',
        privacyStatus: 'private'
      });
      assert.strictEqual(res.status, 400);
      assert.ok(res.body.error.toLowerCase().includes('qc'));
    });

    await test('Upload pre-flight blocks unconfirmed public or scheduled upload', async () => {
      const pubRes = await httpReq(port, 'POST', '/api/youtube/upload', {
        projectSlug: 'ready-to-test-upload',
        title: 'Public Without Confirm',
        privacyStatus: 'public',
        confirmPublic: false
      });
      assert.strictEqual(pubRes.status, 400);
      assert.strictEqual(pubRes.body.requiresConfirmation, true);

      const schedRes = await httpReq(port, 'POST', '/api/youtube/upload', {
        projectSlug: 'ready-to-test-upload',
        title: 'Scheduled Without Confirm',
        privacyStatus: 'scheduled',
        scheduledPublishTime: new Date(Date.now() + 3600000).toISOString(),
        confirmPublic: false
      });
      assert.strictEqual(schedRes.status, 400);
      assert.strictEqual(schedRes.body.requiresConfirmation, true);
    });

    await test('Private upload succeeds via mocked YouTube API and updates project publishStatus + blocks duplicate upload', async () => {
      const upRes = await httpReq(port, 'POST', '/api/youtube/upload', {
        projectSlug: 'ready-to-test-upload',
        title: 'Ready To Test Upload',
        description: 'Desc',
        tags: ['finance'],
        categoryId: '27',
        defaultLanguage: 'en',
        privacyStatus: 'private'
      });
      assert.strictEqual(upRes.status, 200);
      assert.ok(upRes.body.uploadId);

      // Wait briefly for async upload completion
      let prog = null;
      for (let i = 0; i < 20; i++) {
        await new Promise(r => setTimeout(r, 100));
        const pRes = await httpReq(port, 'GET', `/api/youtube/upload-progress/${upRes.body.uploadId}`);
        prog = pRes.body.progress;
        if (prog && (prog.status === 'success' || prog.status === 'failed')) break;
      }
      assert.strictEqual(prog.status, 'success');
      assert.strictEqual(prog.youtubeVideoId, 'MOCK_PRIV_456');

      const projRes = await httpReq(port, 'GET', '/api/projects/ready-to-test-upload');
      assert.strictEqual(projRes.body.project.publishStatus, 'uploaded_private');
      assert.strictEqual(projRes.body.project.metadata.youtubeVideoId, 'MOCK_PRIV_456');

      // Duplicate upload attempt must be blocked (409)
      const dupRes = await httpReq(port, 'POST', '/api/youtube/upload', {
        projectSlug: 'ready-to-test-upload',
        title: 'Duplicate Upload',
        privacyStatus: 'private'
      });
      assert.strictEqual(dupRes.status, 409);
    });

    await test('Scheduled upload sends privacyStatus=private + publishAt and transitions project to scheduled', async () => {
      createProject('ready-to-schedule', { withRender: true, qcStatus: 'passed', withMetadata: true, mtimeOffsetMs: 60000 });
      const futureIso = new Date(Date.now() + 24 * 3600000).toISOString();
      const upRes = await httpReq(port, 'POST', '/api/youtube/upload', {
        projectSlug: 'ready-to-schedule',
        title: 'Scheduled Video',
        description: 'Desc',
        tags: ['finance'],
        privacyStatus: 'scheduled',
        scheduledPublishTime: futureIso,
        timezone: 'Asia/Kolkata',
        confirmPublic: true
      });
      assert.strictEqual(upRes.status, 200);

      let prog = null;
      for (let i = 0; i < 20; i++) {
        await new Promise(r => setTimeout(r, 100));
        const pRes = await httpReq(port, 'GET', `/api/youtube/upload-progress/${upRes.body.uploadId}`);
        prog = pRes.body.progress;
        if (prog && (prog.status === 'scheduled' || prog.status === 'failed')) break;
      }
      assert.strictEqual(prog.status, 'scheduled');
      assert.strictEqual(prog.youtubeVideoId, 'MOCK_SCHED_123');

      const projRes = await httpReq(port, 'GET', '/api/projects/ready-to-schedule');
      assert.strictEqual(projRes.body.project.publishStatus, 'scheduled');
      assert.strictEqual(projRes.body.project.metadata.youtubeVideoId, 'MOCK_SCHED_123');
    });

    await test('Metadata edit persists to SQLite and disk JSON', async () => {
      const saveRes = await httpReq(port, 'POST', '/api/projects/ready-to-schedule/metadata', {
        youtubeTitle: 'Updated Scheduled Title',
        youtubeDescription: 'Updated Description Body',
        tags: ['wealth', 'budgeting'],
        categoryId: '28',
        defaultLanguage: 'en-US'
      });
      assert.strictEqual(saveRes.status, 200);
      const projRes = await httpReq(port, 'GET', '/api/projects/ready-to-schedule');
      assert.strictEqual(projRes.body.project.metadata.youtubeTitle, 'Updated Scheduled Title');
      assert.strictEqual(projRes.body.project.metadata.categoryId, '28');
      assert.strictEqual(projRes.body.project.metadata.defaultLanguage, 'en-US');
    });

    console.log(`\n==========================================================`);
    console.log(`  TEST RESULTS: ${passed} Passed, 0 Failed`);
    console.log(`==========================================================\n`);
  } finally {
    google.youtube = origYoutubeFactory;
    server.close();
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
