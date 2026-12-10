/**
 * ANYMYN — Persistent Series Registry & Multi-Part Production Manager
 *
 * Single authoritative source of truth: SQLite (`anymyn_studio.db`).
 * Exportable project records:
 *   series/series_registry.json
 *   series/<series-slug>/series_manifest.json
 *   series/<series-slug>/episode_<NN>/episode.json
 *
 * Links every episode to its real video project (`videos/<project-slug>/`)
 * without duplicating heavy media or creating competing sources of truth.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {
  db,
  runInTransaction,
  ProjectMeta,
  UploadLedger,
  ActivityLog,
  YouTubeVideos,
  YouTubePlaylists,
  SeriesDAO,
  SeriesEpisodesDAO,
  SeriesEventsDAO,
  ChannelsDAO
} = require('./db');
const { probeVideo, evaluateQcReport } = require('./scanner');
const { slugify, stripPartMarkers } = require('./series_detector');

const ROOT_DIR = process.env.ANYMYN_ROOT_DIR
  ? path.resolve(process.env.ANYMYN_ROOT_DIR)
  : path.resolve(__dirname, '../..');
const VIDEOS_DIR = path.join(ROOT_DIR, 'videos');
const STUDIO_RENDERS_DIR = path.join(ROOT_DIR, 'studio', 'renders');
const SERIES_DIR = path.join(ROOT_DIR, 'series');

const EPISODE_STATUSES = [
  'planned',
  'researching',
  'script_approved',
  'awaiting_voiceover',
  'voiceover_generated',
  'animating',
  'rendering',
  'quality_inspection',
  'produced',
  'uploaded',
  'scheduled',
  'published',
  'failed',
  'paused'
];

const SERIES_STATUSES = ['active', 'paused', 'archived', 'completed'];
const PRODUCED_STATUSES = new Set(['produced', 'uploaded', 'scheduled', 'published']);
const IN_PROGRESS_STATUSES = new Set([
  'planned',
  'researching',
  'script_approved',
  'awaiting_voiceover',
  'voiceover_generated',
  'animating',
  'rendering',
  'quality_inspection',
  'paused'
]);

const STATUS_LABELS = {
  planned: 'Planned',
  researching: 'Researching',
  script_approved: 'Script Approved',
  awaiting_voiceover: 'Awaiting Voiceover',
  voiceover_generated: 'Voiceover Generated',
  animating: 'Animating',
  rendering: 'Rendering',
  quality_inspection: 'Quality Inspection',
  produced: 'Produced',
  uploaded: 'Uploaded',
  scheduled: 'Scheduled',
  published: 'Published',
  failed: 'Failed',
  paused: 'Paused'
};

function normalizeEpisodeStatus(raw) {
  if (!raw) return 'planned';
  const norm = String(raw).trim().toLowerCase().replace(/[\s-]+/g, '_');
  if (!EPISODE_STATUSES.includes(norm)) {
    throw new Error(`Invalid episode status "${raw}". Allowed: ${EPISODE_STATUSES.join(', ')}`);
  }
  return norm;
}

function normalizeSeriesStatus(raw) {
  if (!raw) return 'active';
  const norm = String(raw).trim().toLowerCase().replace(/[\s-]+/g, '_');
  if (!SERIES_STATUSES.includes(norm)) {
    throw new Error(`Invalid series status "${raw}". Allowed: ${SERIES_STATUSES.join(', ')}`);
  }
  return norm;
}

function sha256Text(text) {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

function safeJsonParse(str, fallback) {
  if (!str) return fallback;
  if (typeof str !== 'string') return str;
  try {
    return JSON.parse(str);
  } catch (_) {
    return fallback;
  }
}

function toRelPath(absOrRel) {
  if (!absOrRel) return null;
  const abs = path.isAbsolute(absOrRel) ? absOrRel : path.resolve(ROOT_DIR, absOrRel);
  if (!fs.existsSync(abs)) return null;
  return path.relative(ROOT_DIR, abs).replace(/\\/g, '/');
}

function resolveExistingRelPath(candidate) {
  if (!candidate) return null;
  const abs = path.isAbsolute(candidate) ? candidate : path.resolve(ROOT_DIR, candidate);
  if (!fs.existsSync(abs)) return null;
  return path.relative(ROOT_DIR, abs).replace(/\\/g, '/');
}

function padPart(num) {
  return String(Number(num) || 0).padStart(2, '0');
}

function generateId(prefix) {
  return `${prefix}_${crypto.randomBytes(6).toString('hex')}`;
}

/**
 * Verifies whether a project has a real rendered master MP4 and a passing QC report.
 */
function evaluateProjectProductionState(projectSlug) {
  if (!projectSlug) {
    return {
      projectDirRel: null,
      artifacts: {},
      hasValidRender: false,
      qcPassed: false,
      qcVerdict: 'missing',
      renderProbe: null
    };
  }

  const projectDir = path.join(VIDEOS_DIR, projectSlug);
  const exists = fs.existsSync(projectDir) && fs.statSync(projectDir).isDirectory();
  if (!exists) {
    return {
      projectDirRel: null,
      artifacts: {},
      hasValidRender: false,
      qcPassed: false,
      qcVerdict: 'missing',
      renderProbe: null
    };
  }

  // Locate render MP4
  let renderAbs = null;
  const rendersDir = path.join(projectDir, 'renders');
  if (fs.existsSync(rendersDir)) {
    const mp4s = fs.readdirSync(rendersDir).filter(f => f.endsWith('.mp4'));
    const chosen = mp4s.find(f => f.includes('master')) || mp4s[0];
    if (chosen) renderAbs = path.join(rendersDir, chosen);
  }
  if (!renderAbs) {
    const fallbackRender = path.join(STUDIO_RENDERS_DIR, `${projectSlug.replace(/-/g, '_')}_master.mp4`);
    if (fs.existsSync(fallbackRender)) renderAbs = fallbackRender;
  }

  let hasValidRender = false;
  let renderProbe = null;
  let renderMtimeIso = null;
  if (renderAbs && fs.existsSync(renderAbs)) {
    const st = fs.statSync(renderAbs);
    if (st.size > 1024) {
      const probed = probeVideo(renderAbs);
      if (probed && probed.duration > 0) {
        hasValidRender = true;
        renderProbe = probed;
        renderMtimeIso = st.mtime.toISOString();
      }
    }
  }

  // Check QC report verdict honestly via shared scanner evaluator
  const qcReportAbs = path.join(projectDir, 'qc', 'qc_report.md');
  const { qcPassed, qcVerdict } = evaluateQcReport(qcReportAbs, hasValidRender);

  // Discover real audio / voiceover files
  const audioDir = path.join(projectDir, 'audio');
  let voiceoverAbs = null;
  let voiceId = null;
  let voiceModel = null;
  if (fs.existsSync(audioDir)) {
    const audioFiles = fs.readdirSync(audioDir);
    const voFile = audioFiles.find(f =>
      f.startsWith('voiceover_gemini_original') ||
      f.startsWith('voiceover_elevenlabs_original') ||
      f.includes('voiceover_full')
    );
    if (voFile) voiceoverAbs = path.join(audioDir, voFile);

    const voMetaPath = path.join(audioDir, 'voiceover_metadata.json');
    if (fs.existsSync(voMetaPath)) {
      const voMeta = safeJsonParse(fs.readFileSync(voMetaPath, 'utf8'), null);
      if (voMeta) {
        voiceId = voMeta.voiceId || null;
        voiceModel = voMeta.modelId || null;
      }
    }
  }

  // Discover real research files
  const researchDir = path.join(projectDir, 'research');
  let researchRecords = [];
  if (fs.existsSync(researchDir)) {
    researchRecords = fs.readdirSync(researchDir)
      .filter(f => !f.startsWith('.') && !f.startsWith('__'))
      .sort()
      .map(f => path.relative(ROOT_DIR, path.join(researchDir, f)).replace(/\\/g, '/'));
  }

  return {
    projectDirRel: path.relative(ROOT_DIR, projectDir).replace(/\\/g, '/'),
    artifacts: {
      scriptPath: resolveExistingRelPath(path.join(projectDir, 'script', 'script.md')),
      elevenlabsScriptPath: resolveExistingRelPath(path.join(projectDir, 'voiceover', 'elevenlabs_script.txt')),
      storyboardPath: resolveExistingRelPath(path.join(projectDir, 'storyboard', 'storyboard.md')),
      retentionMapPath: resolveExistingRelPath(path.join(projectDir, 'retention_map.md')),
      researchRecords,
      calculationsPath: resolveExistingRelPath(path.join(projectDir, 'research', 'verified_calculations.json')),
      voiceoverPath: voiceoverAbs ? toRelPath(voiceoverAbs) : null,
      voiceId,
      voiceModel,
      finalVideoPath: hasValidRender && renderAbs ? toRelPath(renderAbs) : null,
      qcReportPath: resolveExistingRelPath(qcReportAbs),
      contactSheetPath: resolveExistingRelPath(path.join(projectDir, 'qc', 'contact_sheet.png')),
      youtubeMetadataPath: resolveExistingRelPath(path.join(projectDir, 'youtube_metadata.json'))
    },
    hasValidRender,
    renderMtimeIso,
    renderProbe,
    qcPassed,
    qcVerdict
  };
}

