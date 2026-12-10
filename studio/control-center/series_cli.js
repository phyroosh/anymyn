#!/usr/bin/env node
/**
 * ANYMYN — Series Registry CLI
 *
 * Used by ANYMYN agents in fresh Antigravity chats and terminal workflows.
 * Shares the exact same authoritative SQLite registry & series_manager engine
 * as ANYMYN Studio Control Center.
 */

const {
  syncAll,
  createSeries,
  updateSeries,
  setSeriesStatus,
  startEpisode,
  updateEpisode,
  resumeEpisode,
  failEpisode,
  discoverChannelsForNextVideo,
  buildChannelAskQuestionPayload,
  buildFormatAskQuestionPayload,
  buildAskQuestionPayload,
  discoverSeriesForFreshChat,
  getSeriesContinuityContext,
  listAllSeries,
  getSeriesDetails,
  getEpisodeByIdentifier
} = require('./series_manager');
const { detectSeriesIntent } = require('./series_detector');
const { getActiveProfile, auditProject } = require('./localization_manager');
const { ChannelsDAO } = require('./db');

function parseArgs(argv) {
  const args = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const eqIdx = token.indexOf('=');
      if (eqIdx !== -1) {
        flags[token.slice(2, eqIdx)] = token.slice(eqIdx + 1);
      } else {
        const key = token.slice(2);
        const next = argv[i + 1];
        if (next !== undefined && !next.startsWith('--')) {
          flags[key] = next;
          i++;
        } else {
          flags[key] = true;
        }
      }
    } else {
      args.push(token);
    }
  }
  return { args, flags };
}

function printJson(obj) {
  console.log(JSON.stringify(obj, null, 2));
}

