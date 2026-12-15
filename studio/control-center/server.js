// Strip ephemeral IDE session proxy env vars before loading googleapis/gaxios so the
// long-lived Studio server never breaks with ECONNREFUSED after an IDE restart.
if (
  (process.env.NODE_EXTRA_CA_CERTS || '').startsWith('/tmp/proxy_cert_') ||
  (process.env.SSL_CERT_FILE || '').startsWith('/tmp/proxy_cert_') ||
  Boolean(process.env.ANTIGRAVITY_SOURCE_METADATA)
) {
  for (const k of [
    'HTTP_PROXY', 'HTTPS_PROXY', 'http_proxy', 'https_proxy', 'ALL_PROXY', 'all_proxy',
    'NODE_EXTRA_CA_CERTS', 'SSL_CERT_FILE', 'CURL_CA_BUNDLE', 'GIT_SSL_CAINFO',
    'REQUESTS_CA_BUNDLE', 'PIP_CERT', 'AWS_CA_BUNDLE', 'npm_config_cafile',
    'GRPC_DEFAULT_SSL_ROOTS_FILE_PATH'
  ]) {
    delete process.env[k];
  }
}

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { execSync, execFile } = require('child_process');
const multer = require('multer');

const { 
  ProjectMeta, 
  ActivityLog, 
  UploadLedger,
  YouTubeVideos,
  YouTubeSyncState,
  YouTubePlaylists,
  YouTubePlaylistItems,
  YouTubeAuditLog,
  ElevenLabsConfig,
  VoiceoverGenerations,
  YouTubeAuth,
  YouTubeOAuthApps,
  ChannelsDAO,
  AppStateDAO,
  DEFAULT_SCHEDULE_TIMEZONE
} = require('./db');
const elevenLabsClient = require('./elevenlabs_client');
const localizationManager = require('./localization_manager');
const {
  generateProjectVoiceover,
  getProjectVoiceoverStatus,
  alignScenesToTiming,
  parseAlignmentToWords,
  verifyAudioQC
} = require('./elevenlabs_voiceover');
const {
  scanAllProjects,
  scanProject,
  selectLatestStudioProject,
  resolveThumbnailPath,
  getOverviewStats,
  ROOT_DIR,
  VIDEOS_DIR,
  STUDIO_RENDERS_DIR,
  DATA_DIR
} = require('./scanner');

const {
  getRedirectUri,
  getOAuthClient,
  getAuthUrl,
  handleOAuthCallback,
  completePendingOAuthSelection,
  getCompletedOAuthNonce,
  buildChannelRecordFromDefaults,
  getChannelProfile,
  uploadVideo,
  getUploadProgress,
  scheduleExistingVideo,
  cancelScheduledVideo,
  getScheduleList,
  syncChannelVideos,
  getGrantedPermissions,
  updateVideoVisibility,
  updateVideoMetadata,
  updateVideoThumbnail,
  syncPlaylists,
  createPlaylist,
  getPlaylistVideos,
  addVideoToPlaylist,
  removeVideoFromPlaylist,
  getChannelAnalytics,
  getVideoAnalytics,
  exportAnalyticsCSV,
  getChannelComments,
  replyToComment,
  moderateComment,
  listVideoCaptions
} = require('./youtube');

const {
  generateProjectMetadata,
  generateProjectMetadataAI,
  generateAllMetadata
} = require('./metadata_generator');

const seriesManager = require('./series_manager');
const { detectSeriesIntent } = require('./series_detector');

const app = express();
const PORT = process.env.PORT || 4242;

// Multer storage for custom thumbnail uploads
const UPLOADS_DIR = path.join(__dirname, 'data', 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}
const uploadStorage = multer({
  dest: UPLOADS_DIR,
  limits: { fileSize: 4 * 1024 * 1024 }
});
const HOST = '127.0.0.1'; // STRICT REQUIREMENT: Bind to 127.0.0.1, not 0.0.0.0

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Safe path validation to prevent path traversal
function isSafeSlug(slug) {
  return /^[a-zA-Z0-9_-]+$/.test(slug) && !slug.includes('..');
}

// -------------------------------------------------------------
// 0. Channels, OAuth Apps, Voice Presets & Persistent UI State
// -------------------------------------------------------------
function getVoicePresetsCatalog() {
  const locPath = path.join(ROOT_DIR, 'studio', 'config', 'localization.json');
  try {
    if (fs.existsSync(locPath)) {
      const parsed = JSON.parse(fs.readFileSync(locPath, 'utf8'));
      return Object.values(parsed.voicePresets || {});
    }
  } catch (_) {}
  return [];
}

function formatChannelPublic(ch) {
  if (!ch) return null;
  const auth = YouTubeAuth.get(ch.id);
  const sync = YouTubeSyncState.get(auth?.channel_id || ch.id);
  let hashtags = [];
  let tags = [];
  let brandTheme = {};
  try { hashtags = JSON.parse(ch.default_hashtags_json || '[]'); } catch (_) {}
  try { tags = JSON.parse(ch.default_tags_json || '[]'); } catch (_) {}
  try { brandTheme = JSON.parse(ch.brand_theme_json || '{}'); } catch (_) {}

  return {
    id: ch.id,
    name: ch.name,
    niche: ch.niche,
    accentColor: ch.accent_color,
    description: ch.description,
    targetAudience: ch.target_audience,
    localizationProfile: ch.localization_profile,
    defaultCategoryId: ch.default_category_id,
    defaultHashtags: hashtags,
    defaultTags: tags,
    disclaimerText: ch.disclaimer_text,
    defaultSourcesLabel: ch.default_sources_label,
    ttsProvider: ch.tts_provider,
    ttsModel: ch.tts_model,
    ttsVoiceId: ch.tts_voice_id,
    ttsVoiceName: ch.tts_voice_name,
    ttsStyle: ch.tts_style,
    ttsTemperature: ch.tts_temperature,
    ttsLanguage: ch.tts_language,
    voicePresetId: ch.voice_preset_id,
    brandTheme,
    defaultPublishTime: ch.default_publish_time || '00:00',
    defaultTimezone: ch.default_timezone || DEFAULT_SCHEDULE_TIMEZONE,
    oauthAppId: ch.oauth_app_id || 'default',
    youtubeChannelId: auth?.channel_id || ch.youtube_channel_id || null,
    youtubeConnected: Boolean(auth && (auth.access_token || auth.refresh_token)),
    youtubeTitle: sync?.channel_title || auth?.channel_title || null,
    youtubeThumbnail: sync?.channel_thumbnail || auth?.channel_thumbnail || null,
    isDefault: Boolean(ch.is_default),
    status: ch.status,
    createdAt: ch.created_at,
    updatedAt: ch.updated_at
  };
}

app.get('/api/voice-presets', (req, res) => {
  res.json({ success: true, presets: getVoicePresetsCatalog() });
});