function formatEpisode(row) {
  if (!row) return null;
  return {
    episodeId: row.id,
    seriesId: row.series_id,
    partNumber: row.part_number,
    projectSlug: row.project_slug || null,
    episodeTitle: row.episode_title,
    centralTopic: row.central_topic || '',
    uniqueAngle: row.unique_angle || '',
    hook: row.hook || '',
    mainTakeaway: row.main_takeaway || '',
    topicsCovered: safeJsonParse(row.topics_covered_json, []),
    episodeSummary: row.episode_summary || '',
    projectDir: row.project_dir || null,
    artifacts: {
      scriptPath: row.script_path || null,
      storyboardPath: row.storyboard_path || null,
      retentionMapPath: row.retention_map_path || null,
      researchRecords: safeJsonParse(row.research_records_json, []),
      calculationsPath: row.calculations_path || null,
      voiceoverPath: row.voiceover_path || null,
      voiceId: row.voice_id || null,
      voiceModel: row.voice_model || null,
      finalVideoPath: row.final_video_path || null,
      youtubeMetadataPath: row.youtube_metadata_path || null
    },
    youtube: {
      videoId: row.youtube_video_id || null,
      url: row.youtube_video_id ? `https://youtu.be/${row.youtube_video_id}` : null,
      publicationStatus: row.youtube_status || 'not_uploaded',
      playlistId: row.youtube_playlist_id || null
    },
    status: row.status,
    statusLabel: STATUS_LABELS[row.status] || row.status,
    isProduced: PRODUCED_STATUSES.has(row.status),
    isInProgress: IN_PROGRESS_STATUSES.has(row.status),
    qcPassed: !!row.qc_passed,
    lastError: row.last_error || null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    completedAt: row.completed_at || null
  };
}

function formatSeries(row, episodesRows = null) {
  if (!row) return null;
  const episodes = (episodesRows || SeriesEpisodesDAO.getBySeries(row.id)).map(formatEpisode);
  const producedEpisodes = episodes.filter(e => e.isProduced);
  const latestCompletedEpisode = producedEpisodes.length > 0
    ? producedEpisodes[producedEpisodes.length - 1]
    : null;
  const inProgressEpisodes = episodes.filter(e => e.isInProgress);
  const failedEpisodes = episodes.filter(e => e.status === 'failed');

  return {
    seriesId: row.id,
    slug: row.slug,
    channelKey: row.channel_key || 'anymyn-finance',
    canonicalTitle: row.canonical_title,
    description: row.description || '',
    generalTopic: row.general_topic || '',
    targetAudience: row.target_audience || '',
    language: row.language || 'en',
    languageLocale: row.language_locale || 'en-US',
    targetMarket: row.target_market || 'United States',
    currency: row.currency || 'USD',
    localizationProfile: row.localization_profile || 'usa',
    status: row.status,
    producedCount: row.produced_count,
    nextPartNumber: row.next_part_number,
    latestCompletedPart: latestCompletedEpisode ? latestCompletedEpisode.partNumber : null,
    latestCompletedEpisode,
    inProgressEpisodes,
    failedEpisodes,
    hasInProgress: inProgressEpisodes.length > 0,
    totalEpisodesCount: episodes.length,
    nextUnusedPartNumber: episodes.length > 0 ? Math.max(...episodes.map(e => e.partNumber)) + 1 : 1,
    youtubePlaylistId: row.youtube_playlist_id || null,
    visualIdentityNotes: row.visual_identity_notes || '',
    narrativeIdentityNotes: row.narrative_identity_notes || '',
    educationalRoadmap: safeJsonParse(row.educational_roadmap_json, []),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    manifestPath: `series/${row.slug}/series_manifest.json`,
    episodes
  };
}

/**
 * Deterministic counter computation inside DB transaction.
 * Never advances next_part_number or produced_count for incomplete/failed episodes.
 * Never renumbers completed episodes when gaps exist.
 */
function recomputeSeriesCounters(seriesId) {
  const episodes = SeriesEpisodesDAO.getBySeries(seriesId);
  const produced = episodes.filter(e => PRODUCED_STATUSES.has(e.status));
  const producedCount = produced.length;
  const latestCompletedPart = produced.length > 0
    ? Math.max(...produced.map(e => e.part_number))
    : 0;
  const nextPartNumber = latestCompletedPart + 1;

  SeriesDAO.update(seriesId, {
    produced_count: producedCount,
    next_part_number: nextPartNumber
  });
  return { producedCount, nextPartNumber, latestCompletedPart: latestCompletedPart || null };
}

/**
 * Exports DB state cleanly to:
 *   series/series_registry.json
 *   series/<series-slug>/series_manifest.json
 *   series/<series-slug>/episode_<NN>/episode.json
 */
function exportSeriesFiles(seriesId) {
  const row = SeriesDAO.get(seriesId);
  if (!row) return null;

  if (!fs.existsSync(SERIES_DIR)) {
    fs.mkdirSync(SERIES_DIR, { recursive: true });
  }

  const formatted = formatSeries(row);
  const seriesSubDir = path.join(SERIES_DIR, formatted.slug);
  if (!fs.existsSync(seriesSubDir)) {
    fs.mkdirSync(seriesSubDir, { recursive: true });
  }

  const manifestPayload = {
    schemaVersion: '1.0',
    sourceOfTruth: 'studio/control-center/data/anymyn_studio.db',
    seriesId: formatted.seriesId,
    slug: formatted.slug,
    channelKey: formatted.channelKey,
    canonicalTitle: formatted.canonicalTitle,
    description: formatted.description,
    generalTopic: formatted.generalTopic,
    targetAudience: formatted.targetAudience,
    language: formatted.language,
    languageLocale: formatted.languageLocale,
    targetMarket: formatted.targetMarket,
    currency: formatted.currency,
    localizationProfile: formatted.localizationProfile,
    status: formatted.status,
    producedCount: formatted.producedCount,
    latestCompletedPart: formatted.latestCompletedPart,
    nextPartNumber: formatted.nextPartNumber,
    youtubePlaylistId: formatted.youtubePlaylistId,
    visualIdentityNotes: formatted.visualIdentityNotes,
    narrativeIdentityNotes: formatted.narrativeIdentityNotes,
    educationalRoadmap: formatted.educationalRoadmap,
    createdAt: formatted.createdAt,
    updatedAt: formatted.updatedAt,
    episodes: formatted.episodes
  };

  const manifestPath = path.join(seriesSubDir, 'series_manifest.json');
  const manifestJson = JSON.stringify(manifestPayload, null, 2) + '\n';
  fs.writeFileSync(manifestPath, manifestJson, 'utf8');

  const manifestHash = sha256Text(manifestJson);
  const nowIso = new Date().toISOString();
  db.prepare('UPDATE series SET manifest_hash = ?, manifest_synced_at = ? WHERE id = ?')
    .run(manifestHash, nowIso, seriesId);

  // Export per-episode lightweight manifest inside series/<slug>/episode_<NN>/
  for (const ep of formatted.episodes) {
    const epDir = path.join(seriesSubDir, `episode_${padPart(ep.partNumber)}`);
    if (!fs.existsSync(epDir)) {
      fs.mkdirSync(epDir, { recursive: true });
    }
    const epManifestPath = path.join(epDir, 'episode.json');
    const epPayload = {
      schemaVersion: '1.0',
      seriesId: formatted.seriesId,
      seriesSlug: formatted.slug,
      seriesTitle: formatted.canonicalTitle,
      ...ep
    };
    fs.writeFileSync(epManifestPath, JSON.stringify(epPayload, null, 2) + '\n', 'utf8');
  }

  exportGlobalRegistryIndex();
  return manifestPath;
}

function exportGlobalRegistryIndex() {
  if (!fs.existsSync(SERIES_DIR)) {
    fs.mkdirSync(SERIES_DIR, { recursive: true });
  }
  const allSeries = SeriesDAO.getAll().map(s => {
    const full = formatSeries(s);
    return {
      seriesId: full.seriesId,
      slug: full.slug,
      channelKey: full.channelKey,
      canonicalTitle: full.canonicalTitle,
      description: full.description,
      generalTopic: full.generalTopic,
      targetAudience: full.targetAudience,
      language: full.language,
      languageLocale: full.languageLocale,
      targetMarket: full.targetMarket,
      currency: full.currency,
      localizationProfile: full.localizationProfile,
      status: full.status,
      producedCount: full.producedCount,
      latestCompletedPart: full.latestCompletedPart,
      nextPartNumber: full.nextPartNumber,
      hasInProgress: full.hasInProgress,
      inProgressParts: full.inProgressEpisodes.map(e => ({
        partNumber: e.partNumber,
        episodeTitle: e.episodeTitle,
        status: e.status,
        projectSlug: e.projectSlug
      })),
      youtubePlaylistId: full.youtubePlaylistId,
      manifestPath: full.manifestPath,
      createdAt: full.createdAt,
      updatedAt: full.updatedAt
    };
  });

  const registryPayload = {
    schemaVersion: '1.0',
    sourceOfTruth: 'studio/control-center/data/anymyn_studio.db',
    updatedAt: new Date().toISOString(),
    seriesCount: allSeries.length,
    series: allSeries
  };

  const registryPath = path.join(SERIES_DIR, 'series_registry.json');
  fs.writeFileSync(registryPath, JSON.stringify(registryPayload, null, 2) + '\n', 'utf8');
  return registryPath;
}

