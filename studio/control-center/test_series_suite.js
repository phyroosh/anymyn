/**
 * ANYMYN Studio — Series Memory & Multi-Part Content System Test Suite
 *
 * Uses isolated temporary workspace & SQLite database with clearly labeled
 * [MOCK TEST FIXTURE] data so no real production projects are modified.
 *
 * Covers:
 * - Automatic Series Detection (series title vs episode title vs part number, one-offs, ambiguity)
 * - Test A: Create Part 1 (provisional -> status gates -> valid render + QC -> produced)
 * - Test B: Fresh-chat continuation via separate CLI subprocess ("Let's create the next parts.")
 * - Test C: Series selection & non-repetitive Part 2 continuity + series-aware YouTube metadata
 * - Test D: Duplicate prevention (DB uniqueness + API 409 conflict + resume recovery)
 * - Test E: Failed production (record preserved, producedCount & nextPartNumber NOT advanced)
 * - Manifest manual edit reconciliation, crash recovery, archive protection, playlist guard
 */

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { execSync, execFileSync } = require('child_process');

function makeTempWorkspace() {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'anymyn-series-test-'));
  fs.mkdirSync(path.join(tmpRoot, 'videos'), { recursive: true });
  fs.mkdirSync(path.join(tmpRoot, 'series'), { recursive: true });
  fs.mkdirSync(path.join(tmpRoot, 'studio', 'renders'), { recursive: true });
  const dbPath = path.join(tmpRoot, 'test_anymyn_studio.db');
  return { tmpRoot, dbPath };
}

function createRealTinyTestMp4(outputPath) {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  execSync(
    `ffmpeg -y -f lavfi -i "color=c=0xF3EFE5:s=360x640:d=1.2" -f lavfi -i "sine=frequency=440:duration=1.2" -c:v libopenh264 -pix_fmt yuv420p -c:a aac -shortest "${outputPath}"`,
    { stdio: 'ignore', timeout: 10000 }
  );
}