app.get('/api/ui-state', (req, res) => {
  try {
    const state = AppStateDAO.get('studio_ui_state') || {};
    res.json({ success: true, state });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/ui-state', (req, res) => {
  try {
    const existing = AppStateDAO.get('studio_ui_state') || {};
    const merged = { ...existing, ...(req.body || {}) };
    AppStateDAO.set('studio_ui_state', merged);
    res.json({ success: true, state: merged });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/oauth-apps', (req, res) => {
  try {
    const apps = YouTubeOAuthApps.getAll().map(a => ({
      id: a.id,
      label: a.label,
      clientId: a.client_id,
      clientIdMasked: a.client_id ? `${a.client_id.slice(0, 14)}...` : '',
      createdAt: a.created_at,
      updatedAt: a.updated_at
    }));
    res.json({ success: true, apps });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/oauth-apps', (req, res) => {
  try {
    const { id, label, clientId, clientSecret } = req.body || {};
    if (!clientId || !clientSecret) {
      return res.status(400).json({ success: false, error: 'clientId and clientSecret are required.' });
    }
    const saved = YouTubeOAuthApps.save({ id, label, clientId, clientSecret });
    res.json({
      success: true,
      app: {
        id: saved.id,
        label: saved.label,
        clientId: saved.client_id,
        clientIdMasked: `${saved.client_id.slice(0, 14)}...`
      }
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.delete('/api/oauth-apps/:appId', (req, res) => {
  try {
    YouTubeOAuthApps.delete(req.params.appId);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.get('/api/channels', (req, res) => {
  try {
    const channels = ChannelsDAO.getAll().map(formatChannelPublic);
    res.json({ success: true, channels });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/channels', (req, res) => {
  try {
    const body = req.body || {};
    const rawId = body.id || String(body.name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (!rawId) {
      return res.status(400).json({ success: false, error: 'Channel name or id is required.' });
    }
    const defaults = buildChannelRecordFromDefaults({
      id: rawId,
      name: body.name || rawId,
      niche: body.niche || 'general',
      voicePresetId: body.voicePresetId || null,
      oauthAppId: body.oauthAppId || 'default'
    });
    const saved = ChannelsDAO.upsert({
      ...defaults,
      accent_color: body.accentColor || defaults.accent_color,
      description: body.description || '',
      target_audience: body.targetAudience || defaults.target_audience,
      localization_profile: body.localizationProfile || 'usa',
      default_category_id: body.defaultCategoryId || defaults.default_category_id,
      default_hashtags_json: body.defaultHashtags ? JSON.stringify(body.defaultHashtags) : defaults.default_hashtags_json,
      default_tags_json: body.defaultTags ? JSON.stringify(body.defaultTags) : defaults.default_tags_json,
      disclaimer_text: body.disclaimerText !== undefined ? body.disclaimerText : defaults.disclaimer_text,
      default_sources_label: body.defaultSourcesLabel !== undefined ? body.defaultSourcesLabel : defaults.default_sources_label,
      tts_provider: body.ttsProvider || defaults.tts_provider,
      tts_model: body.ttsModel || defaults.tts_model,
      tts_voice_id: body.ttsVoiceId || defaults.tts_voice_id,
      tts_voice_name: body.ttsVoiceName || defaults.tts_voice_name,
      tts_style: body.ttsStyle !== undefined ? body.ttsStyle : defaults.tts_style,
      tts_temperature: body.ttsTemperature !== undefined && body.ttsTemperature !== '' && body.ttsTemperature !== null ? Number(body.ttsTemperature) : defaults.tts_temperature,
      tts_language: body.ttsLanguage || defaults.tts_language,
      voice_preset_id: body.voicePresetId !== undefined ? body.voicePresetId : defaults.voice_preset_id,
      brand_theme_json: JSON.stringify(body.brandTheme || {}),
      default_publish_time: body.defaultPublishTime || '00:00',
      default_timezone: body.defaultTimezone || DEFAULT_SCHEDULE_TIMEZONE,
      oauth_app_id: body.oauthAppId || defaults.oauth_app_id,
      is_default: body.isDefault ? 1 : 0
    });
    ActivityLog.add('CHANNEL_SAVED', null, 'Channel Profile Saved', `Saved channel "${saved.name}" (${saved.id})`);
    res.json({ success: true, channel: formatChannelPublic(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.put('/api/channels/:channelKey', (req, res) => {
  try {
    const existing = ChannelsDAO.get(req.params.channelKey);
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Channel not found' });
    }
    const body = req.body || {};
    const saved = ChannelsDAO.upsert({
      ...existing,
      id: existing.id,
      ...(body.name !== undefined ? { name: body.name } : {}),
      ...(body.niche !== undefined ? { niche: body.niche } : {}),
      ...(body.accentColor !== undefined ? { accent_color: body.accentColor } : {}),
      ...(body.description !== undefined ? { description: body.description } : {}),
      ...(body.targetAudience !== undefined ? { target_audience: body.targetAudience } : {}),
      ...(body.localizationProfile !== undefined ? { localization_profile: body.localizationProfile } : {}),
      ...(body.defaultCategoryId !== undefined ? { default_category_id: body.defaultCategoryId } : {}),
      ...(body.defaultHashtags !== undefined ? { default_hashtags_json: JSON.stringify(body.defaultHashtags) } : {}),
      ...(body.defaultTags !== undefined ? { default_tags_json: JSON.stringify(body.defaultTags) } : {}),
      ...(body.disclaimerText !== undefined ? { disclaimer_text: body.disclaimerText } : {}),
      ...(body.defaultSourcesLabel !== undefined ? { default_sources_label: body.defaultSourcesLabel } : {}),
      ...(body.ttsProvider !== undefined ? { tts_provider: body.ttsProvider } : {}),
      ...(body.ttsModel !== undefined ? { tts_model: body.ttsModel } : {}),
      ...(body.ttsVoiceId !== undefined ? { tts_voice_id: body.ttsVoiceId } : {}),
      ...(body.ttsVoiceName !== undefined ? { tts_voice_name: body.ttsVoiceName } : {}),
      ...(body.ttsStyle !== undefined ? { tts_style: body.ttsStyle } : {}),
      ...(body.ttsTemperature !== undefined ? { tts_temperature: body.ttsTemperature === '' || body.ttsTemperature === null ? null : Number(body.ttsTemperature) } : {}),
      ...(body.ttsLanguage !== undefined ? { tts_language: body.ttsLanguage } : {}),
      ...(body.voicePresetId !== undefined ? { voice_preset_id: body.voicePresetId } : {}),
      ...(body.brandTheme !== undefined ? { brand_theme_json: JSON.stringify(body.brandTheme) } : {}),
      ...(body.defaultPublishTime !== undefined ? { default_publish_time: body.defaultPublishTime } : {}),
      ...(body.defaultTimezone !== undefined ? { default_timezone: body.defaultTimezone } : {}),
      ...(body.oauthAppId !== undefined ? { oauth_app_id: body.oauthAppId } : {}),
      ...(body.status !== undefined ? { status: body.status } : {})
    });
    res.json({ success: true, channel: formatChannelPublic(saved) });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.delete('/api/channels/:channelKey', (req, res) => {
  try {
    ChannelsDAO.delete(req.params.channelKey);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// -------------------------------------------------------------
// 1. Overview & Statistics API
// -------------------------------------------------------------
app.get('/api/overview', (req, res) => {
  try {
    const channelKey = req.query.channelKey || null;
    const projects = scanAllProjects({ includeDocuments: false, channelKey });
    const stats = getOverviewStats(projects);
    const recentActivity = ActivityLog.getRecent(15);
    const recentVideos = projects.slice(0, 6);
    const latestStudioProject = selectLatestStudioProject(projects);

    const youtubeStats = YouTubeVideos.getSummaryStats({ channelKey });
    const syncState = YouTubeSyncState.get(channelKey);
    const channelVideos = YouTubeVideos.getAll({ channelKey, limit: 4 });
    const permissions = getGrantedPermissions(channelKey);
    const recentAudit = YouTubeAuditLog.getRecent(10);
    const allSeries = seriesManager.listAllSeries({ sync: false, channelKey });
    const seriesSummary = {
      totalSeries: allSeries.length,
      activeSeries: allSeries.filter(s => s.status === 'active').length,
      producedEpisodes: allSeries.reduce((acc, s) => acc + (s.producedCount || 0), 0),
      inProgressEpisodes: allSeries.reduce((acc, s) => acc + (s.inProgressEpisodes?.length || 0), 0)
    };

    res.json({
      success: true,
      stats,
      latestStudioSlug: latestStudioProject ? latestStudioProject.slug : null,
      latestStudioProject,
      recentVideos,
      recentActivity,
      youtubeStats,
      syncState,
      channelVideos,
      permissions,
      recentAudit,
      seriesSummary
    });
  } catch (err) {
    console.error('Error getting overview:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// -------------------------------------------------------------
// 2. Video Projects API
// -------------------------------------------------------------
app.get('/api/projects', (req, res) => {
  try {
    const { status, search, summary, channelKey } = req.query;
    const includeDocuments = !(summary === '1' || summary === 'true');
    let projects = scanAllProjects({ includeDocuments, channelKey: channelKey || null });

    if (status && status !== 'all') {
      projects = projects.filter(p => p.status.toLowerCase() === status.toLowerCase());
    }

    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      projects = projects.filter(p =>
        p.slug.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        (p.metadata && p.metadata.youtubeTitle.toLowerCase().includes(q))
      );
    }

    res.json({
      success: true,
      count: projects.length,
      latestStudioSlug: selectLatestStudioProject(projects)?.slug || null,
      projects
    });
  } catch (err) {
    console.error('Error listing projects:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/projects/:slug', (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) {
    return res.status(400).json({ success: false, error: 'Invalid project slug' });
  }

  try {
    const project = scanProject(slug);
    if (!project) {
      return res.status(404).json({ success: false, error: `Project '${slug}' not found` });
    }

    // Read full documents if available
    const projectDir = path.join(VIDEOS_DIR, slug);
    const documents = {};

    const docMap = {
      script: path.join(projectDir, 'script', 'script.md'),
      elevenlabsScript: path.join(projectDir, 'voiceover', 'elevenlabs_script.txt'),
      voiceoverDirection: path.join(projectDir, 'voiceover', 'voiceover_direction.md'),
      sceneNarrationMap: path.join(projectDir, 'voiceover', 'scene_narration_map.md'),
      retentionMap: path.join(projectDir, 'retention_map.md'),
      storyboard: path.join(projectDir, 'storyboard', 'storyboard.md'),
      qcReport: path.join(projectDir, 'qc', 'qc_report.md'),
      readme: path.join(projectDir, 'README.md')
    };

    for (const [key, filePath] of Object.entries(docMap)) {
      if (fs.existsSync(filePath)) {
        try {
          documents[key] = fs.readFileSync(filePath, 'utf8');
        } catch (_) {
          documents[key] = null;
        }
      } else {
        documents[key] = null;
      }
    }

    // Calculations
    const calcPath = path.join(projectDir, 'research', 'verified_calculations.json');
    let calculations = null;
    if (fs.existsSync(calcPath)) {
      try {
        calculations = JSON.parse(fs.readFileSync(calcPath, 'utf8'));
      } catch (_) {}
    }

    const uploadHistory = UploadLedger.getByProject(slug);

    let localizationAudit = null;
    try {
      localizationAudit = localizationManager.auditProject(slug);
    } catch (_) {}

    res.json({
      success: true,
      project: {
        ...project,
        documents,
        calculations,
        uploadHistory,
        localizationAudit
      }
    });
  } catch (err) {
    console.error(`Error fetching project ${slug}:`, err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/projects/:slug/script-audit', (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) {
    return res.status(400).json({ success: false, error: 'Invalid project slug' });
  }
  const localAuditPy = path.join(ROOT_DIR, 'scripts', 'audit_script.py');
  const auditPy = fs.existsSync(localAuditPy)
    ? localAuditPy
    : path.resolve(__dirname, '../../scripts/audit_script.py');
  if (!fs.existsSync(auditPy)) {
    return res.status(404).json({ success: false, error: 'scripts/audit_script.py not found' });
  }
  execFile(
    'python3',
    [auditPy, '--slug', slug, '--root', ROOT_DIR, '--warn-only', '--json'],
    { cwd: ROOT_DIR, timeout: 15000, maxBuffer: 1024 * 1024 },
    (err, stdout, stderr) => {
      if (err) {
        return res.status(404).json({
          success: false,
          error: (stderr || err.message || 'Script audit unavailable').trim()
        });
      }
      try {
        const audit = JSON.parse(stdout);
        return res.json({ success: true, audit });
      } catch (parseErr) {
        return res.status(500).json({ success: false, error: parseErr.message });
      }
    }
  );
});

app.post('/api/projects/:slug/channel', (req, res) => {
  const { slug } = req.params;
  const { channelKey } = req.body || {};
  if (!isSafeSlug(slug)) return res.status(400).json({ success: false, error: 'Invalid project slug' });
  const ch = ChannelsDAO.get(channelKey);
  if (!ch) return res.status(404).json({ success: false, error: `Channel "${channelKey}" not found` });
  ProjectMeta.save(slug, { channel_key: ch.id });
  const updated = scanProject(slug, { includeDocuments: false });
  res.json({ success: true, channelKey: ch.id, project: updated });
});

const handleSaveMetadata = (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) {
    return res.status(400).json({ success: false, error: 'Invalid project slug' });
  }

  try {
    const {
      youtubeTitle,
      youtubeDescription,
      tags,
      youtubeTags,
      categoryId,
      youtubeCategory,
      defaultLanguage,
      youtubeLanguage,
      privacyStatus,
      scheduledPublishTime,
      isSyntheticMedia,
      notes
    } = req.body;

    const finalTags = tags !== undefined ? tags : youtubeTags;
    const finalCategory = categoryId || youtubeCategory || '27';
    const finalLanguage = defaultLanguage || youtubeLanguage || 'en';
    const activeProf = localizationManager.getActiveProfile();
    const finalLocalizationProfile = req.body.localizationProfile || req.body.localization_profile || activeProf.id || 'usa';
    const finalTargetMarket = req.body.targetMarket || req.body.target_market || activeProf.targetMarket || 'United States';
    const finalCurrency = req.body.currency || activeProf.currency || 'USD';
    const finalLanguageLocale = req.body.languageLocale || req.body.language_locale || activeProf.languageLocale || 'en-US';

    // Safety guard on privacy
    let validatedPrivacy = (privacyStatus || 'private').toLowerCase();
    if (!['private', 'unlisted', 'public'].includes(validatedPrivacy)) {
      validatedPrivacy = 'private';
    }

    const saved = ProjectMeta.save(slug, {
      youtube_title: youtubeTitle,
      youtube_description: youtubeDescription,
      tags: typeof finalTags === 'object' && finalTags !== null ? (Array.isArray(finalTags) ? finalTags.join(', ') : JSON.stringify(finalTags)) : finalTags,
      category_id: finalCategory,
      default_language: finalLanguage,
      localization_profile: finalLocalizationProfile,
      target_market: finalTargetMarket,
      currency: finalCurrency,
      language_locale: finalLanguageLocale,
      privacy_status: validatedPrivacy,
      scheduled_publish_time: scheduledPublishTime,
      is_synthetic_media: isSyntheticMedia ? 1 : 0,
      metadata_status: 'user_edited',
      is_edited: 1,
      notes: notes || ''
    });

    // Update deliverable file on disk if present
    const metaPath = path.join(VIDEOS_DIR, slug, 'youtube_metadata.json');
    if (fs.existsSync(metaPath)) {
      try {
        const fileData = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        fileData.title = youtubeTitle || fileData.title;
        fileData.description = youtubeDescription || fileData.description;
        if (finalTags) {
          fileData.tags = typeof finalTags === 'string' ? finalTags.split(',').map(t => t.trim()).filter(Boolean) : finalTags;
        }
        fileData.category = finalCategory;
        fileData.language = finalLanguage;
        fileData.localizationProfile = finalLocalizationProfile;
        fileData.targetMarket = finalTargetMarket;
        fileData.currency = finalCurrency;
        fileData.languageLocale = finalLanguageLocale;
        fileData.isEditedByHuman = true;
        fileData.status = 'user_edited';
        fileData.updatedAt = new Date().toISOString();
        fs.writeFileSync(metaPath, JSON.stringify(fileData, null, 2), 'utf8');
      } catch (err) {
        console.warn(`Could not sync edits to ${metaPath}:`, err.message);
      }
    }

    ActivityLog.add(
      'METADATA_UPDATED',
      slug,
      'Publishing Metadata Updated',
      `Saved YouTube draft: "${youtubeTitle || slug}" (${validatedPrivacy})`
    );

    res.json({ success: true, metadata: saved });
  } catch (err) {
    console.error(`Error saving metadata for ${slug}:`, err);
    res.status(500).json({ success: false, error: err.message });
  }
};

app.put('/api/projects/:slug/metadata', handleSaveMetadata);
app.post('/api/projects/:slug/metadata', handleSaveMetadata);

app.post('/api/projects/:slug/metadata/generate', async (req, res) => {
  const { slug } = req.params;
  const { force = false, stage = 'STAGE_B_FINAL', useAI = true } = req.body || {};
  if (!isSafeSlug(slug)) return res.status(400).json({ success: false, error: 'Invalid slug' });

  try {
    const generated = await generateProjectMetadataAI(slug, { force, stage, useAI });
    res.json({ success: true, metadata: generated });
  } catch (err) {
    console.error(`Error generating metadata for ${slug}:`, err.message);
    res.status(400).json({ success: false, error: err.message });
  }
});

app.post('/api/projects/:slug/metadata/approve', (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) return res.status(400).json({ success: false, error: 'Invalid slug' });

  try {
    const saved = ProjectMeta.save(slug, {
      metadata_status: 'approved',
      is_approved: 1
    });

    const metaPath = path.join(VIDEOS_DIR, slug, 'youtube_metadata.json');
    if (fs.existsSync(metaPath)) {
      try {
        const fileData = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        fileData.isApproved = true;
        fileData.status = 'approved';
        fileData.updatedAt = new Date().toISOString();
        fs.writeFileSync(metaPath, JSON.stringify(fileData, null, 2), 'utf8');
      } catch (_) {}
    }

    ActivityLog.add('METADATA_APPROVED', slug, 'Metadata Approved', 'Publishing metadata approved for YouTube release');
    res.json({ success: true, metadata: saved });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/projects/:slug/metadata/restore', (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) return res.status(400).json({ success: false, error: 'Invalid slug' });

  try {
    const metaPath = path.join(VIDEOS_DIR, slug, 'youtube_metadata.json');
    if (!fs.existsSync(metaPath)) {
      return res.status(404).json({ success: false, error: 'No generated youtube_metadata.json deliverable found to restore.' });
    }

    const fileData = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    fileData.isEditedByHuman = false;
    fileData.isApproved = false;
    fileData.status = 'ai_generated';
    fileData.updatedAt = new Date().toISOString();
    fs.writeFileSync(metaPath, JSON.stringify(fileData, null, 2), 'utf8');

    const saved = ProjectMeta.save(slug, {
      youtube_title: fileData.title,
      youtube_description: fileData.description,
      tags: Array.isArray(fileData.tags) ? fileData.tags.join(', ') : fileData.tags,
      category_id: fileData.category || '27',
      default_language: fileData.language || 'en',
      metadata_status: 'ai_generated',
      is_edited: 0,
      is_approved: 0
    });

    ActivityLog.add('METADATA_RESTORED', slug, 'AI Metadata Restored', 'Restored original AI generated metadata package');
    res.json({ success: true, metadata: saved, aiMetadata: fileData });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Custom project thumbnail upload & reset
app.post('/api/projects/:slug/thumbnail', uploadStorage.single('thumbnail'), (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) {
    if (req.file?.path && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    return res.status(400).json({ success: false, error: 'Invalid project slug' });
  }
  const projectDir = path.join(VIDEOS_DIR, slug);
  if (!fs.existsSync(projectDir)) {
    if (req.file?.path && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    return res.status(404).json({ success: false, error: `Project '${slug}' not found` });
  }
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No thumbnail image uploaded' });
  }

  const allowed = { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/jpg': '.jpg', 'image/webp': '.webp' };
  const ext = allowed[req.file.mimetype] || path.extname(req.file.originalname || '').toLowerCase();
  if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) {
    if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    return res.status(400).json({ success: false, error: 'Thumbnail must be PNG, JPEG, or WebP.' });
  }

  try {
    const destName = `thumb_${slug}_${Date.now()}${ext}`;
    const destPath = path.join(UPLOADS_DIR, destName);
    fs.renameSync(req.file.path, destPath);
    ProjectMeta.save(slug, { custom_thumbnail_path: destPath });
    ActivityLog.add('THUMBNAIL_UPDATED', slug, 'Custom Thumbnail Saved', `Saved custom thumbnail (${destName})`);
    res.json({
      success: true,
      thumbnailUrl: `/api/media/thumbnail/${slug}?t=${Date.now()}`,
      customThumbnailPath: destPath
    });
  } catch (err) {
    if (req.file?.path && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/projects/:slug/thumbnail', (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) return res.status(400).json({ success: false, error: 'Invalid project slug' });
  try {
    const existing = ProjectMeta.get(slug);
    if (existing?.custom_thumbnail_path && existing.custom_thumbnail_path.startsWith(UPLOADS_DIR) && fs.existsSync(existing.custom_thumbnail_path)) {
      fs.unlinkSync(existing.custom_thumbnail_path);
    }
    ProjectMeta.save(slug, { custom_thumbnail_path: null });
    res.json({ success: true, thumbnailUrl: `/api/media/thumbnail/${slug}?t=${Date.now()}` });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// -------------------------------------------------------------
// 3. Media Streaming API (HTTP Range Partial Content 206)
// -------------------------------------------------------------
app.get('/api/media/stream/:slug', (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) {
    return res.status(400).send('Invalid slug');
  }

  const project = scanProject(slug);
  if (!project || !project.renderPath) {
    return res.status(404).send('Rendered video not found');
  }

  const fullPath = path.join(ROOT_DIR, project.renderPath);
  if (!fs.existsSync(fullPath)) {
    return res.status(404).send('Video file missing on disk');
  }

  const stat = fs.statSync(fullPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    if (start >= fileSize) {
      res.status(416).send(`Requested range not satisfiable: ${start} >= ${fileSize}`);
      return;
    }

    const chunksize = end - start + 1;
    const file = fs.createReadStream(fullPath, { start, end });
    const head = {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': 'video/mp4'
    };

    res.writeHead(206, head);
    file.pipe(res);
  } else {
    const head = {
      'Content-Length': fileSize,
      'Content-Type': 'video/mp4',
      'Accept-Ranges': 'bytes'
    };
    res.writeHead(200, head);
    fs.createReadStream(fullPath).pipe(res);
  }
});

// Audio streaming route supporting ?stem=voiceover|bgm|master
app.get('/api/media/audio/:slug', (req, res) => {
  const { slug } = req.params;
  const stem = req.query.stem || 'voiceover';
  if (!isSafeSlug(slug)) {
    return res.status(400).send('Invalid project slug');
  }

  const audioDir = path.join(VIDEOS_DIR, slug, 'audio');
  if (!fs.existsSync(audioDir)) {
    return res.status(404).send('Audio directory not found');
  }

  let targetFile = null;
  const files = fs.readdirSync(audioDir);

  if (stem === 'voiceover') {
    targetFile =
      files.find(f => f.startsWith('voiceover_gemini_original')) ||
      files.find(f => f.startsWith('voiceover_elevenlabs_original')) ||
      files.find(f => f.includes('voiceover_full') || f.includes('voiceover')) ||
      null;
  } else if (stem === 'bgm') {
    targetFile = files.find(f => f === 'soundtrack_master.mp3' || f === 'soundtrack_raw.wav') || null;
  } else if (stem === 'master') {
    targetFile = files.find(f => f === 'master_audio.mp3') || null;
  }

  if (!targetFile) {
    return res.status(404).send(`Audio stem '${stem}' not found for project ${slug}`);
  }

  const audioPath = path.join(audioDir, targetFile);
  const stat = fs.statSync(audioPath);
  const fileSize = stat.size;
  const mimeType = targetFile.endsWith('.wav') ? 'audio/wav' : 'audio/mpeg';
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunksize = end - start + 1;
    const stream = fs.createReadStream(audioPath, { start, end });
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': mimeType
    });
    stream.pipe(res);
  } else {
    res.writeHead(200, {
      'Content-Length': fileSize,
      'Content-Type': mimeType,
      'Accept-Ranges': 'bytes'
    });
    fs.createReadStream(audioPath).pipe(res);
  }
});

// Audio streaming route for voiceover & master tracks (direct file name)
app.get('/api/media/audio/:slug/:file', (req, res) => {
  const { slug, file } = req.params;
  if (!isSafeSlug(slug) || !isSafeSlug(file.replace(/\.[a-zA-Z0-9]+$/, ''))) {
    return res.status(400).send('Invalid audio request');
  }

  const audioPath = path.join(VIDEOS_DIR, slug, 'audio', file);
  if (!fs.existsSync(audioPath)) {
    return res.status(404).send('Audio file not found');
  }

  const stat = fs.statSync(audioPath);
  const fileSize = stat.size;
  const mimeType = file.endsWith('.wav') ? 'audio/wav' : 'audio/mpeg';
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunksize = end - start + 1;
    const stream = fs.createReadStream(audioPath, { start, end });
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': mimeType
    });
    stream.pipe(res);
  } else {
    res.writeHead(200, {
      'Content-Length': fileSize,
      'Content-Type': mimeType,
      'Accept-Ranges': 'bytes'
    });
    fs.createReadStream(audioPath).pipe(res);
  }
});

// Thumbnail extraction & serving (custom -> single QC frame -> cached ffmpeg still -> contact sheet)
app.get('/api/media/thumbnail/:slug', (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) return res.status(400).send('Invalid slug');

  const projectDir = path.join(VIDEOS_DIR, slug);
  if (!fs.existsSync(projectDir)) return res.status(404).send('Project not found');

  const dbMeta = ProjectMeta.get(slug);
  const project = scanProject(slug, { includeDocuments: false });
  const masterRenderPath = project?.videoPath || null;
  const thumbInfo = resolveThumbnailPath(slug, dbMeta, projectDir, masterRenderPath);

  if (thumbInfo.path && fs.existsSync(thumbInfo.path)) {
    return res.sendFile(thumbInfo.path);
  }

  // Extract on-demand single frame once and cache to DATA_DIR
  if (masterRenderPath && fs.existsSync(masterRenderPath)) {
    try {
      const seekSec = project?.probe?.duration && project.probe.duration < 4 ? '00:00:01' : '00:00:03';
      const tempThumb = path.join(DATA_DIR, `thumb_${slug}.png`);
      if (!fs.existsSync(tempThumb)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
        execSync(
          `ffmpeg -y -ss ${seekSec} -i "${masterRenderPath}" -vframes 1 -q:v 2 "${tempThumb}"`,
          { timeout: 4000, stdio: 'ignore' }
        );
      }
      if (fs.existsSync(tempThumb)) {
        return res.sendFile(tempThumb);
      }
    } catch (_) {}
  }

  const contactSheet = path.join(projectDir, 'qc', 'contact_sheet.png');
  if (fs.existsSync(contactSheet)) {
    return res.sendFile(contactSheet);
  }

  res.status(404).send('No thumbnail available');
});

app.get('/api/media/contact-sheet/:slug', (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) return res.status(400).send('Invalid slug');
  const contactSheet = path.join(VIDEOS_DIR, slug, 'qc', 'contact_sheet.png');
  if (fs.existsSync(contactSheet)) {
    return res.sendFile(contactSheet);
  }
  return res.status(404).send('Contact sheet not found');
});

// -------------------------------------------------------------
// 4. YouTube Integration API (Multi-Channel & Multi-OAuth)
// -------------------------------------------------------------
app.get('/api/youtube/status', async (req, res) => {
  try {
    const channelKey = req.query.channelKey || null;
    const profile = await getChannelProfile(PORT, channelKey);
    res.json({
      success: true,
      profile,
      authenticated: !!profile.connected,
      channel: profile.connected ? profile : null,
      redirectUri: getRedirectUri(PORT)
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/youtube/credentials', (req, res) => {
  try {
    const {
      clientId,
      clientSecret,
      channelKey = null,
      oauthAppId = 'default',
      label = null,
      appOnly = false
    } = req.body;
    if (!clientId || !clientSecret) {
      return res.status(400).json({ success: false, error: 'Client ID and Client Secret are required' });
    }

    const resolvedAppId = oauthAppId || `app_${Date.now().toString(36)}`;
    const isStandaloneAppSave = Boolean(appOnly) || !channelKey || channelKey === '__new__' || channelKey === '__none__';

    if (isStandaloneAppSave) {
      YouTubeOAuthApps.save({
        id: resolvedAppId,
        label: label || (resolvedAppId === 'default' ? 'Default OAuth App' : `Google Client (${String(clientId).slice(0, 12)})`),
        clientId: String(clientId).trim(),
        clientSecret: String(clientSecret).trim()
      });
      const authUrl = getAuthUrl(String(clientId).trim(), String(clientSecret).trim(), PORT, null, {
        mode: 'add_channel',
        oauthAppId: resolvedAppId
      });
      return res.json({
        success: true,
        oauthAppId: resolvedAppId,
        oauthApps: YouTubeOAuthApps.getAll().map(a => ({
          id: a.id,
          label: a.label,
          clientIdMasked: a.client_id ? `${a.client_id.slice(0, 14)}...${a.client_id.slice(-18)}` : ''
        })),
        authUrl,
        redirectUri: getRedirectUri(PORT),
        message: 'OAuth Client ID saved cleanly without modifying existing channels.'
      });
    }

    YouTubeAuth.saveCredentials(clientId, clientSecret, {
      oauthAppId: resolvedAppId,
      label,
      channelKey
    });
    const authUrl = getAuthUrl(clientId, clientSecret, PORT, null, {
      channelKey,
      oauthAppId: resolvedAppId
    });

    res.json({
      success: true,
      oauthAppId: resolvedAppId,
      authUrl,
      redirectUri: getRedirectUri(PORT),
      message: 'Credentials saved. Proceed to authorization URL.'
    });
  } catch (err) {
    console.error('Error saving credentials:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/youtube/credentials', (req, res) => {
  try {
    const channelKey = req.query.channelKey || null;
    const ch = channelKey && channelKey !== 'all' ? ChannelsDAO.get(channelKey) : null;
    const authRecord = YouTubeAuth.get(channelKey);
    const appCreds =
      (ch?.oauth_app_id && YouTubeOAuthApps.get(ch.oauth_app_id)) ||
      (authRecord?.oauth_app_id && YouTubeOAuthApps.get(authRecord.oauth_app_id)) ||
      YouTubeOAuthApps.get('default');
    const clientId = authRecord?.client_id || appCreds?.client_id || '';
    const hasSecret = !!(authRecord?.client_secret || appCreds?.client_secret);

    res.json({
      success: true,
      configured: !!(clientId && hasSecret),
      clientId,
      hasSecret,
      oauthAppId: ch?.oauth_app_id || authRecord?.oauth_app_id || 'default'
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

const handleGetAuthUrl = (req, res) => {
  try {
    const isAddChannel = req.query.mode === 'add_channel' || req.query.channelKey === '__new__';
    const requestedAppId = req.query.oauthAppId || null;

    if (isAddChannel) {
      const appCreds =
        (requestedAppId && YouTubeOAuthApps.get(requestedAppId)) ||
        YouTubeOAuthApps.get('default');
      if (!appCreds?.client_id || !appCreds?.client_secret) {
        return res.status(400).json({
          success: false,
          error: 'Select or add a Google OAuth Client ID + Secret first.'
        });
      }
      const authUrl = getAuthUrl(appCreds.client_id, appCreds.client_secret, PORT, null, {
        mode: 'add_channel',
        channelKey: '__new__',
        oauthAppId: appCreds.id,
        channelName: String(req.query.channelName || '').trim(),
        niche: String(req.query.niche || 'self_improvement').trim(),
        voicePresetId: String(req.query.voicePresetId || '').trim(),
        nonce: String(req.query.nonce || '').trim()
      });
      return res.json({
        success: true,
        mode: 'add_channel',
        authUrl,
        oauthAppId: appCreds.id,
        redirectUri: getRedirectUri(PORT)
      });
    }

    const channelKey = req.query.channelKey || ChannelsDAO.getDefault()?.id || 'anymyn-finance';
    const ch = ChannelsDAO.get(channelKey);
    const effectiveRequestedAppId = requestedAppId || ch?.oauth_app_id || null;
    const authRecord = YouTubeAuth.get(channelKey);
    const appCreds =
      (effectiveRequestedAppId && YouTubeOAuthApps.get(effectiveRequestedAppId)) ||
      (authRecord?.oauth_app_id && YouTubeOAuthApps.get(authRecord.oauth_app_id)) ||
      YouTubeOAuthApps.get('default');

    const clientId = appCreds?.client_id || authRecord?.client_id;
    const clientSecret = appCreds?.client_secret || authRecord?.client_secret;
    if (!clientId || !clientSecret) {
      return res.status(400).json({
        success: false,
        error: 'Google Cloud OAuth credentials not configured. Please supply Client ID and Secret in settings.'
      });
    }

    const effectiveAppId = appCreds?.id || effectiveRequestedAppId || 'default';
    if (ch && ch.oauth_app_id !== effectiveAppId) {
      ChannelsDAO.upsert({ ...ch, oauth_app_id: effectiveAppId });
    }

    const authUrl = getAuthUrl(clientId, clientSecret, PORT, null, {
      channelKey,
      oauthAppId: effectiveAppId,
      nonce: String(req.query.nonce || '').trim()
    });
    res.json({ success: true, authUrl, channelKey, oauthAppId: effectiveAppId, redirectUri: getRedirectUri(PORT) });
  } catch (err) {
    console.error('Error generating auth URL:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

app.get('/api/youtube/auth-url', handleGetAuthUrl);
app.get('/api/youtube/oauth/url', handleGetAuthUrl);

// Pollable OAuth completion lookup (used when opener cross-origin window handle clears)
app.get('/api/youtube/oauth/result', (req, res) => {
  const result = getCompletedOAuthNonce(req.query.nonce);
  res.json({ success: true, ready: Boolean(result), ...(result || {}) });
});

app.post('/api/youtube/oauth/complete-selection', (req, res) => {
  try {
    const { pendingId, youtubeChannelId } = req.body || {};
    if (!pendingId || !youtubeChannelId) {
      return res.status(400).json({ success: false, error: 'pendingId and youtubeChannelId are required.' });
    }
    const result = completePendingOAuthSelection(pendingId, youtubeChannelId);
    res.json(result);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Official Desktop/Local OAuth2 Loopback Callback
app.get('/api/youtube/oauth/callback', async (req, res) => {
  const { code, error, state } = req.query;

  if (error) {
    return res.send(`
      <html>
        <body style="font-family: -apple-system, sans-serif; background: #F3EFE5; color: #241F19; padding: 40px; text-align: center;">
          <h2 style="color: #9E2A2B;">Google Authorization Failed</h2>
          <p>${error}</p>
          <p><a href="/" style="color: #C58A35; font-weight: bold;">Return to ANYMYN Studio</a></p>
        </body>
      </html>
    `);
  }

  if (!code) {
    return res.status(400).send('Authorization code missing');
  }

  try {
    const result = await handleOAuthCallback(code, PORT, state || null);

    if (result.needsChannelSelection) {
      const cardsHtml = result.channels.map(ch => `
        <button onclick="selectChannel('${ch.id}')" style="display:flex;align-items:center;gap:14px;width:100%;padding:14px 16px;margin-bottom:10px;border-radius:10px;border:1px solid #D8CEBA;background:#FFFFFF;cursor:pointer;text-align:left;font-family:inherit;">
          ${ch.thumbnail ? `<img src="${ch.thumbnail}" style="width:42px;height:42px;border-radius:50%;object-fit:cover;" />` : ''}
          <div style="flex:1;">
            <div style="font-weight:700;font-size:15px;color:#241F19;">${ch.title}</div>
            <div style="font-size:12px;color:#756A5B;">${ch.customUrl || ch.id} · ${Number(ch.subscriberCount || 0).toLocaleString()} subscribers</div>
          </div>
          <span style="color:#C58A35;font-weight:700;font-size:13px;">Select →</span>
        </button>
      `).join('');

      return res.send(`
        <html>
          <head><title>Select YouTube Channel — ANYMYN Studio</title></head>
          <body style="font-family: -apple-system, sans-serif; background: #F3EFE5; color: #241F19; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 24px;">
            <div style="background: #FAF8F5; border: 1px solid #D8CEBA; border-radius: 16px; padding: 32px; max-width: 480px; width: 100%; box-shadow: 0 20px 40px rgba(80,68,52,0.1);">
              <h2 style="font-family: serif; margin: 0 0 8px 0; font-size: 24px;">Select Your YouTube Channel</h2>
              <p style="color: #756A5B; font-size: 13.5px; margin: 0 0 20px 0;">
                Multiple YouTube channels were found under this Google login. Pick the channel you want to connect:
              </p>
              <div id="list">${cardsHtml}</div>
              <div id="status" style="display:none;font-size:14px;font-weight:600;color:#085B3A;margin-top:12px;">Connecting channel...</div>
            </div>
            <script>
              async function selectChannel(ytId) {
                document.getElementById('status').style.display = 'block';
                const res = await fetch('/api/youtube/oauth/complete-selection', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ pendingId: ${JSON.stringify(result.pendingId)}, youtubeChannelId: ytId })
                });
                const data = await res.json();
                if (data.success) {
                  try {
                    if (window.opener) {
                      window.opener.postMessage({ type: 'anymyn-oauth-complete', channelKey: data.channelKey, youtubeChannel: data.channel }, '*');
                    }
                  } catch (e) {}
                  document.getElementById('status').textContent = 'Connected! Returning to Studio...';
                  setTimeout(() => { if (window.opener) window.close(); else window.location.href = '/'; }, 800);
                } else {
                  document.getElementById('status').style.color = '#9E2A2B';
                  document.getElementById('status').textContent = data.error || 'Selection failed.';
                }
              }
            </script>
          </body>
        </html>
      `);
    }

    res.send(`
      <html>
        <head>
          <title>ANYMYN Studio — YouTube Connected</title>
        </head>
        <body style="font-family: -apple-system, sans-serif; background: #F3EFE5; color: #241F19; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0;">
          <div style="background: #FAF8F5; border: 1px solid #D8CEBA; border-radius: 16px; padding: 48px; max-width: 480px; text-align: center; box-shadow: 0 20px 40px rgba(80,68,52,0.1);">
            <div style="font-size: 48px; margin-bottom: 16px;">✓</div>
            <h2 style="font-family: serif; margin: 0 0 12px 0; font-size: 28px;">YouTube Connected</h2>
            <p style="color: #756A5B; font-size: 16px; margin: 0 0 24px 0;">
              Connected channel: <strong>${result.channel.title || 'YouTube Channel'}</strong>. Returning to ANYMYN Studio...
            </p>
            <a href="/" onclick="window.close();" style="display: inline-block; background: #C58A35; color: #FFFFFF; text-decoration: none; padding: 12px 28px; border-radius: 8px; font-weight: 600;">
              Return to Studio
            </a>
          </div>
          <script>
            try {
              if (window.opener) {
                window.opener.postMessage({
                  type: 'anymyn-oauth-complete',
                  channelKey: ${JSON.stringify(result.channelKey)},
                  youtubeChannel: ${JSON.stringify(result.channel || {})}
                }, '*');
              }
            } catch (e) {}
            setTimeout(() => {
              if (window.opener) {
                window.close();
              } else {
                window.location.href = '/';
              }
            }, 1200);
          </script>
        </body>
      </html>
    `);
  } catch (err) {
    console.error('OAuth Callback Error:', err);
    res.status(500).send(`Authentication failed: ${err.message}`);
  }
});

app.post('/api/youtube/disconnect', (req, res) => {
  try {
    const channelKey = req.body?.channelKey || req.query.channelKey || null;
    YouTubeAuth.disconnect(channelKey);
    ActivityLog.add('YOUTUBE_DISCONNECTED', null, 'YouTube Account Disconnected', `Cleared tokens (${channelKey || 'default'})`);
    res.json({ success: true, message: 'YouTube account disconnected' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Resumable YouTube Upload Trigger
const handleUploadVideo = async (req, res) => {
  const slug = req.params.slug || req.body.projectSlug;
  if (!slug || !isSafeSlug(slug)) return res.status(400).json({ success: false, error: 'Invalid slug' });

  try {
    const project = scanProject(slug, { includeDocuments: false });
    if (!project || !project.renderReady || !project.renderPath) {
      return res.status(400).json({
        success: false,
        error: 'No valid final rendered MP4 found for this project.'
      });
    }

    if (!project.qcPassed) {
      return res.status(400).json({
        success: false,
        error: project.qcMessage || 'Required quality-control checks have not passed for this video.'
      });
    }

    if (project.metadata?.youtubeVideoId && !req.body.allowDuplicate) {
      return res.status(409).json({
        success: false,
        error: `This video has already been uploaded to YouTube (Video ID: ${project.metadata.youtubeVideoId}).`
      });
    }

    const resolvedChannelKey = req.body.channelKey || project.channelKey || null;
    if (req.body.channelKey && project.channelKey && req.body.channelKey !== project.channelKey) {
      return res.status(409).json({
        success: false,
        error: `Channel mismatch: project "${slug}" belongs to channel "${project.channelKey}", not "${req.body.channelKey}". Reassign the project channel first before uploading.`
      });
    }

    const oauth2Client = getOAuthClient(PORT, resolvedChannelKey);
    if (!oauth2Client) {
      return res.status(400).json({
        success: false,
        requiresAuth: true,
        error: 'YouTube account is not connected. Please connect your Google account before uploading.'
      });
    }

    const {
      title,
      description,
      tags,
      categoryId,
      defaultLanguage,
      privacyStatus,
      scheduledPublishTime,
      timezone,
      isSyntheticMedia,
      confirmPublic,
      confirmPublish
    } = req.body;

    const effectiveTitle = (title !== undefined ? String(title) : (project.metadata?.youtubeTitle || '')).trim();
    const effectiveDesc = (description !== undefined ? String(description) : (project.metadata?.youtubeDescription || '')).trim();
    const effectiveTags = tags !== undefined ? tags : (project.metadata?.tags || '');

    if (!effectiveTitle) {
      return res.status(400).json({
        success: false,
        error: 'Required metadata missing: YouTube Title is required before uploading.'
      });
    }

    const validatedPrivacy = ['private', 'unlisted', 'public', 'scheduled'].includes((privacyStatus || 'private').toLowerCase())
      ? (privacyStatus || 'private').toLowerCase()
      : 'private';

    const hasExplicitConfirmation = Boolean(confirmPublic || confirmPublish);

    // SAFETY ENFORCEMENT: Public publishing and scheduled public releases require explicit confirmation
    if (validatedPrivacy === 'public' && !hasExplicitConfirmation) {
      return res.status(400).json({
        success: false,
        requiresConfirmation: true,
        message: 'Publishing publicly requires explicit confirmation. Please confirm you want to make this video public immediately.'
      });
    }

    let effectiveScheduledTime = null;
    if (validatedPrivacy === 'scheduled') {
      if (!hasExplicitConfirmation) {
        return res.status(400).json({
          success: false,
          requiresConfirmation: true,
          message: 'Scheduling a public YouTube release requires explicit confirmation.'
        });
      }
      if (!scheduledPublishTime) {
        return res.status(400).json({
          success: false,
          error: 'A future publication date and time is required when scheduling.'
        });
      }
      const pubDate = new Date(scheduledPublishTime);
      if (isNaN(pubDate.getTime()) || pubDate.getTime() <= Date.now()) {
        return res.status(400).json({
          success: false,
          error: 'Scheduled publication time must be in the future.'
        });
      }
      effectiveScheduledTime = pubDate.toISOString();
    }

    const fullVideoPath = path.join(ROOT_DIR, project.renderPath);
    const dbMeta = ProjectMeta.get(slug);
    const thumbInfo = resolveThumbnailPath(slug, dbMeta, path.join(VIDEOS_DIR, slug), fullVideoPath);
    let thumbnailPath = null;
    if (thumbInfo.path && fs.existsSync(thumbInfo.path) && fs.statSync(thumbInfo.path).size <= 2 * 1024 * 1024) {
      thumbnailPath = thumbInfo.path;
    }

    const uploadSession = await uploadVideo({
      projectSlug: slug,
      channelKey: resolvedChannelKey,
      videoFilePath: fullVideoPath,
      thumbnailPath,
      title: effectiveTitle,
      description: effectiveDesc,
      tags: effectiveTags,
      categoryId: categoryId || project.metadata?.categoryId || '27',
      defaultLanguage: defaultLanguage || project.metadata?.defaultLanguage || 'en',
      privacyStatus: validatedPrivacy,
      scheduledPublishTime: effectiveScheduledTime,
      timezone: timezone || project.channel?.defaultTimezone || project.metadata?.schedulingTimezone || DEFAULT_SCHEDULE_TIMEZONE,
      isSyntheticMedia: isSyntheticMedia !== undefined ? !!isSyntheticMedia : !!project.metadata?.isSyntheticMedia,
      port: PORT
    });

    res.json({
      success: true,
      uploadId: uploadSession.uploadId,
      message: 'Upload started successfully.'
    });
  } catch (err) {
    console.error('Error starting upload:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

app.post('/api/youtube/upload/:slug', handleUploadVideo);
app.post('/api/youtube/upload', handleUploadVideo);

app.get('/api/youtube/upload-progress/:uploadId', (req, res) => {
  const { uploadId } = req.params;
  const progress = getUploadProgress(uploadId);
  if (!progress) {
    return res.status(404).json({ success: false, error: 'Upload not found' });
  }
  res.json({ success: true, progress });
});

app.get('/api/youtube/uploads', (req, res) => {
  try {
    const history = UploadLedger.getAll({ channelKey: req.query.channelKey || null });
    res.json({ success: true, history });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// -------------------------------------------------------------
// YouTube Schedule Management API
// -------------------------------------------------------------
app.get('/api/youtube/schedule', async (req, res) => {
  try {
    const schedule = await getScheduleList(PORT, req.query.channelKey || null);
    res.json({ success: true, count: schedule.length, schedule });
  } catch (err) {
    console.error('Error fetching schedule list:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/youtube/schedule/:slug', async (req, res) => {
  const { slug } = req.params;
  const { scheduledPublishTime, timezone = DEFAULT_SCHEDULE_TIMEZONE } = req.body || {};
  if (!isSafeSlug(slug)) return res.status(400).json({ success: false, error: 'Invalid slug' });

  try {
    const project = scanProject(slug);
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });

    const videoId = project.metadata?.youtubeVideoId;
    if (!videoId) {
      return res.status(400).json({
        success: false,
        error: 'Video has not been uploaded to YouTube yet. Use the Upload & Schedule flow in Workspace.'
      });
    }

    const result = await scheduleExistingVideo({
      projectSlug: slug,
      videoId,
      scheduledPublishTime,
      timezone,
      port: PORT
    });

    res.json({ success: true, ...result });
  } catch (err) {
    console.error(`Error scheduling video for ${slug}:`, err);
    res.status(400).json({ success: false, error: err.message });
  }
});

app.post('/api/youtube/cancel-schedule/:slug', async (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) return res.status(400).json({ success: false, error: 'Invalid slug' });

  try {
    const project = scanProject(slug);
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });

    const videoId = project.metadata?.youtubeVideoId;
    if (!videoId) {
      ProjectMeta.save(slug, { scheduled_publish_time: null, youtube_status: 'not_uploaded' });
      return res.json({ success: true, message: 'Local schedule cleared.' });
    }

    const result = await cancelScheduledVideo({
      projectSlug: slug,
      videoId,
      port: PORT
    });

    res.json({ success: true, ...result });
  } catch (err) {
    console.error(`Error cancelling schedule for ${slug}:`, err);
    res.status(400).json({ success: false, error: err.message });
  }
});

// -------------------------------------------------------------
// 5. YouTube Channel Management API
// -------------------------------------------------------------

// Channel Synchronization Trigger
app.post('/api/youtube/sync', async (req, res) => {
  try {
    const channelKey = req.body?.channelKey || req.query.channelKey || null;
    const result = await syncChannelVideos({ force: true, port: PORT, channelKey });
    const summary = YouTubeVideos.getSummaryStats({ channelKey });
    res.json({ success: true, ...result, summary });
  } catch (err) {
    console.error('Channel synchronization error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/youtube/sync-status', (req, res) => {
  try {
    const channelKey = req.query.channelKey || null;
    const state = YouTubeSyncState.get(channelKey);
    const summary = YouTubeVideos.getSummaryStats({ channelKey });
    res.json({ success: true, syncState: state, summary });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Permissions Check
app.get('/api/youtube/permissions', (req, res) => {
  try {
    const permissions = getGrantedPermissions(req.query.channelKey || null);
    res.json({ success: true, permissions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// List Channel Videos with Filter, Search, Pagination
app.get('/api/youtube/videos', (req, res) => {
  try {
    const { 
      privacyStatus = 'all', 
      source = 'all', 
      search = '', 
      channelKey = null,
      limit = 100, 
      offset = 0 
    } = req.query;

    const videos = YouTubeVideos.getAll({
      privacyStatus,
      source,
      search,
      channelKey,
      limit: parseInt(limit, 10) || 100,
      offset: parseInt(offset, 10) || 0
    });

    const total = YouTubeVideos.getCount({ privacyStatus, source, search, channelKey });
    const summary = YouTubeVideos.getSummaryStats({ channelKey });
    const syncState = YouTubeSyncState.get(channelKey);

    res.json({
      success: true,
      count: videos.length,
      total,
      summary,
      lastSyncedAt: syncState?.last_synced_at || null,
      videos
    });
  } catch (err) {
    console.error('Error listing YouTube videos:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get Single Video Details + Audit Trail
app.get('/api/youtube/videos/:videoId', (req, res) => {
  const { videoId } = req.params;
  try {
    const video = YouTubeVideos.get(videoId);
    if (!video) {
      return res.status(404).json({ success: false, error: `Video ${videoId} not found in channel database.` });
    }

    let linkedProject = null;
    if (video.local_project_slug) {
      linkedProject = scanProject(video.local_project_slug);
    }

    const auditTrail = YouTubeAuditLog.getByVideo(videoId, 20);

    res.json({
      success: true,
      video,
      linkedProject,
      auditTrail
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Video Visibility Management (Private <-> Unlisted <-> Public)
app.post('/api/youtube/videos/:videoId/visibility', async (req, res) => {
  const { videoId } = req.params;
  const { privacyStatus, confirmPublic = false } = req.body || {};

  try {
    const result = await updateVideoVisibility({
      videoId,
      privacyStatus,
      confirmPublic,
      port: PORT
    });

    if (result.requiresConfirmation) {
      return res.status(200).json({
        success: false,
        requiresConfirmation: true,
        message: result.message
      });
    }

    if (result.requiresPermissionUpgrade) {
      return res.status(403).json({
        success: false,
        requiresPermissionUpgrade: true,
        authUrl: result.authUrl,
        message: result.message
      });
    }

    res.json({ success: true, ...result });
  } catch (err) {
    console.error(`Error updating visibility for video ${videoId}:`, err);
    res.status(400).json({ success: false, error: err.message });
  }
});

// Video Metadata Management (Title, Description, Tags, Category, Language)
app.put('/api/youtube/videos/:videoId/metadata', async (req, res) => {
  const { videoId } = req.params;
  const { title, description, tags, categoryId, defaultLanguage } = req.body || {};

  try {
    const result = await updateVideoMetadata({
      videoId,
      title,
      description,
      tags,
      categoryId,
      defaultLanguage,
      port: PORT
    });

    if (result.requiresPermissionUpgrade) {
      return res.status(403).json({
        success: false,
        requiresPermissionUpgrade: true,
        authUrl: result.authUrl,
        message: result.message
      });
    }

    res.json({ success: true, ...result });
  } catch (err) {
    console.error(`Error updating metadata for video ${videoId}:`, err);
    res.status(400).json({ success: false, error: err.message });
  }
});

// Custom Thumbnail Replacement
app.post('/api/youtube/videos/:videoId/thumbnail', uploadStorage.single('thumbnail'), async (req, res) => {
  const { videoId } = req.params;
  const filePath = req.file ? req.file.path : req.body.filePath;

  if (!filePath) {
    return res.status(400).json({ success: false, error: 'Thumbnail image file is required.' });
  }

  try {
    const result = await updateVideoThumbnail({
      videoId,
      filePath,
      port: PORT
    });

    if (result.requiresPermissionUpgrade) {
      return res.status(403).json({
        success: false,
        requiresPermissionUpgrade: true,
        authUrl: result.authUrl,
        message: result.message
      });
    }

    res.json({ success: true, ...result });
  } catch (err) {
    console.error(`Error replacing thumbnail for video ${videoId}:`, err);
    res.status(400).json({ success: false, error: err.message });
  } finally {
    // Clean up temp multer upload if used
    if (req.file && fs.existsSync(req.file.path)) {
      try { fs.unlinkSync(req.file.path); } catch (_) {}
    }
  }
});

// Playlists Management API
app.get('/api/youtube/playlists', async (req, res) => {
  try {
    const force = req.query.force === 'true';
    const channelKey = req.query.channelKey || null;
    let playlists = YouTubePlaylists.getAll({ channelKey });
    if (force || (playlists.length === 0 && YouTubeAuth.get(channelKey)?.access_token)) {
      playlists = await syncPlaylists({ port: PORT, force: true, channelKey });
    }
    res.json({ success: true, count: playlists.length, playlists });
  } catch (err) {
    console.error('Error fetching playlists:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/youtube/playlists', async (req, res) => {
  const { title, description = '', privacyStatus = 'public', channelKey = null } = req.body || {};
  try {
    const result = await createPlaylist({ title, description, privacyStatus, port: PORT, channelKey });
    if (result.requiresPermissionUpgrade) {
      return res.status(403).json(result);
    }
    res.json({ success: true, playlist: result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.get('/api/youtube/playlists/:playlistId/items', async (req, res) => {
  const { playlistId } = req.params;
  try {
    const items = await getPlaylistVideos({ playlistId, port: PORT });
    res.json({ success: true, count: items.length, items });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/youtube/playlists/:playlistId/items', async (req, res) => {
  const { playlistId } = req.params;
  const { videoId, position } = req.body || {};
  try {
    const result = await addVideoToPlaylist({ playlistId, videoId, position, port: PORT });
    if (result.requiresPermissionUpgrade) {
      return res.status(403).json(result);
    }
    res.json({ success: true, item: result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.delete('/api/youtube/playlists/items/:playlistItemId', async (req, res) => {
  const { playlistItemId } = req.params;
  const { playlistId, videoId } = req.query;
  try {
    const result = await removeVideoFromPlaylist({ playlistItemId, playlistId, videoId, port: PORT });
    if (result.requiresPermissionUpgrade) {
      return res.status(403).json(result);
    }
    res.json(result);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// YouTube Analytics API
app.get('/api/youtube/analytics', async (req, res) => {
  const { range = '28d', channelKey = null } = req.query;
  try {
    const report = await getChannelAnalytics({ range, port: PORT, channelKey });
    res.json({ success: true, report });
  } catch (err) {
    console.error('Error fetching analytics:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/youtube/analytics/video/:videoId', async (req, res) => {
  const { videoId } = req.params;
  const { range = '28d', channelKey = null } = req.query;
  try {
    const report = await getVideoAnalytics({ videoId, range, port: PORT, channelKey });
    res.json({ success: true, report });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/youtube/analytics/export', async (req, res) => {
  const { range = '28d', channelKey = null } = req.query;
  try {
    const report = await getChannelAnalytics({ range, port: PORT, channelKey });
    if (!report.available) {
      return res.status(400).send('Analytics data not available');
    }
    const csv = exportAnalyticsCSV(report);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="youtube_analytics_${range}.csv"`);
    res.send(csv);
  } catch (err) {
    res.status(500).send(`Failed to export CSV: ${err.message}`);
  }
});

// Comments & Moderation API
app.get('/api/youtube/comments', async (req, res) => {
  const { videoId, moderationStatus = 'published', maxResults = 50, channelKey = null } = req.query;
  try {
    const result = await getChannelComments({ videoId, moderationStatus, maxResults: parseInt(maxResults, 10) || 50, port: PORT, channelKey });
    res.json(result);
  } catch (err) {
    console.error('Error fetching comments:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/youtube/comments/reply', async (req, res) => {
  const { parentId, text, channelKey = null } = req.body || {};
  try {
    const result = await replyToComment({ parentId, text, port: PORT, channelKey });
    if (result.requiresPermissionUpgrade) {
      return res.status(403).json(result);
    }
    res.json(result);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.post('/api/youtube/comments/moderate', async (req, res) => {
  const { commentId, moderationStatus, banAuthor = false, channelKey = null } = req.body || {};
  try {
    const result = await moderateComment({ commentId, moderationStatus, banAuthor, port: PORT, channelKey });
    res.json(result);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Captions API
app.get('/api/youtube/videos/:videoId/captions', async (req, res) => {
  const { videoId } = req.params;
  try {
    const result = await listVideoCaptions({ videoId, port: PORT });
    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Audit History API
app.get('/api/youtube/audit', (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 50;
  try {
    const history = YouTubeAuditLog.getRecent(limit);
    res.json({ success: true, count: history.length, history });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// -------------------------------------------------------------
// 5b. ElevenLabs Voiceover & Alignment API
// -------------------------------------------------------------

// Get public configuration and connection status (masked key)
app.get('/api/elevenlabs/config', (req, res) => {
  try {
    const config = ElevenLabsConfig.getPublic();
    res.json({ success: true, config });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Configure API Key credentials
app.post('/api/elevenlabs/credentials', async (req, res) => {
  const { apiKey } = req.body;
  if (!apiKey || typeof apiKey !== 'string' || !apiKey.trim()) {
    return res.status(400).json({ success: false, error: 'API key is required' });
  }

  const cleanKey = apiKey.trim();
  const formatCheck = elevenLabsClient.validateKeyFormat(cleanKey);

  // Save the key regardless so it can be managed/viewed
  ElevenLabsConfig.saveCredentials(cleanKey);

  if (!formatCheck.valid && formatCheck.isKeyId) {
    return res.status(400).json({
      success: false,
      isKeyId: true,
      error: formatCheck.error,
      config: ElevenLabsConfig.getPublic()
    });
  }

  // Attempt live connection verification
  try {
    const testResult = await elevenLabsClient.testConnection(cleanKey);
    const updatedConfig = ElevenLabsConfig.getPublic();
    if (testResult.ok) {
      ActivityLog.add('ELEVENLABS_AUTH', null, 'ElevenLabs Connected', `Connected to ElevenLabs (${testResult.subscription.tier}).`);
      res.json({ 
        success: true, 
        verified: true, 
        config: updatedConfig, 
        subscription: testResult.subscription,
        isPermissionRestricted: testResult.isPermissionRestricted,
        message: testResult.message
      });
    } else {
      res.status(400).json({
        success: false,
        verified: false,
        error: testResult.error,
        isKeyId: testResult.isKeyId,
        config: updatedConfig
      });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message, config: ElevenLabsConfig.getPublic() });
  }
});

// Update voiceover settings (voice, model, stability, speed, etc.)
app.post('/api/elevenlabs/settings', (req, res) => {
  try {
    const updated = ElevenLabsConfig.saveSettings(req.body);
    res.json({ success: true, config: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Explicitly test connection
app.post('/api/elevenlabs/test-connection', async (req, res) => {
  try {
    const result = await elevenLabsClient.testConnection();
    const config = ElevenLabsConfig.getPublic();
    if (result.ok) {
      res.json({ 
        success: true, 
        verified: true, 
        config, 
        subscription: result.subscription,
        isPermissionRestricted: result.isPermissionRestricted,
        message: result.message
      });
    } else {
      res.status(400).json({ success: false, verified: false, error: result.error, isKeyId: result.isKeyId, config });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// List available voices
app.get('/api/elevenlabs/voices', async (req, res) => {
  try {
    const voices = await elevenLabsClient.getVoices();
    res.json({ success: true, voices });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, error: err.message });
  }
});

// List available models
app.get('/api/elevenlabs/models', async (req, res) => {
  try {
    const models = await elevenLabsClient.getModels();
    res.json({ success: true, models });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, error: err.message });
  }
});

// Get user subscription usage & limits
app.get('/api/elevenlabs/subscription', async (req, res) => {
  try {
    const sub = await elevenLabsClient.getSubscription();
    res.json({ success: true, subscription: sub });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, error: err.message });
  }
});

// Disconnect ElevenLabs
app.post('/api/elevenlabs/disconnect', (req, res) => {
  try {
    const config = ElevenLabsConfig.disconnect();
    ActivityLog.add('ELEVENLABS_AUTH', null, 'ElevenLabs Disconnected', 'Cleared stored ElevenLabs API credentials.');
    res.json({ success: true, config });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Voiceover generation history ledger
app.get('/api/elevenlabs/history', (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 30;
  try {
    const history = VoiceoverGenerations.getRecent(limit);
    res.json({ success: true, history });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get voiceover status for a project
app.get('/api/elevenlabs/status/:slug', (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) {
    return res.status(400).json({ success: false, error: 'Invalid project slug' });
  }
  try {
    const status = getProjectVoiceoverStatus(slug);
    res.json({ success: true, ...status });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Generate or regenerate voiceover for a project
app.post('/api/elevenlabs/generate/:slug', async (req, res) => {
  const { slug } = req.params;
  const { forceRegenerate, voiceId, voiceName, modelId, voiceSettings } = req.body || {};

  if (!isSafeSlug(slug)) {
    return res.status(400).json({ success: false, error: 'Invalid project slug' });
  }

  try {
    const result = await generateProjectVoiceover({
      slug,
      forceRegenerate: !!forceRegenerate,
      customVoiceId: voiceId,
      customVoiceName: voiceName,
      customModelId: modelId,
      customSettings: voiceSettings
    });

    res.json({ success: true, ...result });
  } catch (err) {
    console.error(`[ElevenLabs] Generation failed for ${slug}:`, err.message);
    res.status(err.status || 500).json({
      success: false,
      error: err.message,
      detail: err.detail || null,
      code: err.code || null
    });
  }
});

// Automated Gemini 3.8 Flash TTS Voiceover Generation (Primary)
app.post('/api/voiceover/generate-gemini/:slug', (req, res) => {
  const { slug } = req.params;
  const { forceRegenerate, voice, style, model, temperature, channelKey, voicePreset } = req.body || {};

  if (!isSafeSlug(slug)) {
    return res.status(400).json({ success: false, error: 'Invalid project slug' });
  }

  const scriptPath = path.join(ROOT_DIR, 'scripts', 'generate_gemini_tts.py');
  if (!fs.existsSync(scriptPath)) {
    return res.status(500).json({ success: false, error: 'scripts/generate_gemini_tts.py not found' });
  }

  const cliArgs = [scriptPath, '--slug', slug, '--root', ROOT_DIR, '--json'];
  if (process.env.ANYMYN_DB_PATH) {
    cliArgs.push('--db-path', process.env.ANYMYN_DB_PATH);
  }
  if (forceRegenerate) cliArgs.push('--force');
  if (channelKey) cliArgs.push('--channel', String(channelKey));
  if (voicePreset) cliArgs.push('--voice-preset', String(voicePreset));
  if (voice) cliArgs.push('--voice', String(voice));
  if (style !== undefined) cliArgs.push('--style', String(style));
  if (model) cliArgs.push('--model', String(model));
  if (temperature !== undefined && temperature !== null && temperature !== '') {
    cliArgs.push('--temperature', String(temperature));
  }

  execFile('python3', cliArgs, { cwd: ROOT_DIR, timeout: 180000, maxBuffer: 4 * 1024 * 1024 }, (err, stdout, stderr) => {
    if (err) {
      const msg = (stderr || err.message || 'Gemini TTS generation failed').trim();
      console.error(`[Gemini TTS] Generation failed for ${slug}:`, msg);
      return res.status(500).json({ success: false, error: msg });
    }
    try {
      const parsed = JSON.parse(stdout);
      const duration = parsed.qc?.duration || parsed.metadata?.duration || 0;
      ActivityLog.add(
        'VOICEOVER_GENERATED',
        slug,
        'Gemini TTS Voiceover Generated',
        `Generated ${duration}s voiceover using ${parsed.metadata?.voiceId || 'en-us-mako'} (${parsed.metadata?.style || 'Intense dramatic'}).`
      );
      return res.json({
        success: true,
        duration,
        ...parsed
      });
    } catch (parseErr) {
      return res.status(500).json({
        success: false,
        error: `Failed to parse Gemini TTS response: ${parseErr.message}`
      });
    }
  });
});

// Fallback: Manual audio file upload for a project
const manualAudioUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      const slug = req.params.slug;
      const audioDir = path.join(VIDEOS_DIR, slug, 'audio');
      if (!fs.existsSync(audioDir)) fs.mkdirSync(audioDir, { recursive: true });
      cb(null, audioDir);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase() || '.mp3';
      cb(null, `voiceover_elevenlabs_original${ext}`);
    }
  }),
  limits: { fileSize: 50 * 1024 * 1024 }
});

app.post('/api/elevenlabs/upload-audio/:slug', manualAudioUpload.single('audio'), (req, res) => {
  const { slug } = req.params;
  if (!isSafeSlug(slug)) {
    return res.status(400).json({ success: false, error: 'Invalid project slug' });
  }
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No audio file uploaded' });
  }

  const audioPath = req.file.path;
  const qc = verifyAudioQC(audioPath);

  if (qc.passed) {
    try {
      seriesManager.syncEpisodeWithVoiceover(slug, {
        voiceId: 'PmelHiOxd6s1PUEdOmwF',
        voiceModel: 'elevenlabs_manual_web'
      });
    } catch (_) {}
  }

  ActivityLog.add('VOICEOVER_UPLOADED', slug, 'Manual Audio Uploaded', `Uploaded manual voiceover: ${req.file.originalname} (${qc.duration || 0}s).`);
  res.json({
    success: true,
    message: 'Manual voiceover uploaded successfully',
    filename: req.file.filename,
    qc
  });
});

// -------------------------------------------------------------
// 5d. Audience & Localization Profile API (USA-First Engine)
// -------------------------------------------------------------
app.get('/api/localization/profile', (req, res) => {
  try {
    const config = localizationManager.getLocalizationConfig();
    const active = localizationManager.getActiveProfile();
    const all = localizationManager.listProfiles();
    res.json({
      success: true,
      activeProfileId: config.activeProfile || 'usa',
      defaultProfileId: config.defaultProfile || 'usa',
      profile: active,
      allProfiles: all
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/localization/profile', (req, res) => {
  try {
    const { activeProfileId, profileData } = req.body || {};
    if (activeProfileId) {
      const updated = localizationManager.setActiveProfile(activeProfileId);
      ActivityLog.add('LOCALIZATION_UPDATED', null, 'Localization Profile Changed', `Active profile set to ${activeProfileId} (${updated.name}).`);
      return res.json({ success: true, profile: updated });
    }
    if (profileData && profileData.id) {
      const saved = localizationManager.saveProfile(profileData);
      ActivityLog.add('LOCALIZATION_UPDATED', null, 'Localization Profile Saved', `Saved profile ${profileData.id} (${saved.name}).`);
      return res.json({ success: true, profile: saved });
    }
    return res.status(400).json({ success: false, error: 'activeProfileId or profileData required' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/localization/audit/:slug', (req, res) => {
  try {
    const { slug } = req.params;
    if (!isSafeSlug(slug)) {
      return res.status(400).json({ success: false, error: 'Invalid project slug' });
    }
    const report = localizationManager.auditProject(slug);
    res.json({ success: true, audit: report });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// -------------------------------------------------------------
// 5c. Series Registry & Multi-Part Content System API
// -------------------------------------------------------------
app.get('/api/series', (req, res) => {
  try {
    const status = req.query.status || 'all';
    const sync = req.query.sync !== 'false';
    const channelKey = req.query.channelKey || null;
    const seriesList = seriesManager.listAllSeries({ status, sync, channelKey });
    const activeSeries = seriesList.filter(s => s.status !== 'archived');
    const promptDisplay = seriesManager.formatFreshChatPromptDisplay(activeSeries);
    const askQuestion = seriesManager.buildAskQuestionPayload(activeSeries);
    const formatAskQuestion = seriesManager.buildFormatAskQuestionPayload();
    res.json({
      success: true,
      count: seriesList.length,
      series: seriesList,
      promptDisplay,
      askQuestion,
      formatAskQuestion
    });
  } catch (err) {
    console.error('Error listing series:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/series/detect', (req, res) => {
  try {
    const { prompt, channelKey } = req.body || {};
    seriesManager.syncAll();
    const channels = ChannelsDAO.getAll({ status: 'active' });
    const allSeries = seriesManager.listAllSeries({ sync: false });
    const existing = channelKey ? allSeries.filter(s => (s.channelKey || 'anymyn-finance') === channelKey) : allSeries;
    const scopedChannels = channelKey ? channels.filter(c => c.id === channelKey) : channels;
    const detection = detectSeriesIntent(prompt || '', existing, scopedChannels);
    const channelAskQuestion = detection.needsChannelSelection
      ? seriesManager.buildChannelAskQuestionPayload(channels, allSeries)
      : null;
    const formatAskQuestion = detection.needsFormatSelection
      ? seriesManager.buildFormatAskQuestionPayload()
      : null;
    const seriesAskQuestion = detection.needsSeriesSelection
      ? seriesManager.buildAskQuestionPayload(detection.candidates && detection.candidates.length ? detection.candidates : existing, detection.matchedChannel || null)
      : null;
    res.json({ success: true, detection, channelAskQuestion, formatAskQuestion, seriesAskQuestion });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/series/sync', (req, res) => {
  try {
    const syncResult = seriesManager.syncAll();
    const seriesList = seriesManager.listAllSeries({ sync: false });
    res.json({ success: true, ...syncResult, count: seriesList.length, series: seriesList });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/series', (req, res) => {
  try {
    const {
      canonicalTitle,
      slug,
      channelKey,
      description,
      generalTopic,
      targetAudience,
      language,
      visualIdentityNotes,
      narrativeIdentityNotes,
      educationalRoadmap,
      youtubePlaylistId
    } = req.body || {};

    if (!canonicalTitle || !String(canonicalTitle).trim()) {
      return res.status(400).json({ success: false, error: 'Canonical series title is required.' });
    }

    const result = seriesManager.createSeries({
      canonicalTitle,
      slug,
      channelKey,
      description,
      generalTopic,
      targetAudience,
      language,
      visualIdentityNotes,
      narrativeIdentityNotes,
      educationalRoadmap,
      youtubePlaylistId
    });
    res.status(result.created ? 201 : 200).json({ success: true, ...result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.get('/api/series/:seriesId', (req, res) => {
  try {
    const ctx = seriesManager.getSeriesContinuityContext(req.params.seriesId);
    const availablePlaylists = YouTubePlaylists.getAll();
    const { SeriesEventsDAO } = require('./db');
    const events = SeriesEventsDAO.getBySeries(ctx.series.seriesId, 30);
    res.json({
      success: true,
      series: ctx.series,
      continuity: {
        latestCompletedEpisode: ctx.latestCompletedEpisode,
        inProgressEpisodes: ctx.inProgressEpisodes,
        failedEpisodes: ctx.failedEpisodes,
        nextAvailablePartNumber: ctx.nextAvailablePartNumber,
        topicsAlreadyCovered: ctx.topicsAlreadyCovered,
        hooksAlreadyUsed: ctx.hooksAlreadyUsed,
        episodeDetails: ctx.episodeDetails.map(ep => ({
          ...ep,
          scriptExcerpt: ep.scriptText ? ep.scriptText.slice(0, 600) : null
        }))
      },
      availablePlaylists,
      events
    });
  } catch (err) {
    const code = err.message.includes('not found') ? 404 : 500;
    res.status(code).json({ success: false, error: err.message });
  }
});

app.put('/api/series/:seriesId', (req, res) => {
  try {
    const updated = seriesManager.updateSeries(req.params.seriesId, req.body || {});
    res.json({ success: true, series: updated });
  } catch (err) {
    const code = err.message.includes('not found') ? 404 : 400;
    res.status(code).json({ success: false, error: err.message });
  }
});

app.post('/api/series/:seriesId/status', (req, res) => {
  try {
    const { status } = req.body || {};
    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required.' });
    }
    const updated = seriesManager.setSeriesStatus(req.params.seriesId, status);
    res.json({ success: true, series: updated });
  } catch (err) {
    const code = err.message.includes('not found') ? 404 : 400;
    res.status(code).json({ success: false, error: err.message });
  }
});

app.post('/api/series/:seriesId/link-playlist', async (req, res) => {
  try {
    const { playlistId = null, createNew = false, title, description = '', privacyStatus = 'public', confirmExisting = false } = req.body || {};
    const targetSeries = seriesManager.getSeriesDetails(req.params.seriesId);
    if (!targetSeries) {
      return res.status(404).json({ success: false, error: 'Series not found.' });
    }

    if (createNew) {
      const playlistTitle = (title || targetSeries.canonicalTitle).trim();
      const existingPlaylists = YouTubePlaylists.getAll();
      const duplicate = existingPlaylists.find(pl => pl.title.trim().toLowerCase() === playlistTitle.toLowerCase());
      if (duplicate && !confirmExisting) {
        return res.status(409).json({
          success: false,
          conflict: true,
          existingPlaylist: duplicate,
          message: `A YouTube playlist named "${duplicate.title}" (${duplicate.playlist_id}) already exists. Link the existing playlist instead of creating a duplicate.`
        });
      }

      if (duplicate && confirmExisting) {
        const linked = seriesManager.linkYouTubePlaylist(targetSeries.seriesId, duplicate.playlist_id);
        return res.json({ success: true, series: linked, playlist: duplicate });
      }

      const created = await createPlaylist({
        title: playlistTitle,
        description: description || targetSeries.description || `${targetSeries.canonicalTitle} video series`,
        privacyStatus,
        port: boundPort
      });
      if (created?.requiresPermissionUpgrade) {
        return res.status(403).json(created);
      }
      const linked = seriesManager.linkYouTubePlaylist(targetSeries.seriesId, created.playlist_id);
      return res.json({ success: true, series: linked, playlist: created });
    }

    const updated = seriesManager.linkYouTubePlaylist(req.params.seriesId, playlistId);
    res.json({ success: true, series: updated });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.post('/api/series/:seriesId/episodes', (req, res) => {
  try {
    const body = req.body || {};
    const result = seriesManager.startEpisode({
      seriesIdOrSlug: req.params.seriesId,
      partNumber: body.partNumber !== undefined && body.partNumber !== null ? Number(body.partNumber) : null,
      episodeTitle: body.episodeTitle || '',
      centralTopic: body.centralTopic || '',
      uniqueAngle: body.uniqueAngle || '',
      hook: body.hook || '',
      mainTakeaway: body.mainTakeaway || '',
      topicsCovered: Array.isArray(body.topicsCovered) ? body.topicsCovered : [],
      episodeSummary: body.episodeSummary || '',
      projectSlug: body.projectSlug || null,
      initialStatus: body.initialStatus || 'planned',
      scaffoldDirs: body.scaffoldDirs !== false,
      linkExistingProject: !!body.linkExistingProject,
      allowWhileInProgress: !!body.allowWhileInProgress,
      allowArchived: !!body.allowArchived
    });

    if (result.conflict) {
      return res.status(409).json({ success: false, ...result });
    }
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.post('/api/series/:seriesId/episodes/:episodeId/status', (req, res) => {
  try {
    const { action = 'update', status, lastError, qcPassed } = req.body || {};
    let result;
    if (action === 'resume') {
      result = seriesManager.resumeEpisode(req.params.episodeId, status || null);
    } else if (action === 'fail') {
      result = seriesManager.failEpisode(req.params.episodeId, lastError || 'Production failed');
    } else {
      result = seriesManager.updateEpisode(req.params.episodeId, {
        status,
        lastError,
        qcPassed
      });
    }
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.post('/api/series/:seriesId/episodes/:episodeId/sync-artifacts', (req, res) => {
  try {
    const result = seriesManager.updateEpisode(req.params.episodeId, {});
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// -------------------------------------------------------------
// 6. Frontend Static Serving & Fallback
// -------------------------------------------------------------
const PUBLIC_DIR = path.join(__dirname, 'public');
if (fs.existsSync(PUBLIC_DIR)) {
  app.use(express.static(PUBLIC_DIR));
}

const DIST_DIR = path.join(__dirname, 'dist');
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
} else {
  // Graceful fallback before build
  app.get('/', (req, res) => {
    res.send(`
      <html>
        <body style="font-family: serif; background: #F3EFE5; color: #241F19; padding: 48px; text-align: center;">
          <h1>ANYMYN STUDIO Backend Active</h1>
          <p style="color: #756A5B;">API is listening on <strong>http://${HOST}:${PORT}</strong>. Frontend build pending.</p>
        </body>
      </html>
    `);
  });
}

// -------------------------------------------------------------
// 6. Automatic Port Recovery & Server Startup
// -------------------------------------------------------------
function freePortIfOccupied(targetPort) {
  try {
    const raw = execSync(`lsof -ti :${targetPort} 2>/dev/null || ss -lptn "sport = :${targetPort}" 2>/dev/null | grep -oP 'pid=\\K[0-9]+' || true`, {
      encoding: 'utf8'
    }).trim();

    if (!raw) return false;

    const pids = raw.split('\n').map(p => p.trim()).filter(Boolean);
    let freed = false;

    for (const pidStr of pids) {
      const pid = parseInt(pidStr, 10);
      if (pid && pid !== process.pid) {
        console.log(`[ANYMYN Studio] Reclaiming port ${targetPort} from lingering process (PID ${pid})...`);
        try {
          process.kill(pid, 'SIGTERM');
          freed = true;
        } catch (_) {
          try {
            process.kill(pid, 'SIGKILL');
            freed = true;
          } catch (__) {}
        }
      }
    }

    if (freed) {
      // Synchronous wait for kernel socket release
      const start = Date.now();
      while (Date.now() - start < 350) {}
    }
    return freed;
  } catch (err) {
    return false;
  }
}

let activeServer = null;
let boundPort = Number(PORT);

function startServer(targetPort, retries = 2) {
  boundPort = targetPort;
  const srv = app.listen(targetPort, HOST, () => {
    console.log(`\n======================================================`);
    console.log(`  ANYMYN STUDIO — Local Video Control Center`);
    console.log(`  Running on http://${HOST}:${targetPort}`);
    console.log(`  Binds exclusively to localhost (${HOST})`);
    console.log(`======================================================\n`);

    // Sync persistent series registry on boot
    try {
      seriesManager.syncAll();
    } catch (serErr) {
      console.warn('[ANYMYN Studio Boot] Series registry sync warning:', serErr.message);
    }

    // Intelligent background channel sync on boot
    syncChannelVideos({ force: false, port: targetPort }).catch(err => {
      console.log('[ANYMYN Studio Boot] Initial channel sync deferred:', err.message);
    });
  });

  srv.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      if (retries > 0) {
        console.log(`[ANYMYN Studio] Port ${targetPort} is in use. Attempting automatic recovery...`);
        const reclaimed = freePortIfOccupied(targetPort);
        if (reclaimed) {
          setTimeout(() => {
            startServer(targetPort, retries - 1);
          }, 350);
          return;
        }

        const nextPort = targetPort + 1;
        console.warn(`[ANYMYN Studio] Port ${targetPort} could not be freed. Trying alternative port ${nextPort}...`);
        startServer(nextPort, retries - 1);
      } else {
        console.error(`\n[ANYMYN Studio Error] Could not bind to port ${targetPort}.`);
        console.error(`Please inspect or terminate conflicting processes with: lsof -i :${targetPort}\n`);
        process.exit(1);
      }
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });

  activeServer = srv;
  return srv;
}

// Check port on boot and start server when executed directly
if (require.main === module) {
  startServer(Number(PORT));
}

module.exports = { app, startServer, server: activeServer, getBoundPort: () => boundPort };