/**
 * Reconciles manual edits to series/<slug>/series_manifest.json or bootstraps
 * missing series when SQLite starts empty.
 * Protects critical invariants: never trusts fabricated producedCount, qcPassed,
 * nonexistent paths, or duplicate (series_id, part_number).
 */
function reconcileManualManifests() {
  if (!fs.existsSync(SERIES_DIR)) return { imported: 0, updated: 0 };

  let imported = 0;
  let updated = 0;
  const entries = fs.readdirSync(SERIES_DIR);

  for (const entry of entries) {
    const subDir = path.join(SERIES_DIR, entry);
    if (!fs.statSync(subDir).isDirectory()) continue;
    const manifestPath = path.join(subDir, 'series_manifest.json');
    if (!fs.existsSync(manifestPath)) continue;

    let rawText;
    let parsed;
    try {
      rawText = fs.readFileSync(manifestPath, 'utf8');
      parsed = JSON.parse(rawText);
    } catch (err) {
      console.warn(`[Series Reconcile] Skipping invalid JSON in ${manifestPath}:`, err.message);
      continue;
    }

    const fileHash = sha256Text(rawText);
    const existing = (parsed.seriesId && SeriesDAO.get(parsed.seriesId)) || SeriesDAO.getBySlug(parsed.slug || entry);

    if (!existing) {
      // Bootstrap series from exported manifest into empty DB
      runInTransaction(() => {
        const seriesId = parsed.seriesId || generateId('ser');
        const seriesSlug = parsed.slug || slugify(parsed.canonicalTitle || entry);
        const canonicalTitle = stripPartMarkers(parsed.canonicalTitle || entry);

        SeriesDAO.insert({
          id: seriesId,
          slug: seriesSlug,
          canonical_title: canonicalTitle,
          description: parsed.description || '',
          general_topic: parsed.generalTopic || '',
          target_audience: parsed.targetAudience || '',
          language: parsed.language || 'en',
          status: SERIES_STATUSES.includes(parsed.status) ? parsed.status : 'active',
          produced_count: 0,
          next_part_number: 1,
          youtube_playlist_id: parsed.youtubePlaylistId || null,
          visual_identity_notes: parsed.visualIdentityNotes || '',
          narrative_identity_notes: parsed.narrativeIdentityNotes || '',
          educational_roadmap_json: parsed.educationalRoadmap || [],
          created_at: parsed.createdAt || new Date().toISOString(),
          updated_at: parsed.updatedAt || new Date().toISOString()
        });

        const episodes = Array.isArray(parsed.episodes) ? parsed.episodes : [];
        const seenParts = new Set();
        for (const ep of episodes) {
          const partNum = Number(ep.partNumber);
          if (!partNum || partNum < 1 || seenParts.has(partNum)) continue;
          seenParts.add(partNum);

          const prodCheck = evaluateProjectProductionState(ep.projectSlug);
          let safeStatus = EPISODE_STATUSES.includes(ep.status) ? ep.status : 'planned';
          let qcPassed = ep.qcPassed && prodCheck.hasValidRender ? 1 : (prodCheck.qcPassed ? 1 : 0);

          if (PRODUCED_STATUSES.has(safeStatus) && !(prodCheck.hasValidRender && (qcPassed || prodCheck.qcPassed))) {
            safeStatus = prodCheck.artifacts.voiceoverPath ? 'voiceover_generated' : 'planned';
            qcPassed = 0;
          }

          const ytId = ep.youtube?.videoId || null;
          if (['uploaded', 'scheduled', 'published'].includes(safeStatus) && !ytId) {
            safeStatus = qcPassed ? 'produced' : safeStatus;
          }

          const epId = ep.episodeId || generateId('ep');
          SeriesEpisodesDAO.insert({
            id: epId,
            series_id: seriesId,
            part_number: partNum,
            project_slug: ep.projectSlug || null,
            episode_title: ep.episodeTitle || `Part ${partNum}`,
            central_topic: ep.centralTopic || '',
            unique_angle: ep.uniqueAngle || '',
            hook: ep.hook || '',
            main_takeaway: ep.mainTakeaway || '',
            topics_covered_json: ep.topicsCovered || [],
            episode_summary: ep.episodeSummary || '',
            project_dir: prodCheck.projectDirRel,
            script_path: prodCheck.artifacts.scriptPath || resolveExistingRelPath(ep.artifacts?.scriptPath),
            storyboard_path: prodCheck.artifacts.storyboardPath || resolveExistingRelPath(ep.artifacts?.storyboardPath),
            retention_map_path: prodCheck.artifacts.retentionMapPath || resolveExistingRelPath(ep.artifacts?.retentionMapPath),
            research_records_json: prodCheck.artifacts.researchRecords || [],
            calculations_path: prodCheck.artifacts.calculationsPath || resolveExistingRelPath(ep.artifacts?.calculationsPath),
            voiceover_path: prodCheck.artifacts.voiceoverPath || resolveExistingRelPath(ep.artifacts?.voiceoverPath),
            voice_id: prodCheck.artifacts.voiceId || ep.artifacts?.voiceId || null,
            voice_model: prodCheck.artifacts.voiceModel || ep.artifacts?.voiceModel || null,
            final_video_path: prodCheck.artifacts.finalVideoPath || null,
            youtube_metadata_path: prodCheck.artifacts.youtubeMetadataPath || resolveExistingRelPath(ep.artifacts?.youtubeMetadataPath),
            youtube_video_id: ytId,
            youtube_status: ytId ? (ep.youtube?.publicationStatus || 'uploaded') : 'not_uploaded',
            youtube_playlist_id: parsed.youtubePlaylistId || ep.youtube?.playlistId || null,
            status: safeStatus,
            qc_passed: qcPassed,
            last_error: ep.lastError || null,
            created_at: ep.createdAt || new Date().toISOString(),
            updated_at: ep.updatedAt || new Date().toISOString(),
            completed_at: PRODUCED_STATUSES.has(safeStatus) ? (ep.completedAt || new Date().toISOString()) : null
          });
        }

        recomputeSeriesCounters(seriesId);
        SeriesEventsDAO.add('MANIFEST_IMPORTED', seriesId, null, { slug: seriesSlug });
      });
      exportSeriesFiles(SeriesDAO.getBySlug(parsed.slug || entry)?.id || parsed.seriesId);
      imported++;
    } else if (existing.manifest_hash && existing.manifest_hash !== fileHash) {
      // User manually edited series_manifest.json on disk!
      runInTransaction(() => {
        const safeSeriesStatus = SERIES_STATUSES.includes(parsed.status) ? parsed.status : existing.status;
        const cleanTitle = parsed.canonicalTitle
          ? stripPartMarkers(parsed.canonicalTitle)
          : existing.canonical_title;

        SeriesDAO.update(existing.id, {
          canonical_title: cleanTitle || existing.canonical_title,
          description: parsed.description !== undefined ? String(parsed.description) : existing.description,
          general_topic: parsed.generalTopic !== undefined ? String(parsed.generalTopic) : existing.general_topic,
          target_audience: parsed.targetAudience !== undefined ? String(parsed.targetAudience) : existing.target_audience,
          language: parsed.language !== undefined ? String(parsed.language) : existing.language,
          status: safeSeriesStatus,
          visual_identity_notes: parsed.visualIdentityNotes !== undefined ? String(parsed.visualIdentityNotes) : existing.visual_identity_notes,
          narrative_identity_notes: parsed.narrativeIdentityNotes !== undefined ? String(parsed.narrativeIdentityNotes) : existing.narrative_identity_notes,
          educational_roadmap_json: Array.isArray(parsed.educationalRoadmap)
            ? parsed.educationalRoadmap
            : safeJsonParse(existing.educational_roadmap_json, [])
        });

        // Reconcile descriptive fields on existing episodes (never invent paths or fake produced status)
        const manifestEpisodes = Array.isArray(parsed.episodes) ? parsed.episodes : [];
        for (const mep of manifestEpisodes) {
          const dbEp = (mep.episodeId && SeriesEpisodesDAO.get(mep.episodeId)) ||
            (mep.partNumber ? SeriesEpisodesDAO.getBySeriesAndPart(existing.id, Number(mep.partNumber)) : null);
          if (!dbEp) continue;

          SeriesEpisodesDAO.update(dbEp.id, {
            episode_title: mep.episodeTitle ? String(mep.episodeTitle) : dbEp.episode_title,
            central_topic: mep.centralTopic !== undefined ? String(mep.centralTopic) : dbEp.central_topic,
            unique_angle: mep.uniqueAngle !== undefined ? String(mep.uniqueAngle) : dbEp.unique_angle,
            hook: mep.hook !== undefined ? String(mep.hook) : dbEp.hook,
            main_takeaway: mep.mainTakeaway !== undefined ? String(mep.mainTakeaway) : dbEp.main_takeaway,
            topics_covered_json: Array.isArray(mep.topicsCovered) ? mep.topicsCovered : dbEp.topics_covered_json,
            episode_summary: mep.episodeSummary !== undefined ? String(mep.episodeSummary) : dbEp.episode_summary
          });
        }

        recomputeSeriesCounters(existing.id);
        SeriesEventsDAO.add('MANIFEST_MANUAL_EDIT_RECONCILED', existing.id, null, {
          manifestPath: path.relative(ROOT_DIR, manifestPath)
        });
      });
      exportSeriesFiles(existing.id);
      updated++;
    }
  }

  return { imported, updated };
}