function main() {
  const { args, flags } = parseArgs(process.argv.slice(2));
  const cmd = args[0] || 'list';
  const asJson = !!flags.json;

  try {
    if (cmd === 'sync') {
      const res = syncAll();
      if (asJson) return printJson({ success: true, ...res });
      console.log(`Synced series registry: ${res.imported} imported, ${res.updated} manifest edits reconciled, ${res.updatedEpisodes} episodes updated from workspace.`);
      return;
    }

    if (cmd === 'channels') {
      const discovery = discoverChannelsForNextVideo({ includeArchived: !!flags.all });
      if (asJson) return printJson({ success: true, ...discovery });
      console.log(discovery.promptDisplay);
      return;
    }

    if (cmd === 'list' || cmd === 'discover') {
      const discovery = discoverSeriesForFreshChat({ includeArchived: !!flags.all, channelKey: flags.channel || null });
      if (asJson) return printJson({ success: true, ...discovery });
      console.log(discovery.promptDisplay);
      return;
    }

    if (cmd === 'detect') {
      const request = args.slice(1).join(' ') || flags.request || '';
      syncAll();
      const channels = ChannelsDAO.getAll({ status: 'active' });
      const allSeries = listAllSeries({ sync: false });
      const existing = flags.channel ? allSeries.filter(s => (s.channelKey || 'anymyn-finance') === flags.channel) : allSeries;
      const scopedChannels = flags.channel ? channels.filter(c => c.id === flags.channel) : channels;
      const detection = detectSeriesIntent(request, existing, scopedChannels);
      const channelAskQuestion = detection.needsChannelSelection
        ? buildChannelAskQuestionPayload(channels, allSeries)
        : null;
      const formatAskQuestion = detection.needsFormatSelection
        ? buildFormatAskQuestionPayload()
        : null;
      const seriesAskQuestion = detection.needsSeriesSelection
        ? buildAskQuestionPayload(detection.candidates && detection.candidates.length ? detection.candidates : existing, detection.matchedChannel || null)
        : null;

      let conflictInfo = null;
      if (detection.matchedSeries && detection.partNumber) {
        const existingEp = detection.matchedSeries.episodes.find(e => e.partNumber === detection.partNumber);
        if (existingEp) {
          conflictInfo = {
            conflict: true,
            reason: 'duplicate_part',
            existingEpisode: existingEp
          };
        }
      } else if (detection.matchedSeries && detection.matchedSeries.hasInProgress) {
        conflictInfo = {
          conflict: true,
          reason: 'episode_in_progress',
          inProgressEpisode: detection.matchedSeries.inProgressEpisodes[0]
        };
      }

      if (asJson) return printJson({ success: true, detection, conflictInfo, channelAskQuestion, formatAskQuestion, seriesAskQuestion });
      console.log('Intent:', detection.intent);
      console.log('Is Series Request:', detection.isSeriesRequest);
      if (detection.channelKey) console.log('Channel Key:', detection.channelKey);
      if (detection.needsChannelSelection) console.log('Channel Selection Needed:', true);
      if (detection.videoFormat) console.log('Video Format:', detection.videoFormat);
      if (detection.needsFormatSelection) console.log('Format Selection Needed:', true);
      if (detection.canonicalSeriesTitle) console.log('Series Title:', detection.canonicalSeriesTitle);
      if (detection.partNumber) console.log('Part Number:', detection.partNumber);
      if (detection.episodeSubtitle) console.log('Episode Subtitle:', detection.episodeSubtitle);
      if (detection.matchedSeries) console.log('Matched Existing Series:', `${detection.matchedSeries.canonicalTitle} (${detection.matchedSeries.seriesId})`);
      if (detection.clarificationQuestion) console.log('Clarification Needed:', detection.clarificationQuestion);
      if (conflictInfo) console.log('Conflict Notice:', JSON.stringify(conflictInfo));
      return;
    }

    if (cmd === 'inspect') {
      const target = args[1] || flags.series;
      if (!target) throw new Error('Series ID or slug required: series_cli.js inspect <series-slug>');
      const ctx = getSeriesContinuityContext(target);
      if (asJson) return printJson({ success: true, ...ctx });

      const s = ctx.series;
      console.log(`=== ${s.canonicalTitle} (${s.seriesId}) ===`);
      console.log(`Slug: ${s.slug} | Status: ${s.status} | Produced: ${s.producedCount} | Next Available Part: ${ctx.nextAvailablePartNumber}`);
      if (s.description) console.log(`Description: ${s.description}`);
      if (s.targetAudience) console.log(`Audience: ${s.targetAudience}`);
      if (s.youtubePlaylistId) console.log(`Linked YouTube Playlist: ${s.youtubePlaylistId}`);
      if (ctx.topicsAlreadyCovered.length > 0) {
        console.log(`\nTopics Already Covered:\n- ${ctx.topicsAlreadyCovered.join('\n- ')}`);
      }
      if (ctx.hooksAlreadyUsed.length > 0) {
        console.log(`\nHooks Already Used (DO NOT REPEAT):\n- ${ctx.hooksAlreadyUsed.join('\n- ')}`);
      }
      console.log('\nEpisodes:');
      if (ctx.episodeDetails.length === 0) {
        console.log('  (No episodes registered yet)');
      } else {
        for (const ep of ctx.episodeDetails) {
          console.log(`  - Part ${ep.partNumber}: ${ep.episodeTitle} [${ep.statusLabel}] (slug: ${ep.projectSlug || 'none'})`);
          if (ep.centralTopic) console.log(`    Topic: ${ep.centralTopic}`);
          if (ep.mainTakeaway) console.log(`    Takeaway: ${ep.mainTakeaway}`);
          if (ep.lastError) console.log(`    Error: ${ep.lastError}`);
          if (ep.scriptText) {
            console.log(`    Script Excerpt (${ep.artifacts.scriptPath}): ${ep.scriptText.slice(0, 240).replace(/\n+/g, ' ')}...`);
          }
        }
      }
      return;
    }

    if (cmd === 'create-series') {
      const res = createSeries({
        canonicalTitle: flags.title || args[1],
        slug: flags.slug,
        channelKey: flags.channel || null,
        description: flags.description || '',
        generalTopic: flags.topic || '',
        targetAudience: flags.audience,
        language: flags.language || 'en'
      });
      if (asJson) return printJson({ success: true, ...res });
      console.log(`${res.created ? 'Created' : 'Found existing'} series: ${res.series.canonicalTitle} (${res.series.seriesId})`);
      return;
    }

    if (cmd === 'start-episode') {
      const topics = flags.topics
        ? String(flags.topics).split(',').map(t => t.trim()).filter(Boolean)
        : [];
      const res = startEpisode({
        seriesIdOrSlug: flags.series,
        canonicalTitle: flags['series-title'],
        channelKey: flags.channel || null,
        seriesDescription: flags['series-description'] || '',
        generalTopic: flags['general-topic'] || '',
        targetAudience: flags.audience,
        language: flags.language || 'en',
        partNumber: flags.part !== undefined ? parseInt(flags.part, 10) : null,
        episodeTitle: flags.title || '',
        centralTopic: flags.topic || '',
        uniqueAngle: flags.angle || '',
        hook: flags.hook || '',
        mainTakeaway: flags.takeaway || '',
        episodeSummary: flags.summary || '',
        topicsCovered: topics,
        projectSlug: flags.slug || null,
        initialStatus: flags.status || 'planned',
        scaffoldDirs: flags['no-scaffold'] ? false : true,
        linkExistingProject: !!flags['link-existing'],
        allowWhileInProgress: !!flags['allow-concurrent'],
        allowArchived: !!flags['allow-archived'],
        videoFormat: flags.format || 'short'
      });
      if (asJson) {
        printJson(res);
      } else if (res.conflict) {
        console.error(`CONFLICT (${res.reason}): ${res.message}`);
        process.exitCode = 2;
        return;
      } else {
        console.log(`Registered Part ${res.episode.partNumber}: "${res.episode.episodeTitle}" (${res.episode.episodeId}) -> videos/${res.episode.projectSlug}/`);
      }
      if (res.conflict) process.exitCode = 2;
      return;
    }

    if (cmd === 'update-episode') {
      const target = flags.episode || args[1];
      if (!target) throw new Error('--episode <id-or-project-slug> is required');
      const patch = {};
      if (flags.status !== undefined) patch.status = flags.status;
      if (flags['qc-passed']) patch.qcPassed = true;
      if (flags.error !== undefined) patch.lastError = flags.error;
      if (flags.title !== undefined) patch.episodeTitle = flags.title;
      if (flags.topic !== undefined) patch.centralTopic = flags.topic;
      if (flags.angle !== undefined) patch.uniqueAngle = flags.angle;
      if (flags.hook !== undefined) patch.hook = flags.hook;
      if (flags.takeaway !== undefined) patch.mainTakeaway = flags.takeaway;
      if (flags.summary !== undefined) patch.episodeSummary = flags.summary;
      if (flags.topics !== undefined) {
        patch.topicsCovered = String(flags.topics).split(',').map(t => t.trim()).filter(Boolean);
      }
      if (flags['youtube-id'] !== undefined) patch.youtubeVideoId = flags['youtube-id'];
      if (flags['youtube-status'] !== undefined) patch.youtubeStatus = flags['youtube-status'];

      const res = updateEpisode(target, patch);
      if (asJson) return printJson({ success: true, ...res });
      console.log(`Updated Part ${res.episode.partNumber} (${res.episode.projectSlug}): status=${res.episode.statusLabel}, seriesProduced=${res.series.producedCount}, nextPart=${res.series.nextPartNumber}`);
      return;
    }

    if (cmd === 'resume-episode') {
      const target = flags.episode || args[1];
      if (!target) throw new Error('--episode <id-or-project-slug> is required');
      const res = resumeEpisode(target, flags.status || null);
      if (asJson) return printJson({ success: true, ...res });
      console.log(`Resumed Part ${res.episode.partNumber} (${res.episode.projectSlug}) -> ${res.episode.statusLabel}`);
      return;
    }

    if (cmd === 'fail-episode') {
      const target = flags.episode || args[1];
      if (!target) throw new Error('--episode <id-or-project-slug> is required');
      const res = failEpisode(target, flags.error || 'Production failed or interrupted.');
      if (asJson) return printJson({ success: true, ...res });
      console.log(`Marked Part ${res.episode.partNumber} as Failed (producedCount=${res.series.producedCount}, nextPartNumber=${res.series.nextPartNumber})`);
      return;
    }

    if (cmd === 'set-series-status') {
      const target = flags.series || args[1];
      const status = flags.status || args[2];
      if (!target || !status) throw new Error('Usage: set-series-status --series <id|slug> --status <active|paused|archived|completed>');
      const res = setSeriesStatus(target, status);
      if (asJson) return printJson({ success: true, series: res });
      console.log(`Series "${res.canonicalTitle}" status updated to ${res.status}`);
      return;
    }

    if (cmd === 'localization-profile') {
      const profile = getActiveProfile();
      if (asJson) return printJson({ success: true, profile });
      console.log('\n======================================================');
      console.log('  ANYMYN PERMANENT LOCALIZATION PROFILE');
      console.log('======================================================');
      console.log(`  Target Market:        ${profile.targetMarket}`);
      console.log(`  Primary Audience:     ${profile.primaryAudience}`);
      console.log(`  Language & Locale:    ${profile.primaryLanguage} (${profile.languageLocale})`);
      console.log(`  Default Currency:     ${profile.currency} (${profile.currencySymbol})`);
      console.log(`  Spoken Currency:      ${profile.currencySpokenForm}`);
      console.log(`  Narration Voice:      ${profile.narrationVoice.voiceName} (${profile.narrationVoice.voiceId})`);
      console.log(`  YouTube Timezone:     ${profile.youtubeMetadata.defaultTimezone}`);
      console.log('======================================================\n');
      return;
    }

    if (cmd === 'audit-localization') {
      const target = flags.episode || flags.project || args[1];
      if (!target) throw new Error('--episode or --project <slug> is required');
      const res = auditProject(target);
      if (asJson) return printJson({ success: true, ...res });
      console.log(`\nUSA Localization Audit for "${res.slug}": ${res.overallPassed ? '✅ PASS' : '❌ FAIL'}`);
      console.log(`Target Market: ${res.targetMarket} | Currency: ${res.currency}`);
      console.log(`Errors: ${res.totalErrors} | Warnings: ${res.totalWarnings}`);
      if (!res.overallPassed) {
        Object.entries(res.sections).forEach(([sec, data]) => {
          if (data.errors && data.errors.length > 0) {
            console.log(`\n[${sec}] (${data.errors.length} errors):`);
            data.errors.forEach(e => console.log(`  - ${e.rule}: ${e.message}`));
          }
        });
      }
      return;
    }

    throw new Error(`Unknown command "${cmd}". Available: sync, list, detect, inspect, create-series, start-episode, update-episode, resume-episode, fail-episode, set-series-status, localization-profile, audit-localization`);
  } catch (err) {
    if (asJson) {
      printJson({ success: false, error: err.message });
    } else {
      console.error(`Error: ${err.message}`);
    }
    process.exit(1);
  }
}

main();
