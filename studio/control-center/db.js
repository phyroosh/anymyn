const path = require('path');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');

const DB_PATH = process.env.ANYMYN_DB_PATH
  ? path.resolve(process.env.ANYMYN_DB_PATH)
  : path.join(__dirname, 'data', 'anymyn_studio.db');
const DATA_DIR = path.dirname(DB_PATH);
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA foreign_keys = ON;');

const DEFAULT_SCHEDULE_TIMEZONE = (() => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
    return tz === 'Asia/Calcutta' ? 'Asia/Kolkata' : tz;
  } catch (_) {
    return 'Asia/Kolkata';
  }
})();

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS project_meta (
    slug TEXT PRIMARY KEY,
    title TEXT,
    youtube_title TEXT,
    youtube_description TEXT,
    tags TEXT,
    category_id TEXT DEFAULT '27',
    default_language TEXT DEFAULT 'en',
    privacy_status TEXT DEFAULT 'private',
    scheduled_publish_time TEXT,
    is_synthetic_media INTEGER DEFAULT 0,
    custom_thumbnail_path TEXT,
    notes TEXT,
    metadata_status TEXT DEFAULT 'draft',
    ai_metadata_raw TEXT,
    scheduling_timezone TEXT DEFAULT 'America/New_York',
    youtube_published_at TEXT,
    youtube_status TEXT DEFAULT 'not_uploaded',
    is_approved INTEGER DEFAULT 0,
    is_edited INTEGER DEFAULT 0,
    localization_profile TEXT DEFAULT 'usa',
    target_market TEXT DEFAULT 'United States',
    currency TEXT DEFAULT 'USD',
    language_locale TEXT DEFAULT 'en-US',
    updated_at TEXT
  );

  CREATE TABLE IF NOT EXISTS youtube_auth (
    id TEXT PRIMARY KEY,
    client_id TEXT,
    client_secret TEXT,
    access_token TEXT,
    refresh_token TEXT,
    scope TEXT,
    token_type TEXT,
    expiry_date INTEGER,
    channel_id TEXT,
    channel_title TEXT,
    channel_thumbnail TEXT,
    updated_at TEXT
  );

  CREATE TABLE IF NOT EXISTS upload_ledger (
    id TEXT PRIMARY KEY,
    project_slug TEXT,
    youtube_video_id TEXT,
    title TEXT,
    privacy_status TEXT,
    status TEXT,
    error_message TEXT,
    bytes_uploaded INTEGER DEFAULT 0,
    total_bytes INTEGER DEFAULT 0,
    youtube_url TEXT,
    scheduled_publish_time TEXT,
    scheduling_timezone TEXT,
    scheduling_confirmed_at TEXT,
    created_at TEXT,
    updated_at TEXT
  );

  CREATE TABLE IF NOT EXISTS activity_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_type TEXT,
    project_slug TEXT,
    title TEXT,
    description TEXT,
    created_at TEXT
  );

  CREATE TABLE IF NOT EXISTS youtube_videos (
    video_id TEXT PRIMARY KEY,
    channel_id TEXT,
    title TEXT,
    description TEXT,
    tags TEXT,
    category_id TEXT DEFAULT '27',
    default_language TEXT DEFAULT 'en',
    default_audio_language TEXT,
    published_at TEXT,
    thumbnail_url TEXT,
    thumbnails_json TEXT,
    duration TEXT,
    duration_seconds REAL DEFAULT 0,
    dimension TEXT DEFAULT '2d',
    definition TEXT DEFAULT 'hd',
    caption TEXT DEFAULT 'false',
    licensed_content INTEGER DEFAULT 0,
    privacy_status TEXT DEFAULT 'private',
    upload_status TEXT DEFAULT 'processed',
    publish_at TEXT,
    view_count INTEGER DEFAULT 0,
    like_count INTEGER DEFAULT 0,
    comment_count INTEGER DEFAULT 0,
    local_project_slug TEXT,
    is_channel_only INTEGER DEFAULT 1,
    is_deleted INTEGER DEFAULT 0,
    etag TEXT,
    synced_at TEXT,
    created_at TEXT,
    updated_at TEXT
  );

  CREATE TABLE IF NOT EXISTS youtube_sync_state (
    id TEXT PRIMARY KEY,
    channel_id TEXT,
    channel_title TEXT,
    channel_custom_url TEXT,
    channel_thumbnail TEXT,
    subscriber_count TEXT,
    total_views TEXT,
    total_videos INTEGER DEFAULT 0,
    last_synced_at TEXT,
    total_videos_synced INTEGER DEFAULT 0,
    status TEXT DEFAULT 'idle',
    error_message TEXT,
    updated_at TEXT
  );

  CREATE TABLE IF NOT EXISTS youtube_playlists (
    playlist_id TEXT PRIMARY KEY,
    channel_id TEXT,
    title TEXT,
    description TEXT,
    privacy_status TEXT DEFAULT 'public',
    item_count INTEGER DEFAULT 0,
    thumbnail_url TEXT,
    published_at TEXT,
    synced_at TEXT,
    updated_at TEXT
  );

  CREATE TABLE IF NOT EXISTS youtube_playlist_items (
    id TEXT PRIMARY KEY,
    playlist_id TEXT,
    video_id TEXT,
    title TEXT,
    description TEXT,
    thumbnail_url TEXT,
    position INTEGER DEFAULT 0,
    video_published_at TEXT,
    synced_at TEXT
  );

  CREATE TABLE IF NOT EXISTS youtube_audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    video_id TEXT,
    operation_type TEXT,
    previous_state TEXT,
    requested_state TEXT,
    resulting_state TEXT,
    status TEXT,
    error_message TEXT,
    details TEXT,
    created_at TEXT
  );

  CREATE TABLE IF NOT EXISTS elevenlabs_config (
    id TEXT PRIMARY KEY DEFAULT 'default',
    api_key TEXT,
    default_voice_id TEXT DEFAULT 'PmelHiOxd6s1PUEdOmwF',
    default_voice_name TEXT DEFAULT 'Buster - Conversational, Original Eric',
    default_model_id TEXT DEFAULT 'eleven_multilingual_v2',
    stability REAL DEFAULT 0.5,
    similarity_boost REAL DEFAULT 0.75,
    style REAL DEFAULT 0.0,
    use_speaker_boost INTEGER DEFAULT 1,
    speed REAL DEFAULT 1.0,
    creative_style TEXT DEFAULT 'warm_educational',
    output_format TEXT DEFAULT 'mp3_44100_128',
    subscription_tier TEXT,
    character_count INTEGER DEFAULT 0,
    character_limit INTEGER DEFAULT 0,
    status TEXT DEFAULT 'unconfigured',
    last_verified_at TEXT,
    updated_at TEXT
  );

  CREATE TABLE IF NOT EXISTS voiceover_generations (
    id TEXT PRIMARY KEY,
    project_slug TEXT,
    voice_id TEXT,
    voice_name TEXT,
    model_id TEXT,
    script_hash TEXT,
    character_count INTEGER DEFAULT 0,
    duration_seconds REAL DEFAULT 0,
    audio_file_path TEXT,
    alignment_file_path TEXT,
    status TEXT DEFAULT 'success',
    error_message TEXT,
    created_at TEXT
  );

  CREATE TABLE IF NOT EXISTS series (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    canonical_title TEXT NOT NULL,
    description TEXT DEFAULT '',
    general_topic TEXT DEFAULT '',
    target_audience TEXT DEFAULT '',
    language TEXT DEFAULT 'en',
    language_locale TEXT DEFAULT 'en-US',
    target_market TEXT DEFAULT 'United States',
    currency TEXT DEFAULT 'USD',
    localization_profile TEXT DEFAULT 'usa',
    status TEXT NOT NULL DEFAULT 'active',
    produced_count INTEGER NOT NULL DEFAULT 0,
    next_part_number INTEGER NOT NULL DEFAULT 1,
    youtube_playlist_id TEXT,
    visual_identity_notes TEXT DEFAULT '',
    narrative_identity_notes TEXT DEFAULT '',
    educational_roadmap_json TEXT DEFAULT '[]',
    manifest_hash TEXT,
    manifest_synced_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS series_episodes (
    id TEXT PRIMARY KEY,
    series_id TEXT NOT NULL REFERENCES series(id) ON DELETE RESTRICT,
    part_number INTEGER NOT NULL,
    project_slug TEXT UNIQUE,
    episode_title TEXT NOT NULL,
    central_topic TEXT DEFAULT '',
    unique_angle TEXT DEFAULT '',
    hook TEXT DEFAULT '',
    main_takeaway TEXT DEFAULT '',
    topics_covered_json TEXT DEFAULT '[]',
    episode_summary TEXT DEFAULT '',
    project_dir TEXT,
    script_path TEXT,
    storyboard_path TEXT,
    retention_map_path TEXT,
    research_records_json TEXT DEFAULT '[]',
    calculations_path TEXT,
    voiceover_path TEXT,
    voice_id TEXT,
    voice_model TEXT,
    final_video_path TEXT,
    youtube_metadata_path TEXT,
    youtube_video_id TEXT,
    youtube_status TEXT DEFAULT 'not_uploaded',
    youtube_playlist_id TEXT,
    status TEXT NOT NULL DEFAULT 'planned',
    qc_passed INTEGER NOT NULL DEFAULT 0,
    last_error TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    completed_at TEXT,
    UNIQUE(series_id, part_number)
  );

  CREATE TABLE IF NOT EXISTS series_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    series_id TEXT,
    episode_id TEXT,
    event_type TEXT NOT NULL,
    details_json TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS youtube_oauth_apps (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    client_id TEXT NOT NULL,
    client_secret TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS channels (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    niche TEXT DEFAULT 'general',
    accent_color TEXT DEFAULT '#085B3A',
    description TEXT DEFAULT '',
    target_audience TEXT DEFAULT '',
    localization_profile TEXT DEFAULT 'usa',
    default_category_id TEXT DEFAULT '27',
    default_hashtags_json TEXT DEFAULT '[]',
    default_tags_json TEXT DEFAULT '[]',
    disclaimer_text TEXT DEFAULT '',
    default_sources_label TEXT DEFAULT '',
    tts_provider TEXT DEFAULT 'gemini-tts',
    tts_model TEXT DEFAULT 'gemini-3.8-flash-tts',
    tts_voice_id TEXT DEFAULT 'en-us-mako',
    tts_voice_name TEXT DEFAULT 'Mako — Energetic and colorful, Low pitch',
    tts_style TEXT DEFAULT 'Intense dramatic',
    tts_temperature REAL,
    tts_language TEXT DEFAULT 'en-US',
    voice_preset_id TEXT,
    brand_theme_json TEXT DEFAULT '{}',
    default_publish_time TEXT DEFAULT '00:00',
    default_timezone TEXT DEFAULT 'America/New_York',
    oauth_app_id TEXT DEFAULT 'default',
    youtube_channel_id TEXT,
    is_default INTEGER DEFAULT 0,
    status TEXT DEFAULT 'active',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS app_state (
    key TEXT PRIMARY KEY,
    value_json TEXT,
    updated_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_yt_videos_privacy ON youtube_videos(privacy_status);
  CREATE INDEX IF NOT EXISTS idx_yt_videos_slug ON youtube_videos(local_project_slug);
  CREATE INDEX IF NOT EXISTS idx_yt_videos_published ON youtube_videos(published_at DESC);
  CREATE INDEX IF NOT EXISTS idx_yt_audit_video ON youtube_audit_log(video_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_yt_playlist_items ON youtube_playlist_items(playlist_id, position ASC);
  CREATE INDEX IF NOT EXISTS idx_vo_generations_slug ON voiceover_generations(project_slug, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_series_status ON series(status, updated_at DESC);
  CREATE INDEX IF NOT EXISTS idx_series_ep_series_part ON series_episodes(series_id, part_number ASC);
  CREATE INDEX IF NOT EXISTS idx_series_ep_slug ON series_episodes(project_slug);
  CREATE INDEX IF NOT EXISTS idx_series_events_series ON series_events(series_id, id DESC);
  CREATE INDEX IF NOT EXISTS idx_channels_default ON channels(is_default DESC, created_at ASC);
`);

// Apply non-destructive migrations for existing tables
function applyMigrations() {
  const tryAddCol = (table, colDef) => {
    try {
      db.exec(`ALTER TABLE ${table} ADD COLUMN ${colDef}`);
    } catch (_) {
      // Column already exists or syntax ignored
    }
  };

  tryAddCol('project_meta', "metadata_status TEXT DEFAULT 'draft'");
  tryAddCol('project_meta', "ai_metadata_raw TEXT");
  tryAddCol('project_meta', "scheduling_timezone TEXT DEFAULT 'America/New_York'");
  tryAddCol('project_meta', "youtube_published_at TEXT");
  tryAddCol('project_meta', "youtube_status TEXT DEFAULT 'not_uploaded'");
  tryAddCol('project_meta', "is_approved INTEGER DEFAULT 0");
  tryAddCol('project_meta', "is_edited INTEGER DEFAULT 0");
  tryAddCol('project_meta', "series_id TEXT");
  tryAddCol('project_meta', "episode_id TEXT");
  tryAddCol('project_meta', "part_number INTEGER");
  tryAddCol('project_meta', "localization_profile TEXT DEFAULT 'usa'");
  tryAddCol('project_meta', "target_market TEXT DEFAULT 'United States'");
  tryAddCol('project_meta', "currency TEXT DEFAULT 'USD'");
  tryAddCol('project_meta', "language_locale TEXT DEFAULT 'en-US'");
  tryAddCol('project_meta', "channel_key TEXT DEFAULT 'anymyn-finance'");

  tryAddCol('series', "language_locale TEXT DEFAULT 'en-US'");
  tryAddCol('series', "target_market TEXT DEFAULT 'United States'");
  tryAddCol('series', "currency TEXT DEFAULT 'USD'");
  tryAddCol('series', "localization_profile TEXT DEFAULT 'usa'");
  tryAddCol('series', "channel_key TEXT DEFAULT 'anymyn-finance'");

  tryAddCol('upload_ledger', "scheduled_publish_time TEXT");
  tryAddCol('upload_ledger', "scheduling_timezone TEXT");
  tryAddCol('upload_ledger', "scheduling_confirmed_at TEXT");
  tryAddCol('upload_ledger', "channel_key TEXT DEFAULT 'anymyn-finance'");

  tryAddCol('youtube_videos', "channel_key TEXT");
  tryAddCol('youtube_playlists', "channel_key TEXT");
  tryAddCol('youtube_auth', "oauth_app_id TEXT DEFAULT 'default'");
  tryAddCol('youtube_auth', "channel_key TEXT");
  tryAddCol('youtube_sync_state', "channel_key TEXT");

  // Seed default ANYMYN Finance channel & migrate existing OAuth app cleanly
  const now = new Date().toISOString();
  const chCount = db.prepare('SELECT COUNT(*) as c FROM channels').get()?.c || 0;
  const legacyAuth = db.prepare("SELECT * FROM youtube_auth WHERE id = 'default'").get();
  if (chCount === 0) {
    db.prepare(`
      INSERT INTO channels (
        id, name, niche, accent_color, description, target_audience,
        localization_profile, default_category_id, default_hashtags_json, default_tags_json,
        disclaimer_text, default_sources_label,
        tts_provider, tts_model, tts_voice_id, tts_voice_name, tts_style, tts_temperature, tts_language,
        voice_preset_id, brand_theme_json, default_publish_time, default_timezone,
        oauth_app_id, youtube_channel_id, is_default, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'anymyn-finance',
      'ANYMYN Finance',
      'finance',
      '#085B3A',
      'Personal finance, behavioral economics, and wealth systems explained clearly.',
      'Curious general learners with zero assumed financial background',
      'usa',
      '27',
      JSON.stringify(['#PersonalFinance', '#MoneyManagement', '#FinancialLiteracy', '#ANYMYN']),
      JSON.stringify(['personal finance', 'financial literacy', 'money management']),
      'This video is produced for educational and informational purposes only. It does not constitute individual financial, investment, or tax advice.',
      'Official Economic and Financial Data Archives',
      'gemini-tts',
      'gemini-3.8-flash-tts',
      'en-us-koda',
      'Koda — Direct and helpful, Medium-low pitch',
      'Speak in a warm, grounded, and conversational style—like a sharp creator talking directly to the viewer, not a slow TV commercial. Keep a brisk, tight, continuous pace with almost zero pause between sentences. Roll straight through periods and commas to keep the energy high and snappy for a short-form video.',
      null,
      'en-US',
      'koda_finance',
      JSON.stringify({ accentBg: '#085B3A', accentText: '#FFFFFF', accentSecondary: '#C8E6D9', highlightColor: '#22A06B' }),
      '00:00',
      DEFAULT_SCHEDULE_TIMEZONE,
      'default',
      legacyAuth?.channel_id || null,
      1,
      'active',
      now,
      now
    );
  }

  if (legacyAuth && legacyAuth.client_id && legacyAuth.client_secret) {
    const existingApp = db.prepare("SELECT id FROM youtube_oauth_apps WHERE id = 'default'").get();
    if (!existingApp) {
      db.prepare(`
        INSERT INTO youtube_oauth_apps (id, label, client_id, client_secret, created_at, updated_at)
        VALUES ('default', 'Default OAuth App', ?, ?, ?, ?)
      `).run(legacyAuth.client_id, legacyAuth.client_secret, now, now);
    }
    if (!legacyAuth.channel_key) {
      db.prepare("UPDATE youtube_auth SET channel_key = 'anymyn-finance' WHERE id = 'default'").run();
    }
  }

  try {
    db.prepare("UPDATE project_meta SET channel_key = 'anymyn-finance' WHERE channel_key IS NULL OR channel_key = ''").run();
    db.prepare("UPDATE series SET channel_key = 'anymyn-finance' WHERE channel_key IS NULL OR channel_key = ''").run();
    db.prepare("UPDATE upload_ledger SET channel_key = 'anymyn-finance' WHERE channel_key IS NULL OR channel_key = ''").run();
  } catch (_) {}
}
applyMigrations();

const YouTubeOAuthApps = {
  getAll() {
    return db.prepare('SELECT id, label, client_id, created_at, updated_at FROM youtube_oauth_apps ORDER BY created_at ASC').all() || [];
  },
  get(id = 'default') {
    if (!id) return null;
    return db.prepare('SELECT * FROM youtube_oauth_apps WHERE id = ?').get(id) || null;
  },
  save({ id, label, clientId, clientSecret }) {
    if (!clientId || !clientSecret) {
      throw new Error('Both clientId and clientSecret are required');
    }
    const now = new Date().toISOString();
    const appId = id || `app_${Date.now().toString(36)}`;
    const existing = this.get(appId);
    const cleanLabel = (label || (appId === 'default' ? 'Default OAuth App' : `OAuth App (${String(clientId).slice(0, 12)}...)`)).trim();
    db.prepare(`
      INSERT OR REPLACE INTO youtube_oauth_apps (id, label, client_id, client_secret, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      appId,
      cleanLabel,
      String(clientId).trim(),
      String(clientSecret).trim(),
      existing?.created_at || now,
      now
    );
    return this.get(appId);
  },
  delete(id) {
    if (id === 'default') {
      throw new Error('Cannot delete the default OAuth app slot.');
    }
    db.prepare('DELETE FROM youtube_oauth_apps WHERE id = ?').run(id);
  }
};

const ChannelsDAO = {
  getAll({ status = 'all' } = {}) {
    if (status && status !== 'all') {
      return db.prepare('SELECT * FROM channels WHERE status = ? ORDER BY is_default DESC, created_at ASC').all(status) || [];
    }
    return db.prepare('SELECT * FROM channels ORDER BY is_default DESC, created_at ASC').all() || [];
  },
  get(id) {
    if (!id) return null;
    return db.prepare('SELECT * FROM channels WHERE id = ?').get(id) || null;
  },
  getDefault() {
    return (
      db.prepare('SELECT * FROM channels WHERE is_default = 1 LIMIT 1').get() ||
      db.prepare('SELECT * FROM channels ORDER BY created_at ASC LIMIT 1').get() ||
      null
    );
  },
  getByYouTubeChannelId(ytChannelId) {
    if (!ytChannelId) return null;
    return db.prepare('SELECT * FROM channels WHERE youtube_channel_id = ?').get(ytChannelId) || null;
  },
  upsert(data) {
    const now = new Date().toISOString();
    const id = String(data.id || '')
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (!id) {
      throw new Error('Channel id/slug is required');
    }
    const existing = this.get(id) || {};
    const merged = { ...existing, ...data, id, updated_at: now };
    if (!existing.created_at) merged.created_at = now;

    if (merged.is_default) {
      db.prepare('UPDATE channels SET is_default = 0 WHERE id != ?').run(id);
    }

    const hashtagsJson = typeof merged.default_hashtags_json === 'string'
      ? merged.default_hashtags_json
      : JSON.stringify(merged.default_hashtags || []);
    const tagsJson = typeof merged.default_tags_json === 'string'
      ? merged.default_tags_json
      : JSON.stringify(merged.default_tags || []);
    const brandThemeJson = typeof merged.brand_theme_json === 'string'
      ? merged.brand_theme_json
      : JSON.stringify(merged.brand_theme || {});

    db.prepare(`
      INSERT OR REPLACE INTO channels (
        id, name, niche, accent_color, description, target_audience,
        localization_profile, default_category_id, default_hashtags_json, default_tags_json,
        disclaimer_text, default_sources_label,
        tts_provider, tts_model, tts_voice_id, tts_voice_name, tts_style, tts_temperature, tts_language,
        voice_preset_id, brand_theme_json, default_publish_time, default_timezone,
        oauth_app_id, youtube_channel_id, is_default, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      merged.name || id,
      merged.niche || 'general',
      merged.accent_color || '#085B3A',
      merged.description || '',
      merged.target_audience || '',
      merged.localization_profile || 'usa',
      merged.default_category_id || '27',
      hashtagsJson,
      tagsJson,
      merged.disclaimer_text || '',
      merged.default_sources_label || '',
      merged.tts_provider || 'gemini-tts',
      merged.tts_model || 'gemini-3.8-flash-tts',
      merged.tts_voice_id || 'en-us-mako',
      merged.tts_voice_name || 'Mako — Energetic and colorful, Low pitch',
      merged.tts_style !== undefined && merged.tts_style !== null ? merged.tts_style : 'Intense dramatic',
      merged.tts_temperature !== undefined && merged.tts_temperature !== null && merged.tts_temperature !== ''
        ? Number(merged.tts_temperature)
        : null,
      merged.tts_language || 'en-US',
      merged.voice_preset_id || null,
      brandThemeJson,
      merged.default_publish_time || '00:00',
      merged.default_timezone || DEFAULT_SCHEDULE_TIMEZONE,
      merged.oauth_app_id || 'default',
      merged.youtube_channel_id || null,
      merged.is_default ? 1 : 0,
      merged.status || 'active',
      merged.created_at,
      now
    );
    return this.get(id);
  },
  delete(id) {
    const ch = this.get(id);
    if (!ch) return false;
    if (ch.is_default) {
      throw new Error('Cannot delete the default channel.');
    }
    db.prepare('DELETE FROM channels WHERE id = ?').run(id);
    return true;
  }
};

const AppStateDAO = {
  get(key) {
    const row = db.prepare('SELECT value_json FROM app_state WHERE key = ?').get(key);
    if (!row || !row.value_json) return null;
    try {
      return JSON.parse(row.value_json);
    } catch (_) {
      return null;
    }
  },
  set(key, value) {
    const now = new Date().toISOString();
    db.prepare(`
      INSERT OR REPLACE INTO app_state (key, value_json, updated_at)
      VALUES (?, ?, ?)
    `).run(key, JSON.stringify(value), now);
    return value;
  },
  getAll() {
    const rows = db.prepare('SELECT key, value_json FROM app_state').all() || [];
    const out = {};
    for (const r of rows) {
      try {
        out[r.key] = JSON.parse(r.value_json);
      } catch (_) {}
    }
    return out;
  }
};

const ProjectMeta = {
  get(slug) {
    const stmt = db.prepare('SELECT * FROM project_meta WHERE slug = ?');
    return stmt.get(slug) || null;
  },
  getAll() {
    const stmt = db.prepare('SELECT * FROM project_meta ORDER BY updated_at DESC');
    return stmt.all() || [];
  },
  save(slug, data) {
    const now = new Date().toISOString();
    const existing = this.get(slug) || {};
    const merged = { ...existing, ...data, updated_at: now };
    
    const stmt = db.prepare(`
      INSERT OR REPLACE INTO project_meta (
        slug, title, youtube_title, youtube_description, tags,
        category_id, default_language, privacy_status,
        scheduled_publish_time, is_synthetic_media, custom_thumbnail_path,
        notes, metadata_status, ai_metadata_raw, scheduling_timezone,
        youtube_published_at, youtube_status, is_approved, is_edited,
        series_id, episode_id, part_number,
        localization_profile, target_market, currency, language_locale,
        channel_key, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      slug,
      merged.title || slug,
      merged.youtube_title || '',
      merged.youtube_description || '',
      merged.tags || '',
      merged.category_id || '27', // 27 = Education in YouTube categories
      merged.default_language || 'en',
      merged.privacy_status || 'private', // NON-NEGOTIABLE SAFETY: default private
      merged.scheduled_publish_time || null,
      merged.is_synthetic_media ? 1 : 0,
      merged.custom_thumbnail_path || null,
      merged.notes || '',
      merged.metadata_status || 'draft',
      merged.ai_metadata_raw || null,
      merged.scheduling_timezone || DEFAULT_SCHEDULE_TIMEZONE,
      merged.youtube_published_at || null,
      merged.youtube_status || 'not_uploaded',
      merged.is_approved ? 1 : 0,
      merged.is_edited ? 1 : 0,
      merged.series_id || null,
      merged.episode_id || null,
      merged.part_number !== undefined && merged.part_number !== null ? Number(merged.part_number) : null,
      merged.localization_profile || 'usa',
      merged.target_market || 'United States',
      merged.currency || 'USD',
      merged.language_locale || 'en-US',
      merged.channel_key || 'anymyn-finance',
      now
    );

    return this.get(slug);
  }
};

const YouTubeAuth = {
  get(channelKey = null) {
    if (channelKey && channelKey !== 'all') {
      const exact = db.prepare(`
        SELECT * FROM youtube_auth
        WHERE id = ? OR channel_key = ? OR channel_id = ?
        ORDER BY (access_token IS NOT NULL OR refresh_token IS NOT NULL) DESC,
                 updated_at DESC,
                 (id = ?) DESC
        LIMIT 1
      `).get(channelKey, channelKey, channelKey, channelKey);
      if (exact) return exact;
      const ch = ChannelsDAO.get(channelKey);
      if (ch && ch.is_default) {
        return db.prepare("SELECT * FROM youtube_auth WHERE id = 'default'").get() || null;
      }
      return null;
    }
    return (
      db.prepare("SELECT * FROM youtube_auth WHERE id = 'default'").get() ||
      db.prepare("SELECT * FROM youtube_auth WHERE access_token IS NOT NULL OR refresh_token IS NOT NULL ORDER BY updated_at DESC LIMIT 1").get() ||
      db.prepare('SELECT * FROM youtube_auth ORDER BY updated_at DESC LIMIT 1').get() ||
      null
    );
  },
  getAll() {
    return db.prepare('SELECT * FROM youtube_auth ORDER BY updated_at DESC').all() || [];
  },
  saveCredentials(arg1, arg2, options = {}) {
    const clientId = typeof arg1 === 'object' && arg1 !== null ? arg1.clientId : arg1;
    const clientSecret = typeof arg1 === 'object' && arg1 !== null ? arg1.clientSecret : arg2;
    const opts = (typeof arg1 === 'object' && arg1 !== null) ? arg1 : options;
    if (!clientId || !clientSecret) {
      throw new Error('Both clientId and clientSecret are required');
    }
    const now = new Date().toISOString();
    const oauthAppId = opts.oauthAppId || 'default';
    const targetRowId = opts.channelKey || 'default';

    YouTubeOAuthApps.save({
      id: oauthAppId,
      label: opts.label || (oauthAppId === 'default' ? 'Default OAuth App' : undefined),
      clientId,
      clientSecret
    });

    const existing = this.get(targetRowId) || {};
    const stmt = db.prepare(`
      INSERT OR REPLACE INTO youtube_auth (
        id, client_id, client_secret, access_token, refresh_token,
        scope, token_type, expiry_date, channel_id, channel_title,
        channel_thumbnail, oauth_app_id, channel_key, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      targetRowId,
      String(clientId).trim(),
      String(clientSecret).trim(),
      existing.access_token || null,
      existing.refresh_token || null,
      existing.scope || null,
      existing.token_type || null,
      existing.expiry_date || null,
      existing.channel_id || null,
      existing.channel_title || null,
      existing.channel_thumbnail || null,
      oauthAppId,
      opts.channelKey || existing.channel_key || (targetRowId === 'default' ? 'anymyn-finance' : targetRowId),
      now
    );
    return this.get(targetRowId);
  },
  saveTokens(tokens, channelInfo = {}, channelKey = null, oauthAppId = null) {
    const now = new Date().toISOString();
    const defCh = ChannelsDAO.getDefault();
    const resolvedChannelKey = channelKey || (defCh ? defCh.id : 'anymyn-finance');
    // Preserve 'default' row id when authenticating the default channel or legacy single-channel calls
    const isDefaultCall = !channelKey || channelKey === 'default' || (defCh && channelKey === defCh.id);
    const targetRowId = isDefaultCall
      ? (db.prepare('SELECT id FROM youtube_auth WHERE id = ?').get(resolvedChannelKey)?.id || 'default')
      : resolvedChannelKey;

    const existing = this.get(targetRowId) || {};
    const resolvedAppId = oauthAppId || existing.oauth_app_id || 'default';
    const appCreds = YouTubeOAuthApps.get(resolvedAppId) || YouTubeOAuthApps.get('default');

    const stmt = db.prepare(`
      INSERT OR REPLACE INTO youtube_auth (
        id, client_id, client_secret, access_token, refresh_token,
        scope, token_type, expiry_date, channel_id, channel_title,
        channel_thumbnail, oauth_app_id, channel_key, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      targetRowId,
      existing.client_id || appCreds?.client_id || null,
      existing.client_secret || appCreds?.client_secret || null,
      tokens.access_token || existing.access_token || null,
      tokens.refresh_token || existing.refresh_token || null,
      tokens.scope || existing.scope || null,
      tokens.token_type || existing.token_type || null,
      tokens.expiry_date || existing.expiry_date || null,
      channelInfo.id || existing.channel_id || null,
      channelInfo.title || existing.channel_title || null,
      channelInfo.thumbnail || existing.channel_thumbnail || null,
      resolvedAppId,
      resolvedChannelKey,
      now
    );

    // Prevent legacy duplicate rows (e.g. id='default' alongside id='anymyn-finance') from shadowing fresh tokens
    db.prepare('DELETE FROM youtube_auth WHERE id != ? AND channel_key = ?').run(targetRowId, resolvedChannelKey);

    if (channelInfo.id) {
      const ch = ChannelsDAO.get(resolvedChannelKey);
      if (ch) {
        db.prepare('UPDATE channels SET youtube_channel_id = ?, oauth_app_id = ?, updated_at = ? WHERE id = ?')
          .run(channelInfo.id, resolvedAppId, now, resolvedChannelKey);
      }
    }

    return this.get(targetRowId);
  },
  disconnect(channelKey = null) {
    const existing = this.get(channelKey);
    if (!existing) return;
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      UPDATE youtube_auth SET
        access_token = NULL,
        refresh_token = NULL,
        scope = NULL,
        token_type = NULL,
        expiry_date = NULL,
        channel_id = NULL,
        channel_title = NULL,
        channel_thumbnail = NULL,
        updated_at = ?
      WHERE id = ? OR channel_key = ?
    `);
    stmt.run(now, existing.id, existing.channel_key || existing.id);
    if (existing.channel_key) {
      db.prepare('UPDATE channels SET youtube_channel_id = NULL, updated_at = ? WHERE id = ?')
        .run(now, existing.channel_key);
    }
  }
};

const UploadLedger = {
  create(data) {
    const id = data.id || `up_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      INSERT INTO upload_ledger (
        id, project_slug, youtube_video_id, title, privacy_status,
        status, error_message, bytes_uploaded, total_bytes, youtube_url,
        scheduled_publish_time, scheduling_timezone, scheduling_confirmed_at,
        channel_key, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      id,
      data.project_slug,
      data.youtube_video_id || null,
      data.title || '',
      data.privacy_status || 'private',
      data.status || 'pending',
      data.error_message || null,
      data.bytes_uploaded || 0,
      data.total_bytes || 0,
      data.youtube_url || null,
      data.scheduled_publish_time || null,
      data.scheduling_timezone || null,
      data.scheduling_confirmed_at || null,
      data.channel_key || 'anymyn-finance',
      now,
      now
    );
    return this.get(id);
  },
  get(id) {
    const stmt = db.prepare('SELECT * FROM upload_ledger WHERE id = ?');
    return stmt.get(id) || null;
  },
  getByProject(slug) {
    const stmt = db.prepare('SELECT * FROM upload_ledger WHERE project_slug = ? ORDER BY created_at DESC');
    return stmt.all(slug) || [];
  },
  getAll({ channelKey = null } = {}) {
    if (channelKey && channelKey !== 'all') {
      return db.prepare('SELECT * FROM upload_ledger WHERE channel_key = ? ORDER BY created_at DESC').all(channelKey) || [];
    }
    const stmt = db.prepare('SELECT * FROM upload_ledger ORDER BY created_at DESC');
    return stmt.all() || [];
  },
  getScheduled({ channelKey = null } = {}) {
    if (channelKey && channelKey !== 'all') {
      return db.prepare(`
        SELECT * FROM upload_ledger 
        WHERE scheduled_publish_time IS NOT NULL 
          AND status IN ('scheduled', 'processing', 'uploading', 'success')
          AND channel_key = ?
        ORDER BY scheduled_publish_time ASC
      `).all(channelKey) || [];
    }
    const stmt = db.prepare(`
      SELECT * FROM upload_ledger 
      WHERE scheduled_publish_time IS NOT NULL 
        AND status IN ('scheduled', 'processing', 'uploading', 'success')
      ORDER BY scheduled_publish_time ASC
    `);
    return stmt.all() || [];
  },
  update(id, data) {
    const existing = this.get(id);
    if (!existing) return null;
    const now = new Date().toISOString();
    const merged = { ...existing, ...data, updated_at: now };
    const stmt = db.prepare(`
      UPDATE upload_ledger SET
        youtube_video_id = ?,
        title = ?,
        privacy_status = ?,
        status = ?,
        error_message = ?,
        bytes_uploaded = ?,
        total_bytes = ?,
        youtube_url = ?,
        scheduled_publish_time = ?,
        scheduling_timezone = ?,
        scheduling_confirmed_at = ?,
        updated_at = ?
      WHERE id = ?
    `);
    stmt.run(
      merged.youtube_video_id,
      merged.title,
      merged.privacy_status,
      merged.status,
      merged.error_message,
      merged.bytes_uploaded,
      merged.total_bytes,
      merged.youtube_url,
      merged.scheduled_publish_time || null,
      merged.scheduling_timezone || null,
      merged.scheduling_confirmed_at || null,
      now,
      id
    );
    return this.get(id);
  }
};

const ActivityLog = {
  add(eventType, projectSlug, title, description) {
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      INSERT INTO activity_log (event_type, project_slug, title, description, created_at)
      VALUES (?, ?, ?, ?, ?)
    `);
    stmt.run(eventType, projectSlug || null, title, description, now);
  },
  getRecent(limit = 20) {
    const stmt = db.prepare('SELECT * FROM activity_log ORDER BY id DESC LIMIT ?');
    return stmt.all(limit) || [];
  }
};

const YouTubeVideos = {
  get(videoId) {
    const stmt = db.prepare('SELECT * FROM youtube_videos WHERE video_id = ?');
    return stmt.get(videoId) || null;
  },
  getBySlug(slug) {
    const stmt = db.prepare('SELECT * FROM youtube_videos WHERE local_project_slug = ? AND is_deleted = 0');
    return stmt.get(slug) || null;
  },
  getAll({ privacyStatus = 'all', source = 'all', search = '', channelId = null, channelKey = null, limit = 200, offset = 0 } = {}) {
    let sql = 'SELECT * FROM youtube_videos WHERE is_deleted = 0';
    const params = [];

    if (channelId && channelId !== 'all') {
      sql += ' AND channel_id = ?';
      params.push(channelId);
    } else if (channelKey && channelKey !== 'all') {
      const ch = ChannelsDAO.get(channelKey);
      if (ch && ch.youtube_channel_id) {
        sql += ' AND (channel_key = ? OR channel_id = ?)';
        params.push(channelKey, ch.youtube_channel_id);
      } else {
        sql += ' AND channel_key = ?';
        params.push(channelKey);
      }
    }

    if (privacyStatus && privacyStatus !== 'all') {
      if (privacyStatus === 'scheduled') {
        sql += " AND (privacy_status = 'scheduled' OR (publish_at IS NOT NULL AND publish_at != ''))";
      } else {
        sql += ' AND privacy_status = ?';
        params.push(privacyStatus.toLowerCase());
      }
    }

    if (source === 'local') {
      sql += ' AND is_channel_only = 0';
    } else if (source === 'channel_only') {
      sql += ' AND is_channel_only = 1';
    }

    if (search && search.trim()) {
      const q = `%${search.trim().toLowerCase()}%`;
      sql += ' AND (LOWER(title) LIKE ? OR LOWER(description) LIKE ? OR video_id LIKE ?)';
      params.push(q, q, q);
    }

    sql += ' ORDER BY published_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const stmt = db.prepare(sql);
    return stmt.all(...params) || [];
  },
  getCount({ privacyStatus = 'all', source = 'all', search = '', channelId = null, channelKey = null } = {}) {
    let sql = 'SELECT COUNT(*) as count FROM youtube_videos WHERE is_deleted = 0';
    const params = [];

    if (channelId && channelId !== 'all') {
      sql += ' AND channel_id = ?';
      params.push(channelId);
    } else if (channelKey && channelKey !== 'all') {
      const ch = ChannelsDAO.get(channelKey);
      if (ch && ch.youtube_channel_id) {
        sql += ' AND (channel_key = ? OR channel_id = ?)';
        params.push(channelKey, ch.youtube_channel_id);
      } else {
        sql += ' AND channel_key = ?';
        params.push(channelKey);
      }
    }

    if (privacyStatus && privacyStatus !== 'all') {
      if (privacyStatus === 'scheduled') {
        sql += " AND (privacy_status = 'scheduled' OR (publish_at IS NOT NULL AND publish_at != ''))";
      } else {
        sql += ' AND privacy_status = ?';
        params.push(privacyStatus.toLowerCase());
      }
    }

    if (source === 'local') {
      sql += ' AND is_channel_only = 0';
    } else if (source === 'channel_only') {
      sql += ' AND is_channel_only = 1';
    }

    if (search && search.trim()) {
      const q = `%${search.trim().toLowerCase()}%`;
      sql += ' AND (LOWER(title) LIKE ? OR LOWER(description) LIKE ? OR video_id LIKE ?)';
      params.push(q, q, q);
    }

    const stmt = db.prepare(sql);
    const row = stmt.get(...params);
    return row ? row.count : 0;
  },
  getSummaryStats({ channelId = null, channelKey = null } = {}) {
    let whereExtra = '';
    const params = [];
    if (channelId && channelId !== 'all') {
      whereExtra = ' AND channel_id = ?';
      params.push(channelId);
    } else if (channelKey && channelKey !== 'all') {
      const ch = ChannelsDAO.get(channelKey);
      if (ch && ch.youtube_channel_id) {
        whereExtra = ' AND (channel_key = ? OR channel_id = ?)';
        params.push(channelKey, ch.youtube_channel_id);
      } else {
        whereExtra = ' AND channel_key = ?';
        params.push(channelKey);
      }
    }

    const total = db.prepare(`SELECT COUNT(*) as count FROM youtube_videos WHERE is_deleted = 0${whereExtra}`).get(...params)?.count || 0;
    const pub = db.prepare(`SELECT COUNT(*) as count FROM youtube_videos WHERE is_deleted = 0 AND privacy_status = 'public'${whereExtra}`).get(...params)?.count || 0;
    const unl = db.prepare(`SELECT COUNT(*) as count FROM youtube_videos WHERE is_deleted = 0 AND privacy_status = 'unlisted'${whereExtra}`).get(...params)?.count || 0;
    const priv = db.prepare(`SELECT COUNT(*) as count FROM youtube_videos WHERE is_deleted = 0 AND privacy_status = 'private' AND (publish_at IS NULL OR publish_at = '')${whereExtra}`).get(...params)?.count || 0;
    const sched = db.prepare(`SELECT COUNT(*) as count FROM youtube_videos WHERE is_deleted = 0 AND (privacy_status = 'scheduled' OR (publish_at IS NOT NULL AND publish_at != ''))${whereExtra}`).get(...params)?.count || 0;
    const agg = db.prepare(`SELECT SUM(view_count) as views, SUM(like_count) as likes, SUM(comment_count) as comments FROM youtube_videos WHERE is_deleted = 0${whereExtra}`).get(...params) || {};

    return {
      totalVideos: total,
      publicVideos: pub,
      unlistedVideos: unl,
      privateVideos: priv,
      scheduledVideos: sched,
      totalViews: agg.views || 0,
      totalLikes: agg.likes || 0,
      totalComments: agg.comments || 0
    };
  },
  upsert(data) {
    const now = new Date().toISOString();
    const existing = this.get(data.video_id) || {};
    const merged = { ...existing, ...data, updated_at: now };
    if (!existing.created_at) merged.created_at = now;

    const stmt = db.prepare(`
      INSERT OR REPLACE INTO youtube_videos (
        video_id, channel_id, title, description, tags, category_id,
        default_language, default_audio_language, published_at, thumbnail_url,
        thumbnails_json, duration, duration_seconds, dimension, definition,
        caption, licensed_content, privacy_status, upload_status, publish_at,
        view_count, like_count, comment_count, local_project_slug, is_channel_only,
        is_deleted, etag, synced_at, channel_key, created_at, updated_at
      ) VALUES (
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?
      )
    `);

    stmt.run(
      merged.video_id,
      merged.channel_id || null,
      merged.title || '',
      merged.description || '',
      typeof merged.tags === 'object' && merged.tags !== null ? JSON.stringify(merged.tags) : (merged.tags || ''),
      merged.category_id || '27',
      merged.default_language || 'en',
      merged.default_audio_language || null,
      merged.published_at || null,
      merged.thumbnail_url || null,
      typeof merged.thumbnails_json === 'object' && merged.thumbnails_json !== null ? JSON.stringify(merged.thumbnails_json) : (merged.thumbnails_json || null),
      merged.duration || null,
      Number(merged.duration_seconds || 0),
      merged.dimension || '2d',
      merged.definition || 'hd',
      merged.caption || 'false',
      merged.licensed_content ? 1 : 0,
      merged.privacy_status || 'private',
      merged.upload_status || 'processed',
      merged.publish_at || null,
      Number(merged.view_count || 0),
      Number(merged.like_count || 0),
      Number(merged.comment_count || 0),
      merged.local_project_slug || null,
      merged.is_channel_only ? 1 : 0,
      merged.is_deleted ? 1 : 0,
      merged.etag || null,
      merged.synced_at || now,
      merged.channel_key || null,
      merged.created_at,
      now
    );

    return this.get(merged.video_id);
  },
  updatePrivacy(videoId, privacyStatus, publishAt = null) {
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      UPDATE youtube_videos SET
        privacy_status = ?,
        publish_at = ?,
        updated_at = ?
      WHERE video_id = ?
    `);
    stmt.run(privacyStatus, publishAt, now, videoId);
    return this.get(videoId);
  },
  updateMetadata(videoId, { title, description, tags, categoryId, defaultLanguage }) {
    const now = new Date().toISOString();
    const existing = this.get(videoId);
    if (!existing) return null;

    const finalTags = typeof tags === 'object' && tags !== null ? JSON.stringify(tags) : (tags !== undefined ? tags : existing.tags);

    const stmt = db.prepare(`
      UPDATE youtube_videos SET
        title = ?,
        description = ?,
        tags = ?,
        category_id = ?,
        default_language = ?,
        updated_at = ?
      WHERE video_id = ?
    `);
    stmt.run(
      title !== undefined ? title : existing.title,
      description !== undefined ? description : existing.description,
      finalTags,
      categoryId !== undefined ? categoryId : existing.category_id,
      defaultLanguage !== undefined ? defaultLanguage : existing.default_language,
      now,
      videoId
    );
    return this.get(videoId);
  },
  updateThumbnail(videoId, thumbnailUrl, thumbnailsJson = null) {
    const now = new Date().toISOString();
    const jsonStr = typeof thumbnailsJson === 'object' && thumbnailsJson !== null ? JSON.stringify(thumbnailsJson) : thumbnailsJson;
    const stmt = db.prepare(`
      UPDATE youtube_videos SET
        thumbnail_url = ?,
        thumbnails_json = COALESCE(?, thumbnails_json),
        updated_at = ?
      WHERE video_id = ?
    `);
    stmt.run(thumbnailUrl, jsonStr, now, videoId);
    return this.get(videoId);
  },
  markDeleted(videoId) {
    const now = new Date().toISOString();
    const stmt = db.prepare(`UPDATE youtube_videos SET is_deleted = 1, updated_at = ? WHERE video_id = ?`);
    stmt.run(now, videoId);
  }
};

const YouTubeSyncState = {
  get(channelKeyOrId = null) {
    if (channelKeyOrId && channelKeyOrId !== 'all') {
      const ch = ChannelsDAO.get(channelKeyOrId);
      const ytChId = ch?.youtube_channel_id || channelKeyOrId;
      const byMatch = db.prepare('SELECT * FROM youtube_sync_state WHERE id = ? OR channel_id = ? OR channel_key = ? ORDER BY updated_at DESC LIMIT 1')
        .get(ytChId, ytChId, channelKeyOrId);
      if (byMatch) return byMatch;
      if (ch && ch.is_default) {
        return db.prepare("SELECT * FROM youtube_sync_state WHERE id = 'channel_sync'").get() || null;
      }
      return null;
    }
    return (
      db.prepare("SELECT * FROM youtube_sync_state WHERE id = 'channel_sync'").get() ||
      db.prepare('SELECT * FROM youtube_sync_state ORDER BY updated_at DESC LIMIT 1').get() ||
      null
    );
  },
  set(data, channelKeyOrId = null) {
    const now = new Date().toISOString();
    const targetChannelKey = data.channel_key || (channelKeyOrId && !String(channelKeyOrId).startsWith('UC') ? channelKeyOrId : null);
    const targetId = data.channel_id || (channelKeyOrId && String(channelKeyOrId).startsWith('UC') ? channelKeyOrId : null) || 'channel_sync';
    const existing = this.get(targetId) || this.get(targetChannelKey) || {};
    const merged = { ...existing, ...data, updated_at: now };

    const stmt = db.prepare(`
      INSERT OR REPLACE INTO youtube_sync_state (
        id, channel_id, channel_title, channel_custom_url, channel_thumbnail,
        subscriber_count, total_views, total_videos, last_synced_at,
        total_videos_synced, status, error_message, channel_key, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      targetId,
      merged.channel_id || null,
      merged.channel_title || null,
      merged.channel_custom_url || null,
      merged.channel_thumbnail || null,
      merged.subscriber_count !== undefined ? String(merged.subscriber_count) : null,
      merged.total_views !== undefined ? String(merged.total_views) : null,
      Number(merged.total_videos || 0),
      merged.last_synced_at || now,
      Number(merged.total_videos_synced || 0),
      merged.status || 'idle',
      merged.error_message || null,
      targetChannelKey || merged.channel_key || null,
      now
    );

    // Keep legacy 'channel_sync' updated for default channel callers
    const ch = targetChannelKey ? ChannelsDAO.get(targetChannelKey) : null;
    if (targetId !== 'channel_sync' && (!ch || ch.is_default)) {
      stmt.run(
        'channel_sync',
        merged.channel_id || null,
        merged.channel_title || null,
        merged.channel_custom_url || null,
        merged.channel_thumbnail || null,
        merged.subscriber_count !== undefined ? String(merged.subscriber_count) : null,
        merged.total_views !== undefined ? String(merged.total_views) : null,
        Number(merged.total_videos || 0),
        merged.last_synced_at || now,
        Number(merged.total_videos_synced || 0),
        merged.status || 'idle',
        merged.error_message || null,
        targetChannelKey || merged.channel_key || null,
        now
      );
    }

    return this.get(targetId);
  }
};

const YouTubePlaylists = {
  getAll({ channelId = null, channelKey = null } = {}) {
    if (channelId && channelId !== 'all') {
      return db.prepare('SELECT * FROM youtube_playlists WHERE channel_id = ? ORDER BY published_at DESC').all(channelId) || [];
    }
    if (channelKey && channelKey !== 'all') {
      const ch = ChannelsDAO.get(channelKey);
      if (ch && ch.youtube_channel_id) {
        return db.prepare('SELECT * FROM youtube_playlists WHERE channel_key = ? OR channel_id = ? ORDER BY published_at DESC').all(channelKey, ch.youtube_channel_id) || [];
      }
      return db.prepare('SELECT * FROM youtube_playlists WHERE channel_key = ? ORDER BY published_at DESC').all(channelKey) || [];
    }
    const stmt = db.prepare('SELECT * FROM youtube_playlists ORDER BY published_at DESC');
    return stmt.all() || [];
  },
  get(playlistId) {
    const stmt = db.prepare('SELECT * FROM youtube_playlists WHERE playlist_id = ?');
    return stmt.get(playlistId) || null;
  },
  upsert(data) {
    const now = new Date().toISOString();
    const existing = this.get(data.playlist_id) || {};
    const merged = { ...existing, ...data, updated_at: now };

    const stmt = db.prepare(`
      INSERT OR REPLACE INTO youtube_playlists (
        playlist_id, channel_id, title, description, privacy_status,
        item_count, thumbnail_url, published_at, synced_at, channel_key, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      merged.playlist_id,
      merged.channel_id || null,
      merged.title || '',
      merged.description || '',
      merged.privacy_status || 'public',
      Number(merged.item_count || 0),
      merged.thumbnail_url || null,
      merged.published_at || null,
      merged.synced_at || now,
      merged.channel_key || null,
      now
    );
    return this.get(merged.playlist_id);
  },
  delete(playlistId) {
    const delItems = db.prepare('DELETE FROM youtube_playlist_items WHERE playlist_id = ?');
    delItems.run(playlistId);
    const stmt = db.prepare('DELETE FROM youtube_playlists WHERE playlist_id = ?');
    stmt.run(playlistId);
  }
};

const YouTubePlaylistItems = {
  getByPlaylist(playlistId) {
    const stmt = db.prepare('SELECT * FROM youtube_playlist_items WHERE playlist_id = ? ORDER BY position ASC');
    return stmt.all(playlistId) || [];
  },
  upsert(data) {
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      INSERT OR REPLACE INTO youtube_playlist_items (
        id, playlist_id, video_id, title, description,
        thumbnail_url, position, video_published_at, synced_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      data.id,
      data.playlist_id,
      data.video_id,
      data.title || '',
      data.description || '',
      data.thumbnail_url || null,
      Number(data.position || 0),
      data.video_published_at || null,
      data.synced_at || now
    );
  },
  delete(id) {
    const stmt = db.prepare('DELETE FROM youtube_playlist_items WHERE id = ?');
    stmt.run(id);
  },
  clearPlaylist(playlistId) {
    const stmt = db.prepare('DELETE FROM youtube_playlist_items WHERE playlist_id = ?');
    stmt.run(playlistId);
  }
};

const YouTubeAuditLog = {
  add({ videoId, operationType, previousState, requestedState, resultingState, status, errorMessage, details }) {
    const now = new Date().toISOString();
    const prevStr = typeof previousState === 'object' && previousState !== null ? JSON.stringify(previousState) : (previousState || null);
    const reqStr = typeof requestedState === 'object' && requestedState !== null ? JSON.stringify(requestedState) : (requestedState || null);
    const resStr = typeof resultingState === 'object' && resultingState !== null ? JSON.stringify(resultingState) : (resultingState || null);
    const detailsStr = typeof details === 'object' && details !== null ? JSON.stringify(details) : (details || null);

    const stmt = db.prepare(`
      INSERT INTO youtube_audit_log (
        video_id, operation_type, previous_state, requested_state,
        resulting_state, status, error_message, details, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      videoId || null,
      operationType,
      prevStr,
      reqStr,
      resStr,
      status || 'SUCCESS',
      errorMessage || null,
      detailsStr,
      now
    );
  },
  getRecent(limit = 50) {
    const stmt = db.prepare('SELECT * FROM youtube_audit_log ORDER BY id DESC LIMIT ?');
    return stmt.all(limit) || [];
  },
  getByVideo(videoId, limit = 20) {
    const stmt = db.prepare('SELECT * FROM youtube_audit_log WHERE video_id = ? ORDER BY id DESC LIMIT ?');
    return stmt.all(videoId, limit) || [];
  }
};

// -------------------------------------------------------------
// ElevenLabs Configuration & Voiceover Generations DAOs
// -------------------------------------------------------------
const ElevenLabsConfig = {
  get() {
    const stmt = db.prepare("SELECT * FROM elevenlabs_config WHERE id = 'default'");
    let row = stmt.get();
    if (!row) {
      const now = new Date().toISOString();
      const insert = db.prepare(`
        INSERT INTO elevenlabs_config (
          id, api_key, default_voice_id, default_voice_name, default_model_id,
          stability, similarity_boost, style, use_speaker_boost, speed,
          creative_style, output_format, status, updated_at
        ) VALUES (
          'default', ?, 'PmelHiOxd6s1PUEdOmwF', 'Buster - Conversational, Original Eric',
          'eleven_multilingual_v2', 0.5, 0.75, 0.0, 1, 1.0,
          'warm_educational', 'mp3_44100_128', 'unconfigured', ?
        )
      `);
      insert.run(process.env.ELEVENLABS_API_KEY || null, now);
      row = stmt.get();
    }
    return row;
  },

  getEffectiveApiKey() {
    const config = this.get();
    if (config?.api_key && config.api_key.trim()) {
      return config.api_key.trim();
    }
    if (process.env.ELEVENLABS_API_KEY && process.env.ELEVENLABS_API_KEY.trim()) {
      return process.env.ELEVENLABS_API_KEY.trim();
    }
    return null;
  },

  getPublic() {
    const row = this.get() || {};
    const key = this.getEffectiveApiKey();
    const hasKey = Boolean(key && key.length > 0);

    let maskedKey = null;
    let isKeyId = false;

    if (hasKey) {
      // Check if user accidentally entered an API Key ID (e.g. 64-char hex) instead of sk_ key
      if (!key.startsWith('sk_') && /^[0-9a-fA-F]{32,64}$/.test(key)) {
        isKeyId = true;
      }
      if (key.length > 8) {
        maskedKey = `${key.slice(0, 4)}••••••••••••••••${key.slice(-4)}`;
      } else {
        maskedKey = '••••••••';
      }
    }

    return {
      hasKey,
      maskedKey,
      isKeyId,
      defaultVoiceId: row.default_voice_id || 'PmelHiOxd6s1PUEdOmwF',
      defaultVoiceName: row.default_voice_name || 'Buster - Conversational, Original Eric',
      defaultModelId: row.default_model_id || 'eleven_multilingual_v2',
      stability: typeof row.stability === 'number' ? row.stability : 0.5,
      similarityBoost: typeof row.similarity_boost === 'number' ? row.similarity_boost : 0.75,
      style: typeof row.style === 'number' ? row.style : 0.0,
      useSpeakerBoost: row.use_speaker_boost !== 0,
      speed: typeof row.speed === 'number' ? row.speed : 1.0,
      creativeStyle: row.creative_style || 'warm_educational',
      outputFormat: row.output_format || 'mp3_44100_128',
      subscriptionTier: row.subscription_tier || null,
      characterCount: row.character_count || 0,
      characterLimit: row.character_limit || 0,
      status: row.status || (hasKey ? 'unverified' : 'unconfigured'),
      lastVerifiedAt: row.last_verified_at || null,
      updatedAt: row.updated_at || null
    };
  },

  saveCredentials(apiKey) {
    const now = new Date().toISOString();
    const cleanKey = apiKey ? String(apiKey).trim() : null;
    this.get(); // ensure default row exists
    const stmt = db.prepare(`
      UPDATE elevenlabs_config SET
        api_key = ?,
        status = 'unverified',
        updated_at = ?
      WHERE id = 'default'
    `);
    stmt.run(cleanKey, now);
    return this.getPublic();
  },

  saveSettings(settings = {}) {
    const current = this.get() || {};
    const now = new Date().toISOString();

    const voiceId = settings.defaultVoiceId !== undefined ? settings.defaultVoiceId : current.default_voice_id;
    const voiceName = settings.defaultVoiceName !== undefined ? settings.defaultVoiceName : current.default_voice_name;
    const modelId = settings.defaultModelId !== undefined ? settings.defaultModelId : current.default_model_id;
    const stability = settings.stability !== undefined ? Number(settings.stability) : current.stability;
    const similarityBoost = settings.similarityBoost !== undefined ? Number(settings.similarityBoost) : current.similarity_boost;
    const style = settings.style !== undefined ? Number(settings.style) : current.style;
    const useSpeakerBoost = settings.useSpeakerBoost !== undefined ? (settings.useSpeakerBoost ? 1 : 0) : current.use_speaker_boost;
    const speed = settings.speed !== undefined ? Number(settings.speed) : current.speed;
    const creativeStyle = settings.creativeStyle !== undefined ? settings.creativeStyle : current.creative_style;
    const outputFormat = settings.outputFormat !== undefined ? settings.outputFormat : current.output_format;

    const stmt = db.prepare(`
      UPDATE elevenlabs_config SET
        default_voice_id = ?,
        default_voice_name = ?,
        default_model_id = ?,
        stability = ?,
        similarity_boost = ?,
        style = ?,
        use_speaker_boost = ?,
        speed = ?,
        creative_style = ?,
        output_format = ?,
        updated_at = ?
      WHERE id = 'default'
    `);

    stmt.run(
      voiceId, voiceName, modelId,
      stability, similarityBoost, style,
      useSpeakerBoost, speed,
      creativeStyle, outputFormat,
      now
    );

    return this.getPublic();
  },

  updateSubscription({ tier, characterCount, characterLimit, status }) {
    const now = new Date().toISOString();
    this.get();
    const stmt = db.prepare(`
      UPDATE elevenlabs_config SET
        subscription_tier = ?,
        character_count = ?,
        character_limit = ?,
        status = ?,
        last_verified_at = ?,
        updated_at = ?
      WHERE id = 'default'
    `);
    stmt.run(
      tier || null,
      characterCount !== undefined ? characterCount : 0,
      characterLimit !== undefined ? characterLimit : 0,
      status || 'verified',
      now,
      now
    );
    return this.getPublic();
  },

  disconnect() {
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      UPDATE elevenlabs_config SET
        api_key = NULL,
        subscription_tier = NULL,
        character_count = 0,
        character_limit = 0,
        status = 'unconfigured',
        last_verified_at = NULL,
        updated_at = ?
      WHERE id = 'default'
    `);
    stmt.run(now);
    return this.getPublic();
  }
};

const VoiceoverGenerations = {
  add(data) {
    const id = data.id || `vo_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      INSERT INTO voiceover_generations (
        id, project_slug, voice_id, voice_name, model_id,
        script_hash, character_count, duration_seconds,
        audio_file_path, alignment_file_path, status,
        error_message, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      id,
      data.project_slug,
      data.voice_id || null,
      data.voice_name || null,
      data.model_id || null,
      data.script_hash || null,
      data.character_count || 0,
      data.duration_seconds || 0,
      data.audio_file_path || null,
      data.alignment_file_path || null,
      data.status || 'success',
      data.error_message || null,
      now
    );
    return this.get(id);
  },
  get(id) {
    const stmt = db.prepare('SELECT * FROM voiceover_generations WHERE id = ?');
    return stmt.get(id) || null;
  },
  getByProject(slug) {
    const stmt = db.prepare('SELECT * FROM voiceover_generations WHERE project_slug = ? ORDER BY created_at DESC');
    return stmt.all(slug) || [];
  },
  getRecent(limit = 20) {
    const stmt = db.prepare('SELECT * FROM voiceover_generations ORDER BY created_at DESC LIMIT ?');
    return stmt.all(limit) || [];
  }
};

// -------------------------------------------------------------
// Series Registry & Multi-Part Episode DAOs
// -------------------------------------------------------------
let txDepth = 0;
function runInTransaction(fn) {
  const depth = txDepth;
  const spName = `sp_${depth}`;
  if (depth === 0) {
    db.exec('BEGIN IMMEDIATE');
  } else {
    db.exec(`SAVEPOINT ${spName}`);
  }
  txDepth++;
  try {
    const result = fn();
    txDepth--;
    if (depth === 0) {
      db.exec('COMMIT');
    } else {
      db.exec(`RELEASE SAVEPOINT ${spName}`);
    }
    return result;
  } catch (err) {
    txDepth--;
    try {
      if (depth === 0) {
        db.exec('ROLLBACK');
      } else {
        db.exec(`ROLLBACK TO SAVEPOINT ${spName}`);
      }
    } catch (_) {}
    throw err;
  }
}

const SeriesDAO = {
  get(id) {
    return db.prepare('SELECT * FROM series WHERE id = ?').get(id) || null;
  },
  getBySlug(slug) {
    return db.prepare('SELECT * FROM series WHERE slug = ?').get(slug) || null;
  },
  getByIdOrSlug(identifier) {
    if (!identifier) return null;
    return db.prepare('SELECT * FROM series WHERE id = ? OR slug = ?').get(identifier, identifier) || null;
  },
  getAll({ status = 'all', channelKey = null } = {}) {
    let sql = 'SELECT * FROM series';
    const clauses = [];
    const params = [];
    if (status && status !== 'all') {
      clauses.push('status = ?');
      params.push(status);
    }
    if (channelKey && channelKey !== 'all') {
      clauses.push('channel_key = ?');
      params.push(channelKey);
    }
    if (clauses.length > 0) sql += ' WHERE ' + clauses.join(' AND ');
    sql += ' ORDER BY updated_at DESC';
    return db.prepare(sql).all(...params) || [];
  },
  insert(data) {
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      INSERT INTO series (
        id, slug, canonical_title, description, general_topic, target_audience,
        language, language_locale, target_market, currency, localization_profile,
        status, produced_count, next_part_number, youtube_playlist_id,
        visual_identity_notes, narrative_identity_notes, educational_roadmap_json,
        manifest_hash, manifest_synced_at, channel_key, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      data.id,
      data.slug,
      data.canonical_title,
      data.description || '',
      data.general_topic || '',
      data.target_audience || '',
      data.language || 'en',
      data.language_locale || 'en-US',
      data.target_market || 'United States',
      data.currency || 'USD',
      data.localization_profile || 'usa',
      data.status || 'active',
      Number(data.produced_count || 0),
      Number(data.next_part_number || 1),
      data.youtube_playlist_id || null,
      data.visual_identity_notes || '',
      data.narrative_identity_notes || '',
      typeof data.educational_roadmap_json === 'string'
        ? data.educational_roadmap_json
        : JSON.stringify(data.educational_roadmap_json || []),
      data.manifest_hash || null,
      data.manifest_synced_at || null,
      data.channel_key || 'anymyn-finance',
      data.created_at || now,
      data.updated_at || now
    );
    return this.get(data.id);
  },
  update(id, patch) {
    const existing = this.get(id);
    if (!existing) return null;
    const now = patch.updated_at || new Date().toISOString();
    const merged = { ...existing, ...patch, updated_at: now };
    const stmt = db.prepare(`
      UPDATE series SET
        slug = ?,
        canonical_title = ?,
        description = ?,
        general_topic = ?,
        target_audience = ?,
        language = ?,
        language_locale = ?,
        target_market = ?,
        currency = ?,
        localization_profile = ?,
        status = ?,
        produced_count = ?,
        next_part_number = ?,
        youtube_playlist_id = ?,
        visual_identity_notes = ?,
        narrative_identity_notes = ?,
        educational_roadmap_json = ?,
        manifest_hash = ?,
        manifest_synced_at = ?,
        channel_key = ?,
        updated_at = ?
      WHERE id = ?
    `);
    stmt.run(
      merged.slug,
      merged.canonical_title,
      merged.description || '',
      merged.general_topic || '',
      merged.target_audience || '',
      merged.language || 'en',
      merged.language_locale || 'en-US',
      merged.target_market || 'United States',
      merged.currency || 'USD',
      merged.localization_profile || 'usa',
      merged.status || 'active',
      Number(merged.produced_count || 0),
      Number(merged.next_part_number || 1),
      merged.youtube_playlist_id || null,
      merged.visual_identity_notes || '',
      merged.narrative_identity_notes || '',
      typeof merged.educational_roadmap_json === 'string'
        ? merged.educational_roadmap_json
        : JSON.stringify(merged.educational_roadmap_json || []),
      merged.manifest_hash || null,
      merged.manifest_synced_at || null,
      merged.channel_key || 'anymyn-finance',
      now,
      id
    );
    return this.get(id);
  }
};

const SeriesEpisodesDAO = {
  get(id) {
    return db.prepare('SELECT * FROM series_episodes WHERE id = ?').get(id) || null;
  },
  getBySeriesAndPart(seriesId, partNumber) {
    return db.prepare('SELECT * FROM series_episodes WHERE series_id = ? AND part_number = ?').get(seriesId, Number(partNumber)) || null;
  },
  getByProjectSlug(slug) {
    if (!slug) return null;
    return db.prepare('SELECT * FROM series_episodes WHERE project_slug = ?').get(slug) || null;
  },
  getBySeries(seriesId) {
    return db.prepare('SELECT * FROM series_episodes WHERE series_id = ? ORDER BY part_number ASC').all(seriesId) || [];
  },
  getAll() {
    return db.prepare('SELECT * FROM series_episodes ORDER BY series_id ASC, part_number ASC').all() || [];
  },
  insert(data) {
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      INSERT INTO series_episodes (
        id, series_id, part_number, project_slug, episode_title,
        central_topic, unique_angle, hook, main_takeaway,
        topics_covered_json, episode_summary, project_dir,
        script_path, storyboard_path, retention_map_path,
        research_records_json, calculations_path, voiceover_path,
        voice_id, voice_model, final_video_path, youtube_metadata_path,
        youtube_video_id, youtube_status, youtube_playlist_id,
        status, qc_passed, last_error, created_at, updated_at, completed_at
      ) VALUES (
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?, ?, ?, ?
      )
    `);
    stmt.run(
      data.id,
      data.series_id,
      Number(data.part_number),
      data.project_slug || null,
      data.episode_title,
      data.central_topic || '',
      data.unique_angle || '',
      data.hook || '',
      data.main_takeaway || '',
      typeof data.topics_covered_json === 'string'
        ? data.topics_covered_json
        : JSON.stringify(data.topics_covered_json || []),
      data.episode_summary || '',
      data.project_dir || null,
      data.script_path || null,
      data.storyboard_path || null,
      data.retention_map_path || null,
      typeof data.research_records_json === 'string'
        ? data.research_records_json
        : JSON.stringify(data.research_records_json || []),
      data.calculations_path || null,
      data.voiceover_path || null,
      data.voice_id || null,
      data.voice_model || null,
      data.final_video_path || null,
      data.youtube_metadata_path || null,
      data.youtube_video_id || null,
      data.youtube_status || 'not_uploaded',
      data.youtube_playlist_id || null,
      data.status || 'planned',
      data.qc_passed ? 1 : 0,
      data.last_error || null,
      data.created_at || now,
      data.updated_at || now,
      data.completed_at || null
    );
    return this.get(data.id);
  },
  update(id, patch) {
    const existing = this.get(id);
    if (!existing) return null;
    const now = patch.updated_at || new Date().toISOString();
    const merged = { ...existing, ...patch, updated_at: now };
    const stmt = db.prepare(`
      UPDATE series_episodes SET
        project_slug = ?,
        episode_title = ?,
        central_topic = ?,
        unique_angle = ?,
        hook = ?,
        main_takeaway = ?,
        topics_covered_json = ?,
        episode_summary = ?,
        project_dir = ?,
        script_path = ?,
        storyboard_path = ?,
        retention_map_path = ?,
        research_records_json = ?,
        calculations_path = ?,
        voiceover_path = ?,
        voice_id = ?,
        voice_model = ?,
        final_video_path = ?,
        youtube_metadata_path = ?,
        youtube_video_id = ?,
        youtube_status = ?,
        youtube_playlist_id = ?,
        status = ?,
        qc_passed = ?,
        last_error = ?,
        updated_at = ?,
        completed_at = ?
      WHERE id = ?
    `);
    stmt.run(
      merged.project_slug || null,
      merged.episode_title,
      merged.central_topic || '',
      merged.unique_angle || '',
      merged.hook || '',
      merged.main_takeaway || '',
      typeof merged.topics_covered_json === 'string'
        ? merged.topics_covered_json
        : JSON.stringify(merged.topics_covered_json || []),
      merged.episode_summary || '',
      merged.project_dir || null,
      merged.script_path || null,
      merged.storyboard_path || null,
      merged.retention_map_path || null,
      typeof merged.research_records_json === 'string'
        ? merged.research_records_json
        : JSON.stringify(merged.research_records_json || []),
      merged.calculations_path || null,
      merged.voiceover_path || null,
      merged.voice_id || null,
      merged.voice_model || null,
      merged.final_video_path || null,
      merged.youtube_metadata_path || null,
      merged.youtube_video_id || null,
      merged.youtube_status || 'not_uploaded',
      merged.youtube_playlist_id || null,
      merged.status || 'planned',
      merged.qc_passed ? 1 : 0,
      merged.last_error !== undefined ? merged.last_error : null,
      now,
      merged.completed_at || null,
      id
    );
    return this.get(id);
  }
};

const SeriesEventsDAO = {
  add(eventType, seriesId = null, episodeId = null, details = null) {
    const now = new Date().toISOString();
    const detailsStr = details && typeof details === 'object' ? JSON.stringify(details) : (details || null);
    db.prepare(`
      INSERT INTO series_events (series_id, episode_id, event_type, details_json, created_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(seriesId, episodeId, eventType, detailsStr, now);
  },
  getBySeries(seriesId, limit = 50) {
    return db.prepare('SELECT * FROM series_events WHERE series_id = ? ORDER BY id DESC LIMIT ?').all(seriesId, limit) || [];
  },
  getRecent(limit = 50) {
    return db.prepare('SELECT * FROM series_events ORDER BY id DESC LIMIT ?').all(limit) || [];
  }
};

module.exports = {
  db,
  DB_PATH,
  DEFAULT_SCHEDULE_TIMEZONE,
  runInTransaction,
  YouTubeOAuthApps,
  ChannelsDAO,
  AppStateDAO,
  ProjectMeta,
  YouTubeAuth,
  UploadLedger,
  ActivityLog,
  YouTubeVideos,
  YouTubeSyncState,
  YouTubePlaylists,
  YouTubePlaylistItems,
  YouTubeAuditLog,
  ElevenLabsConfig,
  VoiceoverGenerations,
  SeriesDAO,
  SeriesEpisodesDAO,
  SeriesEventsDAO
};