/**
 * Reconciles all series episodes against actual disk files in `videos/<slug>/`
 * and verified YouTube records in `upload_ledger` and `youtube_videos`.
 */
function reconcileEpisodesWithWorkspace() {
  const allSeries = SeriesDAO.getAll();
  let updatedCount = 0;

  for (const ser of allSeries) {
    const episodes = SeriesEpisodesDAO.getBySeries(ser.id);
    let seriesDirty = false;

    for (const ep of episodes) {
      if (!ep.project_slug) continue;

      const prod = evaluateProjectProductionState(ep.project_slug);
      const uploads = UploadLedger.getByProject(ep.project_slug);
      const latestSuccessUpload = uploads.find(u => u.status === 'success' || u.status === 'scheduled');
      const ytVideo = YouTubeVideos.getBySlug(ep.project_slug) ||
        (latestSuccessUpload?.youtube_video_id ? YouTubeVideos.get(latestSuccessUpload.youtube_video_id) : null) ||
        (ep.youtube_video_id ? YouTubeVideos.get(ep.youtube_video_id) : null);

      const patch = {};

      // Only persist paths that actually exist on disk
      const nextDir = prod.projectDirRel;
      if (nextDir !== ep.project_dir) patch.project_dir = nextDir;
      if ((prod.artifacts.scriptPath || null) !== ep.script_path) patch.script_path = prod.artifacts.scriptPath || null;
      if ((prod.artifacts.storyboardPath || null) !== ep.storyboard_path) patch.storyboard_path = prod.artifacts.storyboardPath || null;
      if ((prod.artifacts.retentionMapPath || null) !== ep.retention_map_path) patch.retention_map_path = prod.artifacts.retentionMapPath || null;
      if (JSON.stringify(prod.artifacts.researchRecords || []) !== ep.research_records_json) {
        patch.research_records_json = prod.artifacts.researchRecords || [];
      }
      if ((prod.artifacts.calculationsPath || null) !== ep.calculations_path) patch.calculations_path = prod.artifacts.calculationsPath || null;
      if ((prod.artifacts.voiceoverPath || null) !== ep.voiceover_path) patch.voiceover_path = prod.artifacts.voiceoverPath || null;
      if ((prod.artifacts.voiceId || null) !== ep.voice_id && prod.artifacts.voiceId) patch.voice_id = prod.artifacts.voiceId;
      if ((prod.artifacts.voiceModel || null) !== ep.voice_model && prod.artifacts.voiceModel) patch.voice_model = prod.artifacts.voiceModel;
      if ((prod.artifacts.finalVideoPath || null) !== ep.final_video_path) patch.final_video_path = prod.artifacts.finalVideoPath || null;
      if ((prod.artifacts.youtubeMetadataPath || null) !== ep.youtube_metadata_path) patch.youtube_metadata_path = prod.artifacts.youtubeMetadataPath || null;

      // Sync verified YouTube state
      const realYtId = ytVideo?.video_id || latestSuccessUpload?.youtube_video_id || ep.youtube_video_id || null;
      if (realYtId) {
        patch.youtube_video_id = realYtId;
        if (ytVideo) {
          if (ytVideo.privacy_status === 'public') {
            patch.youtube_status = 'published';
          } else if (ytVideo.publish_at || ytVideo.privacy_status === 'scheduled') {
            patch.youtube_status = 'scheduled';
          } else {
            patch.youtube_status = 'uploaded';
          }
        } else if (latestSuccessUpload) {
          patch.youtube_status = latestSuccessUpload.scheduled_publish_time ? 'scheduled' : 'uploaded';
        }
      }

      // Sync production status without falsifying failed/paused or un-QC'd projects
      const isFailedOrPaused = ep.status === 'failed' || ep.status === 'paused';
      if (!isFailedOrPaused) {
        if (prod.hasValidRender && (prod.qcPassed || ep.qc_passed)) {
          patch.qc_passed = 1;
          if (!ep.completed_at) {
            patch.completed_at = prod.renderMtimeIso || new Date().toISOString();
          }
          if (realYtId && patch.youtube_status === 'published') {
            patch.status = 'published';
          } else if (realYtId && patch.youtube_status === 'scheduled') {
            patch.status = 'scheduled';
          } else if (realYtId) {
            patch.status = 'uploaded';
          } else if (!PRODUCED_STATUSES.has(ep.status)) {
            patch.status = 'produced';
          }
        } else {
          // Not produced: ensure it is NEVER marked produced without valid render + QC
          if (ep.status === 'produced') {
            patch.qc_passed = 0;
            patch.completed_at = null;
            patch.status = prod.hasValidRender
              ? 'quality_inspection'
              : (prod.artifacts.voiceoverPath ? 'voiceover_generated' : 'awaiting_voiceover');
          } else if (prod.hasValidRender && !['quality_inspection'].includes(ep.status)) {
            patch.status = 'quality_inspection';
          } else if (prod.artifacts.voiceoverPath && ['planned', 'researching', 'script_approved', 'awaiting_voiceover'].includes(ep.status)) {
            patch.status = 'voiceover_generated';
          } else if (prod.artifacts.elevenlabsScriptPath && !prod.artifacts.voiceoverPath && ['planned', 'researching'].includes(ep.status)) {
            patch.status = 'awaiting_voiceover';
          }
        }
      }

      if (Object.keys(patch).length > 0) {
        runInTransaction(() => {
          SeriesEpisodesDAO.update(ep.id, patch);
          recomputeSeriesCounters(ser.id);
        });
        seriesDirty = true;
        updatedCount++;
      }
    }

    if (seriesDirty) {
      exportSeriesFiles(ser.id);
    }
  }

  return { updatedEpisodes: updatedCount };
}

/**
 * Full synchronization pass:
 * 1. Reconcile manual edits / fresh bootstrap from series/<slug>/series_manifest.json
 * 2. Reconcile disk artifacts + QC + YouTube states from videos/ & SQLite
 * 3. Export clean JSON registry & manifests
 */
function syncAll() {
  const manifestRes = reconcileManualManifests();
  const diskRes = reconcileEpisodesWithWorkspace();
  const all = SeriesDAO.getAll();
  for (const s of all) {
    if (!fs.existsSync(path.join(SERIES_DIR, s.slug, 'series_manifest.json'))) {
      exportSeriesFiles(s.id);
    }
  }
  if (!fs.existsSync(path.join(SERIES_DIR, 'series_registry.json'))) {
    exportGlobalRegistryIndex();
  }
  return { ...manifestRes, ...diskRes };
}

function createSeries({
  canonicalTitle,
  slug,
  channelKey = null,
  description = '',
  generalTopic = '',
  targetAudience = null,
  language = 'en',
  languageLocale = 'en-US',
  targetMarket = 'United States',
  currency = 'USD',
  localizationProfile = 'usa',
  visualIdentityNotes = 'Unified 3-luminance studio (Dark #080808 / Light #EBEBEB / Channel Accent), tactile toy-first physical metaphors, zero clutter',
  narrativeIdentityNotes = 'Explain-Like-I-m-10 (ELI10) storytelling: toy-first analogies, zero textbook attribution, 3-number diet, kitchen-table spoken English, scripts/audit_script.py PASS',
  educationalRoadmap = [],
  youtubePlaylistId = null
}) {
  const cleanTitle = stripPartMarkers(canonicalTitle);
  if (!cleanTitle) {
    throw new Error('Canonical series title is required and cannot consist solely of part numbers.');
  }

  const finalSlug = slug ? slugify(slug) : slugify(cleanTitle);
  if (!finalSlug) {
    throw new Error('Valid series slug could not be derived.');
  }

  const resolvedChannel = channelKey ? ChannelsDAO.get(channelKey) : ChannelsDAO.getDefault();
  const effectiveChannelKey = resolvedChannel?.id || channelKey || 'anymyn-finance';
  const effectiveTargetAudience = targetAudience !== null && targetAudience !== undefined && String(targetAudience).trim() !== ''
    ? String(targetAudience)
    : (resolvedChannel?.target_audience || 'Curious general learners with zero assumed background');

  return runInTransaction(() => {
    const existing = SeriesDAO.getBySlug(finalSlug);
    if (existing) {
      return { created: false, series: formatSeries(existing) };
    }

    const id = generateId('ser');
    const row = SeriesDAO.insert({
      id,
      slug: finalSlug,
      channel_key: effectiveChannelKey,
      canonical_title: cleanTitle,
      description,
      general_topic: generalTopic,
      target_audience: effectiveTargetAudience,
      language,
      language_locale: languageLocale,
      target_market: targetMarket,
      currency,
      localization_profile: localizationProfile || resolvedChannel?.localization_profile || 'usa',
      status: 'active',
      produced_count: 0,
      next_part_number: 1,
      youtube_playlist_id: youtubePlaylistId || null,
      visual_identity_notes: visualIdentityNotes,
      narrative_identity_notes: narrativeIdentityNotes,
      educational_roadmap_json: educationalRoadmap
    });

    SeriesEventsDAO.add('SERIES_CREATED', id, null, { canonicalTitle: cleanTitle, slug: finalSlug, channelKey: effectiveChannelKey });
    ActivityLog.add('SERIES_CREATED', null, 'Series Created', `Registered series "${cleanTitle}" (${finalSlug}) [${effectiveChannelKey}]`);
    exportSeriesFiles(id);

    return { created: true, series: formatSeries(SeriesDAO.get(id)) };
  });
}