function httpRequest(port, method, reqPath, body = null) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: reqPath,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(data ? { 'Content-Length': Buffer.byteLength(data) } : {})
        }
      },
      (res) => {
        let chunks = '';
        res.on('data', d => { chunks += d; });
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(chunks) });
          } catch (_) {
            resolve({ status: res.statusCode, body: chunks });
          }
        });
      }
    );
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function runSuite() {
  const { tmpRoot, dbPath } = makeTempWorkspace();

  // Configure isolated environment BEFORE requiring DB / server modules
  process.env.ANYMYN_ROOT_DIR = tmpRoot;
  process.env.ANYMYN_DB_PATH = dbPath;
  process.env.ANYMYN_AUTO_START = 'false';

  const { detectSeriesIntent } = require('./series_detector');
  const seriesManager = require('./series_manager');
  const { generateProjectMetadata } = require('./metadata_generator');
  const { YouTubePlaylists } = require('./db');
  const { app } = require('./server');

  let passed = 0;
  let failed = 0;

  function test(name, fn) {
    try {
      fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}: ${err.message}`);
      failed++;
    }
  }

  async function asyncTest(name, fn) {
    try {
      await fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}: ${err.message}`);
      failed++;
    }
  }

  console.log('==========================================================');
  console.log('  RUNNING ANYMYN SERIES MEMORY & CONTINUITY TEST SUITE');
  console.log(`  Isolated Test Workspace: ${tmpRoot}`);
  console.log('==========================================================\n');

  try {
    // ------------------------------------------------------------------
    // 1. Series Detection Tests
    // ------------------------------------------------------------------
    test('Detector: extracts canonical series name (without "Part 1") and partNumber=1', () => {
      const res = detectSeriesIntent('Money Management Skills You Need to Know — Part 1.', []);
      assert.strictEqual(res.isSeriesRequest, true);
      assert.strictEqual(res.intent, 'create_or_open_episode');
      assert.strictEqual(res.canonicalSeriesTitle, 'Money Management Skills You Need to Know');
      assert.strictEqual(res.partNumber, 1);
      assert.ok(!res.canonicalSeriesTitle.toLowerCase().includes('part 1'));
    });

    test('Detector: handles "Create Part 2 of my investing series." against existing series', () => {
      const mockExisting = [{ seriesId: 'ser_mock1', slug: 'investing-basics', canonicalTitle: 'Investing Basics', generalTopic: 'Investing' }];
      const res = detectSeriesIntent('Create Part 2 of my investing series.', mockExisting);
      assert.strictEqual(res.isSeriesRequest, true);
      assert.strictEqual(res.partNumber, 2);
      assert.strictEqual(res.matchedSeries.seriesId, 'ser_mock1');
      assert.strictEqual(res.canonicalSeriesTitle, 'Investing Basics');
    });

    test('Detector: handles "Let\'s continue the budgeting series." & "Make another part of the financial literacy series."', () => {
      const mockExisting = [
        { seriesId: 'ser_b', slug: 'budgeting-mastery', canonicalTitle: 'Budgeting Mastery', generalTopic: 'Budgeting' },
        { seriesId: 'ser_f', slug: 'financial-literacy', canonicalTitle: 'Financial Literacy', generalTopic: 'Money' }
      ];
      const r1 = detectSeriesIntent("Let's continue the budgeting series.", mockExisting);
      assert.strictEqual(r1.intent, 'continue_series');
      assert.strictEqual(r1.matchedSeries.seriesId, 'ser_b');

      const r2 = detectSeriesIntent('Make another part of the financial literacy series.', mockExisting);
      assert.strictEqual(r2.intent, 'continue_series');
      assert.strictEqual(r2.matchedSeries.seriesId, 'ser_f');
    });

    test('Detector: identifies fresh-chat generic continuation requests', () => {
      for (const prompt of [
        "Let's create the next parts.",
        'I want to continue one of my series.',
        'Create the next episode.',
        'Continue my financial video series.'
      ]) {
        const res = detectSeriesIntent(prompt, []);
        assert.strictEqual(res.intent, 'list_for_continuation', `Failed on "${prompt}"`);
        assert.strictEqual(res.needsSeriesSelection, true);
      }
    });

    test('Detector: does NOT auto-create a series for a clear one-off video', () => {
      const res = detectSeriesIntent('Create a video explaining why credit card minimum payments trap people.', []);
      assert.strictEqual(res.intent, 'one_off');
      assert.strictEqual(res.isSeriesRequest, false);
    });

    test('Detector: asks concise clarification when topic ambiguously matches existing series', () => {
      const mockExisting = [{ seriesId: 'ser_inv', slug: 'investing-basics', canonicalTitle: 'Investing Basics', nextPartNumber: 3 }];
      const res = detectSeriesIntent('Make a video about investing basics', mockExisting);
      assert.strictEqual(res.intent, 'clarify');
      assert.strictEqual(res.isAmbiguous, true);
      assert.ok(res.clarificationQuestion.includes('Investing Basics'));
    });

    // ------------------------------------------------------------------
    // 2. Test A — Create Part 1
    // ------------------------------------------------------------------
    let part1EpisodeId;
    let moneySeriesId;

    test('Test A1: Create Part 1 from request -> canonical series & provisional episode linked', () => {
      const detected = detectSeriesIntent('Create Money Management Skills You Need to Know — Part 1.', []);
      const startRes = seriesManager.startEpisode({
        canonicalTitle: detected.canonicalSeriesTitle,
        seriesDescription: '[MOCK TEST FIXTURE] Controlled test series for Money Management.',
        generalTopic: 'Personal Finance & Cashflow Systems',
        partNumber: detected.partNumber,
        episodeTitle: 'Pay Yourself First [MOCK TEST FIXTURE]',
        centralTopic: 'Reversing Income - Spending = Savings into Day-1 automated saving',
        uniqueAngle: 'Parkinson Law visual cylinder test',
        hook: 'The biggest mistake in money management is saving what is left.',
        mainTakeaway: 'Automate 20% savings on Day 1.',
        topicsCovered: ['Parkinson Law', 'Pay Yourself First', 'Day-1 automation'],
        episodeSummary: '[MOCK TEST FIXTURE] Part 1 explains reversing the savings equation.',
        projectSlug: 'money-management-part-1',
        initialStatus: 'planned'
      });

      assert.strictEqual(startRes.success, true);
      assert.strictEqual(startRes.conflict, false);
      assert.strictEqual(startRes.series.canonicalTitle, 'Money Management Skills You Need to Know');
      assert.strictEqual(startRes.episode.partNumber, 1);
      assert.strictEqual(startRes.episode.projectSlug, 'money-management-part-1');
      assert.strictEqual(startRes.series.producedCount, 0);
      assert.strictEqual(startRes.series.nextPartNumber, 1);

      part1EpisodeId = startRes.episode.episodeId;
      moneySeriesId = startRes.series.seriesId;

      assert.ok(fs.existsSync(path.join(tmpRoot, 'series', 'series_registry.json')));
      assert.ok(fs.existsSync(path.join(tmpRoot, 'series', startRes.series.slug, 'series_manifest.json')));
      assert.ok(fs.existsSync(path.join(tmpRoot, 'series', startRes.series.slug, 'episode_01', 'episode.json')));
    });

    test('Test A2: Episode status progression & strict completion gate (cannot mark produced without render + QC)', () => {
      const epDir = path.join(tmpRoot, 'videos', 'money-management-part-1');
      fs.writeFileSync(
        path.join(epDir, 'script', 'script.md'),
        '# [MOCK TEST FIXTURE] Part 1 Script\n\nThe biggest mistake in money management is saving whatever is left at the end of the month.\n',
        'utf8'
      );
      fs.writeFileSync(path.join(epDir, 'retention_map.md'), '# [MOCK TEST FIXTURE] Retention Map\nOpen Loop: Why cash leaks by Day 28.', 'utf8');

      // Update status through production steps
      let upd = seriesManager.updateEpisode(part1EpisodeId, { status: 'script_approved' });
      assert.strictEqual(upd.episode.status, 'script_approved');
      assert.strictEqual(upd.series.producedCount, 0);

      // Script exists, but NO render & NO QC -> must reject 'produced'
      assert.throws(() => {
        seriesManager.updateEpisode(part1EpisodeId, { status: 'produced', qcPassed: true });
      }, /no valid rendered MP4/);

      // Now create a real valid tiny test MP4 + passing QC report
      createRealTinyTestMp4(path.join(epDir, 'renders', 'money_management_part_1_master.mp4'));
      fs.writeFileSync(
        path.join(epDir, 'qc', 'qc_report.md'),
        '# [MOCK TEST FIXTURE] QC Report\n**Overall Verdict:** PASS — BROADCAST READY\n',
        'utf8'
      );

      upd = seriesManager.updateEpisode(part1EpisodeId, { status: 'produced', qcPassed: true });
      assert.strictEqual(upd.episode.status, 'produced');
      assert.strictEqual(upd.episode.qcPassed, true);
      assert.ok(upd.episode.completedAt);
      assert.strictEqual(upd.series.producedCount, 1);
      assert.strictEqual(upd.series.latestCompletedPart, 1);
      assert.strictEqual(upd.series.nextPartNumber, 2);
      assert.ok(upd.episode.artifacts.finalVideoPath.endsWith('money_management_part_1_master.mp4'));
    });

    // ------------------------------------------------------------------
    // 3. Test B — Fresh-Chat Continuation (isolated subprocess CLI)
    // ------------------------------------------------------------------
    test('Test B: Fresh-chat CLI reads persistent registry without prior chat memory', () => {
      const detectJsonRaw = execFileSync(
        'node',
        [path.join(__dirname, 'series_cli.js'), 'detect', "Let's create the next parts.", '--json'],
        { env: { ...process.env, ANYMYN_ROOT_DIR: tmpRoot, ANYMYN_DB_PATH: dbPath }, encoding: 'utf8' }
      );
      const detected = JSON.parse(detectJsonRaw);
      assert.strictEqual(detected.detection.intent, 'list_for_continuation');
      assert.strictEqual(detected.detection.needsSeriesSelection, true);

      const listRaw = execFileSync(
        'node',
        [path.join(__dirname, 'series_cli.js'), 'list'],
        { env: { ...process.env, ANYMYN_ROOT_DIR: tmpRoot, ANYMYN_DB_PATH: dbPath }, encoding: 'utf8' }
      );
      assert.ok(listRaw.includes('Which series would you like to continue?'));
      assert.ok(listRaw.includes('Money Management Skills You Need to Know'));
      assert.ok(listRaw.includes('Last completed: Part 1'));
      assert.ok(listRaw.includes('Next episode: Part 2'));

      const listJsonRaw = execFileSync(
        'node',
        [path.join(__dirname, 'series_cli.js'), 'list', '--json'],
        { env: { ...process.env, ANYMYN_ROOT_DIR: tmpRoot, ANYMYN_DB_PATH: dbPath }, encoding: 'utf8' }
      );
      const listJson = JSON.parse(listJsonRaw);
      assert.strictEqual(listJson.askQuestion.question, 'Which series would you like to continue?');
      assert.strictEqual(listJson.askQuestion.is_multi_select, false);
      assert.ok(listJson.askQuestion.options[0].startsWith('(Recommended) Money Management Skills You Need to Know'));
      assert.ok(listJson.askQuestion.options[0].includes('Part 2'));
      assert.ok(listJson.askQuestion.options.includes('Start a new multi-part series'));
      assert.ok(!listJson.askQuestion.options.some(o => /^\d+\./.test(o) || o.toLowerCase() === 'other'));
    });

    // ------------------------------------------------------------------
    // 4. Test C — Select Series & Propose/Start Non-Repetitive Part 2
    // ------------------------------------------------------------------
    let part2EpisodeId;
    test('Test C: Selecting series loads Part 1 script/history & starts Part 2 with series-aware YouTube metadata', () => {
      const inspectRaw = execFileSync(
        'node',
        [path.join(__dirname, 'series_cli.js'), 'inspect', moneySeriesId, '--json'],
        { env: { ...process.env, ANYMYN_ROOT_DIR: tmpRoot, ANYMYN_DB_PATH: dbPath }, encoding: 'utf8' }
      );
      const ctx = JSON.parse(inspectRaw);
      assert.strictEqual(ctx.nextAvailablePartNumber, 2);
      assert.ok(ctx.episodeDetails[0].scriptText.includes('biggest mistake in money management'));
      assert.ok(ctx.topicsAlreadyCovered.includes('Pay Yourself First'));

      // Register genuinely new, non-repetitive Part 2 using actual nextAvailablePartNumber
      const start2 = seriesManager.startEpisode({
        seriesIdOrSlug: moneySeriesId,
        partNumber: ctx.nextAvailablePartNumber,
        episodeTitle: 'The Emergency Bucket System [MOCK TEST FIXTURE]',
        centralTopic: 'Separating a 6-month liquid emergency fund before investing',
        uniqueAngle: 'Shock-absorber hydraulic buffer analogy',
        hook: 'One unexpected hospital bill can erase three years of investing overnight.',
        mainTakeaway: 'Build a separate 6-month liquid buffer so emergencies never force debt.',
        topicsCovered: ['Emergency fund sizing', 'Liquid vs invested buckets'],
        episodeSummary: '[MOCK TEST FIXTURE] Part 2 teaches how to protect cashflow with a dedicated emergency buffer.',
        projectSlug: 'money-management-part-2',
        initialStatus: 'researching'
      });

      assert.strictEqual(start2.success, true);
      assert.strictEqual(start2.episode.partNumber, 2);
      part2EpisodeId = start2.episode.episodeId;

      // Generate series-aware YouTube metadata for Part 2 (hook-first <=60 chars, series continuity in description)
      const meta2 = generateProjectMetadata('money-management-part-2', { stage: 'STAGE_A_DRAFT' });
      assert.ok(meta2.title.length <= 60, `Expected <=60 char hook-first title, got ${meta2.title.length}: ${meta2.title}`);
      assert.ok(!meta2.title.startsWith('Money Management Skills You Need to Know'), 'Title must front-load hook instead of series label');
      assert.ok(meta2.title.includes('Emergency Bucket System'));
      assert.strictEqual(meta2.titleAngles.length, 5);
      assert.ok(meta2.description.includes('SERIES: Money Management Skills You Need to Know — Part 2'));
      assert.ok(meta2.description.includes('Previous Episode (Part 1)'));
      assert.strictEqual(meta2.series.seriesId, moneySeriesId);
      assert.strictEqual(meta2.series.partNumber, 2);
    });

    // ------------------------------------------------------------------
    // 5. Test D — Duplicate Prevention
    // ------------------------------------------------------------------
    test('Test D: Attempting duplicate Part 2 is blocked cleanly without overwriting existing episode', () => {
      const dupRes = seriesManager.startEpisode({
        seriesIdOrSlug: moneySeriesId,
        partNumber: 2,
        episodeTitle: 'Duplicate Part 2 Attempt',
        projectSlug: 'money-management-part-2-dup'
      });

      assert.strictEqual(dupRes.success, false);
      assert.strictEqual(dupRes.conflict, true);
      assert.strictEqual(dupRes.reason, 'duplicate_part');
      assert.strictEqual(dupRes.existingEpisode.episodeId, part2EpisodeId);
      assert.strictEqual(dupRes.existingEpisode.status, 'researching');
      assert.ok(!fs.existsSync(path.join(tmpRoot, 'videos', 'money-management-part-2-dup')));
    });

    // ------------------------------------------------------------------
    // 6. Test E — Failed Production Handling
    // ------------------------------------------------------------------
    test('Test E: Failed render preserves Part 2 record as failed and does NOT advance producedCount or nextPartNumber', () => {
      const failedRes = seriesManager.failEpisode(part2EpisodeId, '[MOCK TEST FIXTURE] Simulated Remotion render failure');
      assert.strictEqual(failedRes.episode.status, 'failed');
      assert.ok(failedRes.episode.lastError.includes('Simulated Remotion render failure'));
      assert.strictEqual(failedRes.series.producedCount, 1);
      assert.strictEqual(failedRes.series.nextPartNumber, 2); // Must NOT advance to 3!

      // Sync check must NOT falsely promote failed episode to produced
      seriesManager.syncAll();
      const reloaded = seriesManager.getSeriesDetails(moneySeriesId);
      assert.strictEqual(reloaded.producedCount, 1);
      assert.strictEqual(reloaded.nextPartNumber, 2);
      assert.strictEqual(reloaded.failedEpisodes.length, 1);

      // Resuming failed Part 2 clears error cleanly
      const resumed = seriesManager.resumeEpisode(part2EpisodeId);
      assert.strictEqual(resumed.episode.status, 'planned');
      assert.strictEqual(resumed.episode.lastError, null);
    });

    // ------------------------------------------------------------------
    // 7. Recovery, Manual Manifest Edit, Archive & HTTP API Tests
    // ------------------------------------------------------------------
    test('Recovery: completed render + QC missing DB status update gets reconciled automatically by syncAll()', () => {
      const s2 = seriesManager.createSeries({
        canonicalTitle: 'Investing Basics [MOCK TEST FIXTURE]',
        generalTopic: 'Index Investing'
      });
      const ep = seriesManager.startEpisode({
        seriesIdOrSlug: s2.series.seriesId,
        partNumber: 1,
        episodeTitle: 'Index Funds Explained',
        projectSlug: 'investing-basics-part-1',
        initialStatus: 'rendering'
      });

      const epDir = path.join(tmpRoot, 'videos', 'investing-basics-part-1');
      createRealTinyTestMp4(path.join(epDir, 'renders', 'investing_basics_part_1_master.mp4'));
      fs.writeFileSync(path.join(epDir, 'qc', 'qc_report.md'), '# QC\nOverall Verdict: PASS\n', 'utf8');

      // Simulate recovery via syncAll
      seriesManager.syncAll();
      const updated = seriesManager.getSeriesDetails(s2.series.seriesId);
      assert.strictEqual(updated.producedCount, 1);
      assert.strictEqual(updated.nextPartNumber, 2);
      assert.strictEqual(updated.episodes[0].status, 'produced');
      assert.strictEqual(updated.episodes[0].qcPassed, true);

      // Archive must preserve episode history & block new episodes
      const archived = seriesManager.setSeriesStatus(s2.series.seriesId, 'archived');
      assert.strictEqual(archived.status, 'archived');
      assert.strictEqual(archived.episodes.length, 1);
      const blocked = seriesManager.startEpisode({
        seriesIdOrSlug: s2.series.seriesId,
        episodeTitle: 'Should be blocked'
      });
      assert.strictEqual(blocked.conflict, true);
      assert.strictEqual(blocked.reason, 'series_archived');
    });

    test('Manifest Reconciliation: manual edits to series_manifest.json sync safely without breaking invariants', () => {
      const manifestPath = path.join(tmpRoot, 'series', 'money-management-skills-you-need-to-know', 'series_manifest.json');
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      manifest.description = 'Updated manually on disk [MOCK TEST FIXTURE]';
      // Attempt to tamper with producedCount -> must be ignored/recomputed!
      manifest.producedCount = 99;
      fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');

      seriesManager.syncAll();
      const ser = seriesManager.getSeriesDetails(moneySeriesId, { sync: false });
      assert.strictEqual(ser.description, 'Updated manually on disk [MOCK TEST FIXTURE]');
      assert.strictEqual(ser.producedCount, 1); // Invariant preserved!
    });

    await asyncTest('Studio HTTP API: /api/series endpoints enforce 409 conflict & duplicate playlist guard', async () => {
      // Seed a mock YouTube playlist to test duplicate playlist prevention
      YouTubePlaylists.upsert({
        playlist_id: 'PL_MOCK_001',
        channel_id: 'CH_MOCK',
        title: 'Money Management Skills You Need to Know',
        description: 'Mock playlist',
        privacy_status: 'public',
        item_count: 1
      });

      const server = await new Promise((resolve) => {
        const srv = app.listen(0, '127.0.0.1', () => resolve(srv));
      });
      const port = server.address().port;

      try {
        const listRes = await httpRequest(port, 'GET', '/api/series');
        assert.strictEqual(listRes.status, 200);
        assert.strictEqual(listRes.body.success, true);
        assert.ok(listRes.body.count >= 2);

        const detectRes = await httpRequest(port, 'POST', '/api/series/detect', {
          prompt: "Let's create the next parts."
        });
        assert.strictEqual(detectRes.status, 200);
        assert.strictEqual(detectRes.body.detection.intent, 'list_for_continuation');

        // Attempt duplicate Part 2 via HTTP -> expects 409 conflict
        const dupHttp = await httpRequest(port, 'POST', `/api/series/${moneySeriesId}/episodes`, {
          partNumber: 2,
          episodeTitle: 'Duplicate HTTP Test',
          projectSlug: 'dup-http-test'
        });
        assert.strictEqual(dupHttp.status, 409);
        assert.strictEqual(dupHttp.body.conflict, true);

        // Attempt duplicate YouTube playlist creation -> expects 409 conflict
        const dupPl = await httpRequest(port, 'POST', `/api/series/${moneySeriesId}/link-playlist`, {
          createNew: true,
          title: 'Money Management Skills You Need to Know'
        });
        assert.strictEqual(dupPl.status, 409);
        assert.strictEqual(dupPl.body.conflict, true);
        assert.strictEqual(dupPl.body.existingPlaylist.playlist_id, 'PL_MOCK_001');

        // Link verified playlist -> succeeds
        const linkOk = await httpRequest(port, 'POST', `/api/series/${moneySeriesId}/link-playlist`, {
          playlistId: 'PL_MOCK_001'
        });
        assert.strictEqual(linkOk.status, 200);
        assert.strictEqual(linkOk.body.series.youtubePlaylistId, 'PL_MOCK_001');
      } finally {
        await new Promise(resolve => server.close(resolve));
      }
    });
  } finally {
    // Cleanup temporary test workspace
    try {
      fs.rmSync(tmpRoot, { recursive: true, force: true });
    } catch (_) {}
  }

  console.log(`\nResults: ${passed} passed, ${failed} failed.`);
  if (failed > 0) process.exit(1);
}

runSuite().catch((err) => {
  console.error('Fatal test suite error:', err);
  process.exit(1);
});