function updateSeries(seriesIdOrSlug, patch = {}) {
  const existing = SeriesDAO.getByIdOrSlug(seriesIdOrSlug);
  if (!existing) throw new Error(`Series "${seriesIdOrSlug}" not found.`);

  return runInTransaction(() => {
    const updates = {};
    if (patch.canonicalTitle !== undefined) {
      const cleanTitle = stripPartMarkers(patch.canonicalTitle);
      if (!cleanTitle) throw new Error('Canonical title cannot be empty.');
      updates.canonical_title = cleanTitle;
    }
    if (patch.description !== undefined) updates.description = String(patch.description);
    if (patch.generalTopic !== undefined) updates.general_topic = String(patch.generalTopic);
    if (patch.targetAudience !== undefined) updates.target_audience = String(patch.targetAudience);
    if (patch.language !== undefined) updates.language = String(patch.language);
    if (patch.visualIdentityNotes !== undefined) updates.visual_identity_notes = String(patch.visualIdentityNotes);
    if (patch.narrativeIdentityNotes !== undefined) updates.narrative_identity_notes = String(patch.narrativeIdentityNotes);
    if (patch.educationalRoadmap !== undefined) updates.educational_roadmap_json = patch.educationalRoadmap;
    if (patch.channelKey !== undefined) updates.channel_key = String(patch.channelKey);
    if (patch.status !== undefined) updates.status = normalizeSeriesStatus(patch.status);

    SeriesDAO.update(existing.id, updates);
    SeriesEventsDAO.add('SERIES_UPDATED', existing.id, null, updates);
    exportSeriesFiles(existing.id);

    return formatSeries(SeriesDAO.get(existing.id));
  });
}

function setSeriesStatus(seriesIdOrSlug, status) {
  const normalized = normalizeSeriesStatus(status);
  const existing = SeriesDAO.getByIdOrSlug(seriesIdOrSlug);
  if (!existing) throw new Error(`Series "${seriesIdOrSlug}" not found.`);

  return runInTransaction(() => {
    SeriesDAO.update(existing.id, { status: normalized });
    SeriesEventsDAO.add(`SERIES_${normalized.toUpperCase()}`, existing.id, null, {
      previousStatus: existing.status,
      newStatus: normalized
    });
    ActivityLog.add('SERIES_STATUS_CHANGED', null, `Series ${STATUS_LABELS[normalized] || normalized}`, `"${existing.canonical_title}" marked ${normalized}`);
    exportSeriesFiles(existing.id);
    return formatSeries(SeriesDAO.get(existing.id));
  });
}

/**
 * Links an existing verified YouTube playlist to a local series, or unlinks if null.
 * Never assumes a local series matches a playlist by name without explicit verification.
 */
function linkYouTubePlaylist(seriesIdOrSlug, playlistId) {
  const existing = SeriesDAO.getByIdOrSlug(seriesIdOrSlug);
  if (!existing) throw new Error(`Series "${seriesIdOrSlug}" not found.`);

  if (playlistId) {
    const pl = YouTubePlaylists.get(playlistId);
    if (!pl) {
      throw new Error(`YouTube playlist "${playlistId}" was not found in verified channel playlists. Sync playlists first before linking.`);
    }
  }

  return runInTransaction(() => {
    SeriesDAO.update(existing.id, { youtube_playlist_id: playlistId || null });
    SeriesEventsDAO.add('SERIES_PLAYLIST_LINKED', existing.id, null, { youtubePlaylistId: playlistId || null });
    exportSeriesFiles(existing.id);
    return formatSeries(SeriesDAO.get(existing.id));
  });
}

function scaffoldProjectDirectories(projectSlug) {
  const projectDir = path.join(VIDEOS_DIR, projectSlug);
  const subdirs = ['research', 'storyboard', 'script', 'voiceover', 'audio', 'src', 'qc', 'renders'];
  for (const sub of subdirs) {
    const dir = path.join(projectDir, sub);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
  return projectDir;
}

/**
 * Starts / registers a provisional episode inside a transaction with strict
 * duplicate prevention and conflict reporting.
 */
function startEpisode({
  seriesIdOrSlug,
  canonicalTitle,
  channelKey = null,
  seriesDescription = '',
  generalTopic = '',
  targetAudience,
  language = 'en',
  partNumber = null,
  episodeTitle,
  centralTopic = '',
  uniqueAngle = '',
  hook = '',
  mainTakeaway = '',
  topicsCovered = [],
  episodeSummary = '',
  projectSlug = null,
  initialStatus = 'planned',
  scaffoldDirs = true,
  linkExistingProject = false,
  allowWhileInProgress = false,
  allowArchived = false,
  videoFormat = 'short'
}) {
  return runInTransaction(() => {
    // 1. Resolve or create series
    let seriesRow = seriesIdOrSlug ? SeriesDAO.getByIdOrSlug(seriesIdOrSlug) : null;
    if (!seriesRow && canonicalTitle) {
      const clean = stripPartMarkers(canonicalTitle);
      const slug = slugify(clean);
      seriesRow = SeriesDAO.getBySlug(slug);
      if (!seriesRow) {
        const created = createSeries({
          canonicalTitle: clean,
          slug,
          channelKey,
          description: seriesDescription,
          generalTopic,
          targetAudience,
          language
        });
        seriesRow = SeriesDAO.get(created.series.seriesId);
      }
    }

    if (!seriesRow) {
      throw new Error('Target series not found and no canonicalTitle provided to create one.');
    }

    // 2. Archived series guard
    if (seriesRow.status === 'archived' && !allowArchived) {
      return {
        success: false,
        conflict: true,
        reason: 'series_archived',
        message: `Series "${seriesRow.canonical_title}" is archived. Resume the series before adding new episodes.`,
        series: formatSeries(seriesRow)
      };
    }

    const existingEpisodes = SeriesEpisodesDAO.getBySeries(seriesRow.id);
    const highestExistingPart = existingEpisodes.length > 0
      ? Math.max(...existingEpisodes.map(e => e.part_number))
      : 0;

    const targetPartNumber = partNumber !== null && partNumber !== undefined
      ? Number(partNumber)
      : seriesRow.next_part_number;

    if (!Number.isInteger(targetPartNumber) || targetPartNumber < 1) {
      throw new Error(`Invalid part number: ${partNumber}`);
    }

    // 3. Enforce uniqueness on (series_id, part_number) BEFORE attempting insert
    const existingForPart = SeriesEpisodesDAO.getBySeriesAndPart(seriesRow.id, targetPartNumber);
    if (existingForPart) {
      const formattedExisting = formatEpisode(existingForPart);
      return {
        success: false,
        conflict: true,
        reason: 'duplicate_part',
        requestedPartNumber: targetPartNumber,
        nextUnusedPartNumber: highestExistingPart + 1,
        existingEpisode: formattedExisting,
        series: formatSeries(seriesRow, existingEpisodes),
        message: `Part ${targetPartNumber} of "${seriesRow.canonical_title}" already exists (status: ${formattedExisting.statusLabel}, project: ${formattedExisting.projectSlug || 'unlinked'}). Resume it or choose Part ${highestExistingPart + 1}.`
      };
    }

    // 4. Prevent silent duplicate concurrent production if another episode is already in progress
    const inProgress = existingEpisodes.filter(e => IN_PROGRESS_STATUSES.has(e.status));
    if (inProgress.length > 0 && !allowWhileInProgress) {
      const activeEp = formatEpisode(inProgress[0]);
      return {
        success: false,
        conflict: true,
        reason: 'episode_in_progress',
        requestedPartNumber: targetPartNumber,
        nextUnusedPartNumber: highestExistingPart + 1,
        inProgressEpisode: activeEp,
        series: formatSeries(seriesRow, existingEpisodes),
        message: `Part ${activeEp.partNumber} ("${activeEp.episodeTitle}") is currently in production (${activeEp.statusLabel}). Resume Part ${activeEp.partNumber} or explicitly confirm creating Part ${targetPartNumber}.`
      };
    }

    // 5. Resolve safe project slug
    const baseSlug = projectSlug ? slugify(projectSlug) : `${seriesRow.slug}-part-${targetPartNumber}`;
    if (!baseSlug || !/^[a-zA-Z0-9_-]+$/.test(baseSlug)) {
      throw new Error(`Invalid project slug "${projectSlug}"`);
    }

    const slugConflictEp = SeriesEpisodesDAO.getByProjectSlug(baseSlug);
    if (slugConflictEp) {
      return {
        success: false,
        conflict: true,
        reason: 'project_slug_in_use',
        existingEpisode: formatEpisode(slugConflictEp),
        message: `Project slug "${baseSlug}" is already linked to another series episode.`
      };
    }

    const targetDir = path.join(VIDEOS_DIR, baseSlug);
    if (fs.existsSync(targetDir) && !linkExistingProject) {
      const dirContents = fs.readdirSync(targetDir).filter(f => !f.startsWith('.'));
      if (dirContents.length > 0) {
        return {
          success: false,
          conflict: true,
          reason: 'existing_unlinked_project_dir',
          projectSlug: baseSlug,
          message: `Directory videos/${baseSlug} already exists on disk. Pass linkExistingProject=true to link it explicitly or choose a distinct project slug.`
        };
      }
    }

    // 6. Create directory scaffolding if requested & inspect any existing artifacts
    if (scaffoldDirs) {
      scaffoldProjectDirectories(baseSlug);
    }

    const prodState = evaluateProjectProductionState(baseSlug);
    const resolvedTitle = (episodeTitle && episodeTitle.trim())
      ? episodeTitle.trim()
      : `${seriesRow.canonical_title} — Part ${targetPartNumber}`;
    const normalizedFormat = String(videoFormat || 'short').toLowerCase() === 'longform'
      ? 'longform'
      : 'short';
    const manifestPath = path.join(targetDir, 'production_manifest.json');
    if (scaffoldDirs && !fs.existsSync(manifestPath)) {
      fs.writeFileSync(
        manifestPath,
        JSON.stringify(
          {
            slug: baseSlug,
            title: resolvedTitle,
            format: normalizedFormat,
            aspectRatio: normalizedFormat === 'longform' ? '16:9' : '9:16',
            fps: 60,
            width: normalizedFormat === 'longform' ? 1920 : 1080,
            height: normalizedFormat === 'longform' ? 1080 : 1920
          },
          null,
          2
        ),
        'utf8'
      );
    }

    let safeStatus = normalizeEpisodeStatus(initialStatus);
    if (PRODUCED_STATUSES.has(safeStatus) && !(prodState.hasValidRender && prodState.qcPassed)) {
      throw new Error('Cannot create a new episode directly as produced/published without a verified render and passing QC report.');
    }

    const episodeId = generateId('ep');
    const inserted = SeriesEpisodesDAO.insert({
      id: episodeId,
      series_id: seriesRow.id,
      part_number: targetPartNumber,
      project_slug: baseSlug,
      episode_title: resolvedTitle,
      central_topic: centralTopic,
      unique_angle: uniqueAngle,
      hook,
      main_takeaway: mainTakeaway,
      topics_covered_json: topicsCovered,
      episode_summary: episodeSummary,
      project_dir: prodState.projectDirRel,
      script_path: prodState.artifacts.scriptPath || null,
      storyboard_path: prodState.artifacts.storyboardPath || null,
      retention_map_path: prodState.artifacts.retentionMapPath || null,
      research_records_json: prodState.artifacts.researchRecords || [],
      calculations_path: prodState.artifacts.calculationsPath || null,
      voiceover_path: prodState.artifacts.voiceoverPath || null,
      voice_id: prodState.artifacts.voiceId || null,
      voice_model: prodState.artifacts.voiceModel || null,
      final_video_path: prodState.artifacts.finalVideoPath || null,
      youtube_metadata_path: prodState.artifacts.youtubeMetadataPath || null,
      youtube_playlist_id: seriesRow.youtube_playlist_id || null,
      status: safeStatus,
      qc_passed: 0
    });

    // Link project_meta in SQLite
    ProjectMeta.save(baseSlug, {
      channel_key: seriesRow.channel_key || channelKey || 'anymyn-finance',
      title: resolvedTitle,
      series_id: seriesRow.id,
      episode_id: episodeId,
      part_number: targetPartNumber,
      default_language: seriesRow.language || 'en',
      language_locale: seriesRow.language_locale || 'en-US',
      target_market: seriesRow.target_market || 'United States',
      currency: seriesRow.currency || 'USD',
      localization_profile: seriesRow.localization_profile || 'usa'
    });

    // Note: recomputeSeriesCounters preserves next_part_number until QC passes!
    recomputeSeriesCounters(seriesRow.id);
    SeriesEventsDAO.add('EPISODE_STARTED', seriesRow.id, episodeId, {
      partNumber: targetPartNumber,
      projectSlug: baseSlug,
      status: safeStatus
    });
    ActivityLog.add(
      'SERIES_EPISODE_CREATED',
      baseSlug,
      `Series Part ${targetPartNumber} Registered`,
      `Registered "${resolvedTitle}" under "${seriesRow.canonical_title}" (${safeStatus})`
    );
    exportSeriesFiles(seriesRow.id);

    return {
      success: true,
      conflict: false,
      episode: formatEpisode(SeriesEpisodesDAO.get(episodeId)),
      series: formatSeries(SeriesDAO.get(seriesRow.id))
    };
  });
}

function getEpisodeByIdentifier(identifier) {
  if (!identifier) return null;
  return SeriesEpisodesDAO.get(identifier) || SeriesEpisodesDAO.getByProjectSlug(identifier);
}

/**
 * Updates an episode's metadata, artifact paths, and status with strict guards:
 * - Only stores real existing file paths (no fabricated paths)
 * - Never marks 'produced' without verified render MP4 + passing QC
 * - Never marks 'uploaded'|'scheduled'|'published' without real youtube_video_id
 * - Failures preserve incomplete record and never advance produced_count / next_part_number
 */
function updateEpisode(episodeIdOrSlug, patch = {}) {
  const existing = getEpisodeByIdentifier(episodeIdOrSlug);
  if (!existing) {
    throw new Error(`Series episode "${episodeIdOrSlug}" not found.`);
  }

  return runInTransaction(() => {
    const prodState = existing.project_slug
      ? evaluateProjectProductionState(existing.project_slug)
      : { artifacts: {}, hasValidRender: false, qcPassed: false, projectDirRel: null };

    const dbPatch = {};
    if (patch.episodeTitle !== undefined) dbPatch.episode_title = String(patch.episodeTitle).trim();
    if (patch.centralTopic !== undefined) dbPatch.central_topic = String(patch.centralTopic);
    if (patch.uniqueAngle !== undefined) dbPatch.unique_angle = String(patch.uniqueAngle);
    if (patch.hook !== undefined) dbPatch.hook = String(patch.hook);
    if (patch.mainTakeaway !== undefined) dbPatch.main_takeaway = String(patch.mainTakeaway);
    if (patch.topicsCovered !== undefined) dbPatch.topics_covered_json = patch.topicsCovered;
    if (patch.episodeSummary !== undefined) dbPatch.episode_summary = String(patch.episodeSummary);
    if (patch.voiceId !== undefined) dbPatch.voice_id = patch.voiceId || null;
    if (patch.voiceModel !== undefined) dbPatch.voice_model = patch.voiceModel || null;
    if (patch.lastError !== undefined) dbPatch.last_error = patch.lastError || null;

    // Refresh real artifact paths from disk
    dbPatch.project_dir = prodState.projectDirRel || existing.project_dir;
    dbPatch.script_path = prodState.artifacts.scriptPath || (patch.scriptPath ? resolveExistingRelPath(patch.scriptPath) : null);
    dbPatch.storyboard_path = prodState.artifacts.storyboardPath || (patch.storyboardPath ? resolveExistingRelPath(patch.storyboardPath) : null);
    dbPatch.retention_map_path = prodState.artifacts.retentionMapPath || (patch.retentionMapPath ? resolveExistingRelPath(patch.retentionMapPath) : null);
    dbPatch.research_records_json = prodState.artifacts.researchRecords || [];
    dbPatch.calculations_path = prodState.artifacts.calculationsPath || (patch.calculationsPath ? resolveExistingRelPath(patch.calculationsPath) : null);
    dbPatch.voiceover_path = prodState.artifacts.voiceoverPath || (patch.voiceoverPath ? resolveExistingRelPath(patch.voiceoverPath) : null);
    if (prodState.artifacts.voiceId) dbPatch.voice_id = prodState.artifacts.voiceId;
    if (prodState.artifacts.voiceModel) dbPatch.voice_model = prodState.artifacts.voiceModel;
    dbPatch.final_video_path = prodState.artifacts.finalVideoPath || (patch.finalVideoPath ? resolveExistingRelPath(patch.finalVideoPath) : null);
    dbPatch.youtube_metadata_path = prodState.artifacts.youtubeMetadataPath || (patch.youtubeMetadataPath ? resolveExistingRelPath(patch.youtubeMetadataPath) : null);

    // Real YouTube ID validation
    const nextYtId = patch.youtubeVideoId !== undefined
      ? (patch.youtubeVideoId ? String(patch.youtubeVideoId).trim() : null)
      : existing.youtube_video_id;
    if (patch.youtubeVideoId !== undefined) {
      dbPatch.youtube_video_id = nextYtId;
    }
    if (patch.youtubeStatus !== undefined) {
      if (['uploaded', 'scheduled', 'published'].includes(patch.youtubeStatus) && !nextYtId) {
        throw new Error(`Cannot set youtubeStatus to "${patch.youtubeStatus}" without a verified youtubeVideoId.`);
      }
      dbPatch.youtube_status = patch.youtubeStatus;
    }
    if (patch.youtubePlaylistId !== undefined) {
      dbPatch.youtube_playlist_id = patch.youtubePlaylistId || null;
    }

    // QC Verification
    const explicitQcPass = patch.qcPassed === true;
    const effectiveQcPassed = explicitQcPass
      ? (prodState.hasValidRender && (prodState.qcPassed || !!prodState.artifacts.qcReportPath))
      : (prodState.hasValidRender && prodState.qcPassed);

    if (patch.status !== undefined) {
      const targetStatus = normalizeEpisodeStatus(patch.status);

      if (PRODUCED_STATUSES.has(targetStatus)) {
        if (!prodState.hasValidRender) {
          throw new Error(`Cannot mark episode "${existing.episode_title}" as "${targetStatus}": no valid rendered MP4 file found on disk.`);
        }
        if (!effectiveQcPassed && !existing.qc_passed) {
          throw new Error(`Cannot mark episode "${existing.episode_title}" as "${targetStatus}": quality inspection has not passed (qc_report.md missing or failed).`);
        }
        if (['uploaded', 'scheduled', 'published'].includes(targetStatus) && !nextYtId) {
          throw new Error(`Cannot mark episode "${existing.episode_title}" as "${targetStatus}" without a verified YouTube video ID.`);
        }
        dbPatch.qc_passed = 1;
        dbPatch.last_error = null;
        dbPatch.completed_at = existing.completed_at || new Date().toISOString();
        if (targetStatus !== 'produced' && !dbPatch.youtube_status) {
          dbPatch.youtube_status = targetStatus;
        }
      } else if (targetStatus === 'failed') {
        dbPatch.qc_passed = 0;
        dbPatch.completed_at = null;
        if (!dbPatch.last_error && !existing.last_error) {
          dbPatch.last_error = 'Production step failed or was interrupted.';
        }
      } else {
        // Incomplete or paused status
        if (existing.status === 'failed' && targetStatus !== 'paused') {
          dbPatch.last_error = null;
        }
        if (!PRODUCED_STATUSES.has(targetStatus)) {
          dbPatch.qc_passed = 0;
          dbPatch.completed_at = null;
        }
      }

      dbPatch.status = targetStatus;
    }

    SeriesEpisodesDAO.update(existing.id, dbPatch);
    const counters = recomputeSeriesCounters(existing.series_id);

    SeriesEventsDAO.add('EPISODE_UPDATED', existing.series_id, existing.id, {
      previousStatus: existing.status,
      newStatus: dbPatch.status || existing.status,
      producedCount: counters.producedCount,
      nextPartNumber: counters.nextPartNumber,
      lastError: dbPatch.last_error || null
    });

    if (dbPatch.status === 'failed') {
      ActivityLog.add(
        'SERIES_EPISODE_FAILED',
        existing.project_slug,
        `Part ${existing.part_number} Marked Incomplete`,
        dbPatch.last_error || 'Production failed; record preserved without advancing series progress.'
      );
    } else if (dbPatch.status === 'produced' && existing.status !== 'produced') {
      ActivityLog.add(
        'SERIES_EPISODE_PRODUCED',
        existing.project_slug,
        `Part ${existing.part_number} Produced & QC Verified`,
        `Series produced count: ${counters.producedCount}, next available part: ${counters.nextPartNumber}`
      );
    }

    exportSeriesFiles(existing.series_id);

    return {
      episode: formatEpisode(SeriesEpisodesDAO.get(existing.id)),
      series: formatSeries(SeriesDAO.get(existing.series_id))
    };
  });
}

function resumeEpisode(episodeIdOrSlug, targetStatus = null) {
  const existing = getEpisodeByIdentifier(episodeIdOrSlug);
  if (!existing) throw new Error(`Episode "${episodeIdOrSlug}" not found.`);
  if (PRODUCED_STATUSES.has(existing.status)) {
    return {
      alreadyProduced: true,
      episode: formatEpisode(existing),
      series: formatSeries(SeriesDAO.get(existing.series_id))
    };
  }

  const prod = existing.project_slug ? evaluateProjectProductionState(existing.project_slug) : { artifacts: {} };
  let inferredStatus = targetStatus ? normalizeEpisodeStatus(targetStatus) : null;
  if (!inferredStatus) {
    if (prod.artifacts.voiceoverPath) inferredStatus = 'voiceover_generated';
    else if (prod.artifacts.elevenlabsScriptPath) inferredStatus = 'awaiting_voiceover';
    else if (prod.artifacts.scriptPath) inferredStatus = 'script_approved';
    else inferredStatus = 'planned';
  }

  return updateEpisode(existing.id, { status: inferredStatus, lastError: null });
}

function failEpisode(episodeIdOrSlug, errorMessage) {
  return updateEpisode(episodeIdOrSlug, {
    status: 'failed',
    lastError: errorMessage || 'Production interrupted or failed.'
  });
}

function buildFormatAskQuestionPayload(preferredFormat = 'short') {
  const isLong = String(preferredFormat || 'short').toLowerCase() === 'longform';
  return {
    question: 'Which video format would you like to create?',
    is_multi_select: false,
    options: [
      `${isLong ? '' : '(Recommended) '}Short-Form (9:16 Vertical · ~60s YouTube Shorts)`,
      `${isLong ? '(Recommended) ' : ''}Long-Form (16:9 Widescreen · Full ANYMYN Motion & Storyboard)`
    ]
  };
}

/**
 * Discovers all active channels and builds a clickable ask_question payload
 * so multi-channel creators choose the target channel before picking a series/topic.
 */
function buildChannelAskQuestionPayload(channels = [], seriesList = []) {
  if (!channels || channels.length === 0) {
    return {
      question: 'No channels are registered yet. How would you like to proceed?',
      is_multi_select: false,
      options: [
        '(Recommended) Create your first channel',
        'Proceed with default ANYMYN Finance channel'
      ]
    };
  }

  const ordered = [...channels].sort((a, b) => {
    if (Boolean(b.is_default) !== Boolean(a.is_default)) {
      return Number(Boolean(b.is_default)) - Number(Boolean(a.is_default));
    }
    return String(a.created_at || '').localeCompare(String(b.created_at || ''));
  });

  const options = ordered.map((c, idx) => {
    const prefix = idx === 0 ? '(Recommended) ' : '';
    const chSeries = (seriesList || []).filter(s => (s.channelKey || 'anymyn-finance') === c.id);
    const inProgressCount = chSeries.filter(s => s.inProgressEpisodes && s.inProgressEpisodes.length > 0).length;
    const voiceTag = c.tts_voice_id ? `voice: ${c.tts_voice_id}` : 'voice: default';
    const seriesTag = chSeries.length > 0
      ? `${chSeries.length} series${inProgressCount > 0 ? ` · ${inProgressCount} in progress` : ''}`
      : 'no series yet';
    return `${prefix}${c.name} [${c.niche || 'general'}] (${c.id} · ${voiceTag} · ${seriesTag})`;
  });

  options.push('Create a brand-new niche channel');

  return {
    question: 'Which channel would you like to create this video for?',
    is_multi_select: false,
    options
  };
}

function formatChannelDiscoveryDisplay(channels = [], seriesList = []) {
  if (!channels || channels.length === 0) {
    return 'No channels found in registry.';
  }
  const lines = ['Which channel would you like to create this video for?', ''];
  channels.forEach((c, idx) => {
    const chSeries = (seriesList || []).filter(s => (s.channelKey || 'anymyn-finance') === c.id);
    lines.push(`${idx + 1}. ${c.name} (${c.id}) [${c.niche || 'general'}]${c.is_default ? ' · DEFAULT' : ''}`);
    lines.push(`   Voice: ${c.tts_voice_id || 'default'} | Series: ${chSeries.length} | YouTube: ${c.youtube_channel_id || 'unlinked'}`);
    lines.push('');
  });
  return lines.join('\n');
}

function discoverChannelsForNextVideo({ includeArchived = false } = {}) {
  syncAll();
  const channels = ChannelsDAO.getAll({ status: 'active' });
  const seriesRows = SeriesDAO.getAll();
  const seriesList = seriesRows
    .map(r => formatSeries(r))
    .filter(s => includeArchived || s.status !== 'archived');

  const enrichedChannels = channels.map(c => {
    const chSeries = seriesList.filter(s => (s.channelKey || 'anymyn-finance') === c.id);
    const inProgressCount = chSeries.filter(s => s.inProgressEpisodes && s.inProgressEpisodes.length > 0).length;
    return {
      ...c,
      seriesCount: chSeries.length,
      inProgressCount
    };
  });

  return {
    totalChannels: enrichedChannels.length,
    channels: enrichedChannels,
    promptDisplay: formatChannelDiscoveryDisplay(enrichedChannels, seriesList),
    askQuestion: buildChannelAskQuestionPayload(enrichedChannels, seriesList),
    formatAskQuestion: buildFormatAskQuestionPayload()
  };
}

/**
 * Discovers all registered series for fresh-chat continuation.
 * Reconciles workspace first so state is guaranteed current.
 */
function buildAskQuestionPayload(seriesList, channelObj = null) {
  if (!seriesList || seriesList.length === 0) {
    return {
      question: channelObj
        ? `No saved series exist yet in ${channelObj.name}. How would you like to proceed?`
        : 'No saved series exist yet. How would you like to proceed?',
      is_multi_select: false,
      options: [
        '(Recommended) Start a new multi-part series (Part 1)',
        'Create a one-off standalone video'
      ]
    };
  }

  const options = seriesList.map((s, idx) => {
    const prefix = idx === 0 ? '(Recommended) ' : '';
    const lastCompleted = s.latestCompletedPart
      ? `Last completed: Part ${s.latestCompletedPart}`
      : 'Last completed: None yet';

    if (s.inProgressEpisodes && s.inProgressEpisodes.length > 0) {
      const active = s.inProgressEpisodes[0];
      return `${prefix}${s.canonicalTitle} — Resume Part ${active.partNumber} (${active.statusLabel}, ${lastCompleted})`;
    }
    if (s.failedEpisodes && s.failedEpisodes.length > 0) {
      const failed = s.failedEpisodes[0];
      return `${prefix}${s.canonicalTitle} — Retry Part ${failed.partNumber} (Failed, ${lastCompleted})`;
    }
    return `${prefix}${s.canonicalTitle} — Continue with Part ${s.nextPartNumber} (${lastCompleted})`;
  });

  options.push('Start a new multi-part series');
  options.push('Create a one-off standalone video');

  return {
    question: channelObj
      ? `Which series in ${channelObj.name} would you like to continue?`
      : 'Which series would you like to continue?',
    is_multi_select: false,
    options
  };
}

function discoverSeriesForFreshChat({ includeArchived = false, channelKey = null } = {}) {
  syncAll();
  const channelObj = channelKey ? ChannelsDAO.get(channelKey) : null;
  const rows = SeriesDAO.getAll({ channelKey });
  const seriesList = rows
    .map(r => formatSeries(r))
    .filter(s => includeArchived || s.status !== 'archived');

  return {
    channelKey: channelKey || null,
    channel: channelObj,
    totalSeries: seriesList.length,
    series: seriesList,
    promptDisplay: formatFreshChatPromptDisplay(seriesList),
    askQuestion: buildAskQuestionPayload(seriesList, channelObj),
    formatAskQuestion: buildFormatAskQuestionPayload()
  };
}

function formatFreshChatPromptDisplay(seriesList) {
  if (!seriesList || seriesList.length === 0) {
    return 'No multi-part series have been registered yet in the ANYMYN Series Library. Tell me the topic and series name to start a new series at Part 1.';
  }

  const lines = ['Which series would you like to continue?', ''];
  seriesList.forEach((s, idx) => {
    lines.push(`${idx + 1}. ${s.canonicalTitle} [${s.status.toUpperCase()}]`);
    if (s.latestCompletedPart) {
      lines.push(`   Last completed: Part ${s.latestCompletedPart}${s.latestCompletedEpisode ? ` (${s.latestCompletedEpisode.episodeTitle})` : ''}`);
    } else {
      lines.push('   Last completed: None yet');
    }
    if (s.inProgressEpisodes.length > 0) {
      const active = s.inProgressEpisodes[0];
      lines.push(`   In production: Part ${active.partNumber} (${active.statusLabel} · ${active.projectSlug || 'unlinked'})`);
    }
    if (s.failedEpisodes.length > 0) {
      const f = s.failedEpisodes[0];
      lines.push(`   Incomplete/Failed: Part ${f.partNumber} (${f.lastError || 'Failed'})`);
    }
    lines.push(`   Next episode: Part ${s.nextPartNumber}`);
    lines.push('');
  });
  lines.push('Select a series and I will load its history and continue it.');
  return lines.join('\n');
}

/**
 * Loads complete continuity context for a selected series:
 * - Full manifest
 * - Previous episodes' real script text, retention strategies, calculations, and topics covered
 * - Next available part number & any active conflict/in-progress warning
 */
function getSeriesContinuityContext(seriesIdOrSlug) {
  syncAll();
  const row = SeriesDAO.getByIdOrSlug(seriesIdOrSlug);
  if (!row) {
    throw new Error(`Series "${seriesIdOrSlug}" not found in persistent registry.`);
  }

  const series = formatSeries(row);
  const topicsAlreadyCovered = [];
  const hooksAlreadyUsed = [];
  const episodeDetails = [];

  for (const ep of series.episodes) {
    let scriptText = null;
    let retentionSummary = null;
    let calculationsData = null;

    if (ep.artifacts.scriptPath) {
      const absScript = path.join(ROOT_DIR, ep.artifacts.scriptPath);
      if (fs.existsSync(absScript)) {
        scriptText = fs.readFileSync(absScript, 'utf8');
      }
    }
    if (ep.artifacts.retentionMapPath) {
      const absRet = path.join(ROOT_DIR, ep.artifacts.retentionMapPath);
      if (fs.existsSync(absRet)) {
        retentionSummary = fs.readFileSync(absRet, 'utf8');
      }
    }
    if (ep.artifacts.calculationsPath) {
      const absCalc = path.join(ROOT_DIR, ep.artifacts.calculationsPath);
      if (fs.existsSync(absCalc)) {
        calculationsData = safeJsonParse(fs.readFileSync(absCalc, 'utf8'), null);
      }
    }

    if (ep.centralTopic) topicsAlreadyCovered.push(ep.centralTopic);
    for (const t of ep.topicsCovered || []) {
      if (!topicsAlreadyCovered.includes(t)) topicsAlreadyCovered.push(t);
    }
    if (ep.hook) hooksAlreadyUsed.push(`Part ${ep.partNumber}: ${ep.hook}`);

    episodeDetails.push({
      ...ep,
      scriptText,
      retentionSummary,
      calculationsData
    });
  }

  return {
    series,
    episodeDetails,
    latestCompletedEpisode: series.latestCompletedEpisode,
    inProgressEpisodes: series.inProgressEpisodes,
    failedEpisodes: series.failedEpisodes,
    nextAvailablePartNumber: series.nextPartNumber,
    topicsAlreadyCovered,
    hooksAlreadyUsed
  };
}

function listAllSeries({ status = 'all', channelKey = null, sync = true } = {}) {
  if (sync) syncAll();
  return SeriesDAO.getAll({ status, channelKey }).map(r => formatSeries(r));
}

function getSeriesDetails(seriesIdOrSlug, { sync = true } = {}) {
  if (sync) syncAll();
  const row = SeriesDAO.getByIdOrSlug(seriesIdOrSlug);
  if (!row) return null;
  return formatSeries(row);
}

function getEpisodeByProjectSlug(projectSlug) {
  if (!projectSlug) return null;
  const epRow = SeriesEpisodesDAO.getByProjectSlug(projectSlug);
  if (!epRow) return null;
  const serRow = SeriesDAO.get(epRow.series_id);
  return {
    episode: formatEpisode(epRow),
    series: serRow ? formatSeries(serRow) : null
  };
}

/**
 * Synchronizes voiceover generation/upload for a project with its series episode record.
 * Never overwrites a completed ('produced'+) status.
 */
function syncEpisodeWithVoiceover(projectSlug, { voiceId = null, voiceModel = null } = {}) {
  const existing = SeriesEpisodesDAO.getByProjectSlug(projectSlug);
  if (!existing) return null;

  const patch = {};
  if (voiceId) patch.voiceId = voiceId;
  if (voiceModel) patch.voiceModel = voiceModel;

  if (!PRODUCED_STATUSES.has(existing.status)) {
    patch.status = 'voiceover_generated';
    patch.lastError = null;
  }
  return updateEpisode(existing.id, patch);
}

/**
 * Synchronizes YouTube upload/schedule/visibility events with the linked series episode.
 * Never marks an episode 'produced' unless render & QC passed; keeps youtube_status accurate.
 */
function syncEpisodeWithYouTubeState(projectSlug, { videoId, privacyStatus = 'private', publishAt = null, playlistId = null } = {}) {
  if (!projectSlug) return null;
  const existing = SeriesEpisodesDAO.getByProjectSlug(projectSlug);
  if (!existing) return null;

  let ytStatus = 'not_uploaded';
  if (videoId) {
    if (privacyStatus === 'public') ytStatus = 'published';
    else if (publishAt || privacyStatus === 'scheduled') ytStatus = 'scheduled';
    else ytStatus = 'uploaded';
  }

  const patch = {
    youtubeVideoId: videoId || existing.youtube_video_id,
    youtubeStatus: ytStatus
  };
  if (playlistId !== undefined && playlistId !== null) {
    patch.youtubePlaylistId = playlistId;
  }

  const prod = evaluateProjectProductionState(projectSlug);
  if (videoId && (existing.qc_passed || (prod.hasValidRender && prod.qcPassed))) {
    patch.status = ytStatus;
    patch.qcPassed = true;
  }

  return updateEpisode(existing.id, patch);
}

module.exports = {
  ROOT_DIR,
  VIDEOS_DIR,
  SERIES_DIR,
  EPISODE_STATUSES,
  SERIES_STATUSES,
  PRODUCED_STATUSES,
  IN_PROGRESS_STATUSES,
  STATUS_LABELS,
  normalizeEpisodeStatus,
  normalizeSeriesStatus,
  evaluateProjectProductionState,
  syncAll,
  reconcileManualManifests,
  reconcileEpisodesWithWorkspace,
  exportSeriesFiles,
  exportGlobalRegistryIndex,
  createSeries,
  updateSeries,
  setSeriesStatus,
  linkYouTubePlaylist,
  startEpisode,
  updateEpisode,
  resumeEpisode,
  failEpisode,
  discoverChannelsForNextVideo,
  buildChannelAskQuestionPayload,
  buildFormatAskQuestionPayload,
  discoverSeriesForFreshChat,
  formatFreshChatPromptDisplay,
  buildAskQuestionPayload,
  getSeriesContinuityContext,
  listAllSeries,
  getSeriesDetails,
  getEpisodeByProjectSlug,
  getEpisodeByIdentifier,
  syncEpisodeWithVoiceover,
  syncEpisodeWithYouTubeState
};
