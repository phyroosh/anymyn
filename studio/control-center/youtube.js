const fs = require('fs');
const path = require('path');
const { google } = require('googleapis');
const { YouTubeAuth, YouTubeOAuthApps, ChannelsDAO, UploadLedger, ActivityLog, ProjectMeta, YouTubeVideos, YouTubeSyncState, YouTubePlaylistItems, DEFAULT_SCHEDULE_TIMEZONE } = require('./db');

const { SCOPES, getRedirectUri, decodeOAuthState, getOAuthClient, getAuthUrl } = require('./youtube_client');
const { syncEpisodeWithYouTubeState, getEpisodeByProjectSlug } = require('./series_manager');
const { getLocalizationConfig } = require('./localization_manager');

let activeUploads = new Map(); // uploadId -> { progress, bytesUploaded, totalBytes, status, error }
const pendingOAuthSelections = new Map(); // pendingId -> { tokens, resolvedAppId, stateObj, channels, expiresAt }
const completedOAuthNonces = new Map(); // nonce -> { channelKey, channel, expiresAt }

const NICHE_CHANNEL_DEFAULTS = {
  finance: {
    accentColor: '#085B3A',
    voicePresetId: 'mako_finance',
    defaultCategoryId: '27',
    defaultHashtags: ['#PersonalFinance', '#FinancialLiteracy', '#MoneyManagement'],
    defaultTags: ['personal finance', 'financial literacy', 'money management'],
    disclaimerText: 'This video is produced for educational and informational purposes only. It does not constitute individual financial, investment, or tax advice.',
    defaultSourcesLabel: 'Official Economic and Financial Data Archives'
  },
  self_improvement: {
    accentColor: '#1E4E79',
    voicePresetId: 'arlo_self_improvement',
    defaultCategoryId: '27',
    defaultHashtags: ['#SelfImprovement', '#Mindset', '#Habits'],
    defaultTags: ['self improvement', 'habits', 'psychology', 'personal growth'],
    disclaimerText: 'This video is for educational and personal development purposes only and does not replace professional psychological or medical advice.',
    defaultSourcesLabel: 'Peer-Reviewed Behavioral Science & Psychology Studies'
  },
  health: {
    accentColor: '#0B5D69',
    voicePresetId: 'arlo_self_improvement',
    defaultCategoryId: '27',
    defaultHashtags: ['#Health', '#Wellness', '#HealthScience'],
    defaultTags: ['health', 'wellness', 'nutrition', 'sleep science'],
    disclaimerText: 'This video is for educational and informational purposes only and is not medical advice. Always consult a qualified healthcare professional.',
    defaultSourcesLabel: 'NIH, CDC, WHO & Peer-Reviewed Medical Literature'
  },
  tech: {
    accentColor: '#102A6B',
    voicePresetId: 'arlo_self_improvement',
    defaultCategoryId: '28',
    defaultHashtags: ['#Science', '#Technology', '#Explained'],
    defaultTags: ['science', 'technology', 'explained'],
    disclaimerText: 'This video is produced for educational and informational purposes only.',
    defaultSourcesLabel: 'Published Technical Documentation & Scientific Literature'
  },
  general: {
    accentColor: '#4A3B32',
    voicePresetId: 'arlo_self_improvement',
    defaultCategoryId: '27',
    defaultHashtags: ['#Education', '#Explained', '#Shorts'],
    defaultTags: ['education', 'explained'],
    disclaimerText: 'This video is produced for educational and informational purposes only.',
    defaultSourcesLabel: 'Verified Primary Research & Published Literature'
  }
};

function slugifyChannelKey(input) {
  return String(input || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `channel-${Date.now().toString(36)}`;
}

function buildChannelRecordFromDefaults({
  id,
  name,
  niche = 'self_improvement',
  voicePresetId = null,
  oauthAppId = 'default',
  youtubeChannelId = null
}) {
  const tpl = NICHE_CHANNEL_DEFAULTS[niche] || NICHE_CHANNEL_DEFAULTS.general;
  const locCfg = getLocalizationConfig();
  const presets = locCfg.voicePresets || {};
  const presetKey = voicePresetId || tpl.voicePresetId;
  const preset = presets[presetKey] || presets.arlo_self_improvement || presets.mako_finance || null;

  return {
    id,
    name,
    niche,
    accent_color: tpl.accentColor,
    target_audience: 'Curious general learners with zero assumed background',
    localization_profile: 'usa',
    default_category_id: tpl.defaultCategoryId,
    default_hashtags_json: JSON.stringify(tpl.defaultHashtags),
    default_tags_json: JSON.stringify(tpl.defaultTags),
    disclaimer_text: tpl.disclaimerText,
    default_sources_label: tpl.defaultSourcesLabel,
    tts_provider: preset?.provider || 'gemini-tts',
    tts_model: preset?.modelId || 'gemini-3.8-flash-tts',
    tts_voice_id: preset?.voiceId || 'en-us-arlo',
    tts_voice_name: preset?.voiceName || 'Arlo — Confident and clear, Deep pitch',
    tts_style: preset?.style || '',
    tts_temperature: preset?.temperature ?? null,
    tts_language: preset?.languageCode || 'en-US',
    voice_preset_id: preset?.id || presetKey || null,
    default_publish_time: '00:00',
    default_timezone: DEFAULT_SCHEDULE_TIMEZONE,
    oauth_app_id: oauthAppId || 'default',
    youtube_channel_id: youtubeChannelId || null
  };
}

function cleanupOAuthTempStores() {
  const now = Date.now();
  for (const [k, v] of pendingOAuthSelections.entries()) {
    if (v.expiresAt <= now) pendingOAuthSelections.delete(k);
  }
  for (const [k, v] of completedOAuthNonces.entries()) {
    if (v.expiresAt <= now) completedOAuthNonces.delete(k);
  }
}

function finalizeChannelConnection({ tokens, channelInfo, stateObj = {}, resolvedAppId = 'default' }) {
  const isAddMode = stateObj.mode === 'add_channel' || stateObj.channelKey === '__new__';
  let targetChannelKey = !isAddMode && stateObj.channelKey
    ? stateObj.channelKey
    : null;

  if (isAddMode || !targetChannelKey) {
    const allChannels = ChannelsDAO.getAll({ status: 'all' });
    const existingByYt = channelInfo?.id
      ? allChannels.find(c => c.youtube_channel_id && c.youtube_channel_id === channelInfo.id)
      : null;

    if (existingByYt) {
      targetChannelKey = existingByYt.id;
      ChannelsDAO.upsert({
        ...existingByYt,
        ...(stateObj.channelName ? { name: stateObj.channelName.trim() } : {}),
        ...(stateObj.niche ? { niche: stateObj.niche } : {}),
        oauth_app_id: resolvedAppId,
        youtube_channel_id: channelInfo.id
      });
    } else {
      const displayName = (stateObj.channelName || '').trim() || channelInfo?.title || 'New Channel';
      let baseSlug = slugifyChannelKey(displayName);
      let candidate = baseSlug;
      const existingSameSlug = ChannelsDAO.get(candidate);
      if (existingSameSlug && !existingSameSlug.youtube_channel_id) {
        // Reuse unconnected matching channel shell
        targetChannelKey = existingSameSlug.id;
        ChannelsDAO.upsert({
          ...existingSameSlug,
          oauth_app_id: resolvedAppId,
          youtube_channel_id: channelInfo?.id || null
        });
      } else {
        let counter = 2;
        while (ChannelsDAO.get(candidate)) {
          candidate = `${baseSlug}-${counter++}`;
        }
        targetChannelKey = candidate;
        ChannelsDAO.upsert(buildChannelRecordFromDefaults({
          id: targetChannelKey,
          name: displayName,
          niche: stateObj.niche || 'self_improvement',
          voicePresetId: stateObj.voicePresetId || null,
          oauthAppId: resolvedAppId,
          youtubeChannelId: channelInfo?.id || null
        }));
      }
    }
  } else {
    const existingChannel = ChannelsDAO.get(targetChannelKey);
    if (existingChannel) {
      ChannelsDAO.upsert({
        ...existingChannel,
        oauth_app_id: resolvedAppId,
        youtube_channel_id: channelInfo?.id || existingChannel.youtube_channel_id || null
      });
    }
  }

  YouTubeAuth.saveTokens(tokens, channelInfo || {}, targetChannelKey, resolvedAppId);
  ActivityLog.add(
    'YOUTUBE_CONNECTED',
    null,
    'YouTube Account Connected',
    `Connected channel: ${channelInfo?.title || 'YouTube Channel'} (${targetChannelKey})`
  );

  if (stateObj.nonce) {
    cleanupOAuthTempStores();
    completedOAuthNonces.set(stateObj.nonce, {
      channelKey: targetChannelKey,
      channel: channelInfo || {},
      expiresAt: Date.now() + 10 * 60 * 1000
    });
  }

  return {
    success: true,
    channelKey: targetChannelKey,
    channel: channelInfo || {},
    studioChannel: ChannelsDAO.get(targetChannelKey)
  };
}

function getCompletedOAuthNonce(nonce) {
  if (!nonce) return null;
  cleanupOAuthTempStores();
  return completedOAuthNonces.get(nonce) || null;
}

function completePendingOAuthSelection(pendingId, selectedYoutubeChannelId) {
  cleanupOAuthTempStores();
  const pending = pendingOAuthSelections.get(pendingId);
  if (!pending) {
    throw new Error('This Google authorization session expired. Please click Connect again.');
  }
  const picked = pending.channels.find(c => c.id === selectedYoutubeChannelId) || pending.channels[0];
  pendingOAuthSelections.delete(pendingId);
  return finalizeChannelConnection({
    tokens: pending.tokens,
    channelInfo: picked,
    stateObj: pending.stateObj,
    resolvedAppId: pending.resolvedAppId
  });
}

async function handleOAuthCallback(code, port = 4242, stateRaw = null) {
  const stateObj = decodeOAuthState(stateRaw);
  const channelKey = stateObj.channelKey || null;
  const oauthAppId = stateObj.oauthAppId || null;

  const authRecord = channelKey && channelKey !== '__new__' ? YouTubeAuth.get(channelKey) : null;
  const appCreds =
    (oauthAppId && YouTubeOAuthApps.get(oauthAppId)) ||
    (authRecord?.oauth_app_id && YouTubeOAuthApps.get(authRecord.oauth_app_id)) ||
    YouTubeOAuthApps.get('default');

  const clientId = appCreds?.client_id || authRecord?.client_id;
  const clientSecret = appCreds?.client_secret || authRecord?.client_secret;
  if (!clientId || !clientSecret) {
    throw new Error('Google Cloud OAuth credentials not found. Please provide Client ID and Secret first.');
  }

  const oauth2Client = new google.auth.OAuth2(
    clientId,
    clientSecret,
    getRedirectUri(port)
  );

  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);

  // Fetch all YouTube channels accessible by this Google sign-in
  let channelsList = [];
  try {
    const youtube = google.youtube({ version: 'v3', auth: oauth2Client });
    const response = await youtube.channels.list({
      part: ['snippet', 'statistics'],
      mine: true,
      maxResults: 50
    });

    if (response.data.items && response.data.items.length > 0) {
      channelsList = response.data.items.map(ch => ({
        id: ch.id,
        title: ch.snippet?.title || 'YouTube Channel',
        thumbnail: ch.snippet?.thumbnails?.default?.url || null,
        customUrl: ch.snippet?.customUrl || null,
        subscriberCount: ch.statistics?.subscriberCount || '0'
      }));
    }
  } catch (err) {
    console.warn('[YouTube Auth] Could not fetch channel profile:', err.message);
  }

  const resolvedAppId = appCreds?.id || oauthAppId || 'default';
  if (channelsList.length > 1) {
    cleanupOAuthTempStores();
    const pendingId = `oauth_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    pendingOAuthSelections.set(pendingId, {
      tokens,
      resolvedAppId,
      stateObj,
      channels: channelsList,
      expiresAt: Date.now() + 10 * 60 * 1000
    });
    return {
      success: true,
      needsChannelSelection: true,
      pendingId,
      channels: channelsList,
      nonce: stateObj.nonce || null
    };
  }

  return finalizeChannelConnection({
    tokens,
    channelInfo: channelsList[0] || { id: null, title: null, thumbnail: null },
    stateObj,
    resolvedAppId
  });
}

async function getChannelProfile(port = 4242, channelKey = null) {
  const authRecord = YouTubeAuth.get(channelKey);
  const chMeta = channelKey && channelKey !== 'all' ? ChannelsDAO.get(channelKey) : null;
  const appCreds = (chMeta?.oauth_app_id && YouTubeOAuthApps.get(chMeta.oauth_app_id)) ||
    (authRecord?.oauth_app_id && YouTubeOAuthApps.get(authRecord.oauth_app_id)) ||
    YouTubeOAuthApps.get('default');

  const clientId = authRecord?.client_id || appCreds?.client_id || null;
  const clientSecret = authRecord?.client_secret || appCreds?.client_secret || null;

  if (!clientId) {
    return {
      configured: false,
      connected: false,
      hasClientId: false,
      channelKey: channelKey || null
    };
  }

  const hasCredentials = !!(clientId && clientSecret);
  const isAuthorized = !!(authRecord && (authRecord.access_token || authRecord.refresh_token));

  if (!isAuthorized) {
    return {
      configured: hasCredentials,
      connected: false,
      channelKey: channelKey || null,
      clientId: `${clientId.slice(0, 12)}...`
    };
  }

  const { getGrantedPermissions } = require('./youtube_manage');
  const syncState = YouTubeSyncState.get(authRecord.channel_id || channelKey) || {};
  const summaryStats = YouTubeVideos.getSummaryStats({ channelId: authRecord.channel_id, channelKey });
  const permissions = getGrantedPermissions(channelKey);

  return {
    configured: true,
    connected: true,
    channelKey: authRecord.channel_key || channelKey || null,
    oauthAppId: authRecord.oauth_app_id || 'default',
    id: authRecord.channel_id,
    channelId: authRecord.channel_id,
    title: syncState.channel_title || authRecord.channel_title || 'Connected Channel',
    channelTitle: syncState.channel_title || authRecord.channel_title || 'Connected Channel',
    thumbnail: syncState.channel_thumbnail || authRecord.channel_thumbnail,
    channelThumbnail: syncState.channel_thumbnail || authRecord.channel_thumbnail,
    customUrl: syncState.channel_custom_url || null,
    subscriberCount: syncState.subscriber_count || '0',
    totalViews: syncState.total_views || '0',
    totalVideos: syncState.total_videos || 0,
    lastSyncedAt: syncState.last_synced_at || null,
    expiryDate: authRecord.expiry_date,
    permissions,
    syncState,
    summaryStats
  };
}

async function uploadVideo({
  projectSlug,
  channelKey = null,
  videoFilePath,
  thumbnailPath = null,
  title,
  description,
  tags = '',
  categoryId = '27',
  defaultLanguage = 'en',
  privacyStatus = 'private',
  scheduledPublishTime = null,
  timezone = DEFAULT_SCHEDULE_TIMEZONE,
  isSyntheticMedia = false,
  isMock = false,
  port = 4242
}) {
  const uploadId = `up_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  
  if (!fs.existsSync(videoFilePath)) {
    throw new Error(`Video file not found at ${videoFilePath}`);
  }

  const projMeta = ProjectMeta.get(projectSlug);
  const resolvedChannelKey = channelKey || projMeta?.channel_key || ChannelsDAO.getDefault()?.id || 'anymyn-finance';

  // Real YouTube Data API v3 Resumable Upload — verify OAuth client for this channel before writing ledger
  const oauth2Client = getOAuthClient(port, resolvedChannelKey);
  if (!oauth2Client) {
    throw new Error(`YouTube channel for "${resolvedChannelKey}" is not connected. Please connect its Google account in Settings first.`);
  }

  const normalizedPrivacy = (privacyStatus || 'private').toLowerCase();
  const isScheduledMode = normalizedPrivacy === 'scheduled' || Boolean(scheduledPublishTime);
  let isoPublishAt = null;
  if (isScheduledMode) {
    if (!scheduledPublishTime) {
      throw new Error('A future publication date and time is required for scheduling.');
    }
    const pubDate = new Date(scheduledPublishTime);
    if (isNaN(pubDate.getTime()) || pubDate.getTime() <= Date.now()) {
      throw new Error('Scheduled publication time must be in the future.');
    }
    isoPublishAt = pubDate.toISOString();
  }

  // YouTube API requires privacyStatus='private' when publishAt is specified
  const apiPrivacyStatus = isScheduledMode
    ? 'private'
    : (['private', 'unlisted', 'public'].includes(normalizedPrivacy) ? normalizedPrivacy : 'private');
  const ledgerPrivacyStatus = isScheduledMode ? 'scheduled' : apiPrivacyStatus;

  const fileStats = fs.statSync(videoFilePath);
  const totalBytes = fileStats.size;

  // Initialize DB upload record
  UploadLedger.create({
    id: uploadId,
    project_slug: projectSlug,
    channel_key: resolvedChannelKey,
    title: title,
    privacy_status: ledgerPrivacyStatus,
    status: 'uploading',
    bytes_uploaded: 0,
    total_bytes: totalBytes,
    scheduled_publish_time: isoPublishAt,
    scheduling_timezone: timezone || DEFAULT_SCHEDULE_TIMEZONE
  });

  activeUploads.set(uploadId, {
    uploadId,
    projectSlug,
    channelKey: resolvedChannelKey,
    status: 'uploading',
    privacyStatus: ledgerPrivacyStatus,
    scheduledPublishTime: isoPublishAt,
    schedulingTimezone: timezone || DEFAULT_SCHEDULE_TIMEZONE,
    bytesUploaded: 0,
    totalBytes: totalBytes,
    progress: 0,
    error: null,
    youtubeUrl: null,
    youtubeVideoId: null
  });

  const youtube = google.youtube({ version: 'v3', auth: oauth2Client });

  // Prepare tags array
  const tagsArray = typeof tags === 'string'
    ? tags.split(',').map(t => t.trim()).filter(Boolean)
    : tags;

  const resource = {
    snippet: {
      title: title.slice(0, 100), // YouTube title max 100 chars
      description: description || '',
      tags: tagsArray,
      categoryId: categoryId || '27',
      defaultLanguage: defaultLanguage || 'en'
    },
    status: {
      privacyStatus: apiPrivacyStatus, // NON-NEGOTIABLE SAFETY: default private
      selfDeclaredMadeForKids: false
    }
  };

  // If scheduled publication is set, transmit publishAt alongside private privacyStatus
  if (isScheduledMode && isoPublishAt) {
    resource.status.publishAt = isoPublishAt;
  }

  console.log(`[YouTube Upload] Starting upload of ${videoFilePath} to YouTube (${ledgerPrivacyStatus})...`);

  // Asynchronous upload execution
  (async () => {
    try {
      const response = await youtube.videos.insert(
        {
          part: ['snippet', 'status'],
          requestBody: resource,
          media: {
            body: fs.createReadStream(videoFilePath)
          }
        },
        {
          onUploadProgress: (evt) => {
            const bytesUploaded = evt.bytesRead;
            const progress = Math.min(99, Math.round((bytesUploaded / totalBytes) * 100));
            activeUploads.set(uploadId, {
              uploadId,
              projectSlug,
              channelKey: resolvedChannelKey,
              status: 'uploading',
              privacyStatus: ledgerPrivacyStatus,
              scheduledPublishTime: isoPublishAt,
              schedulingTimezone: timezone || 'America/New_York',
              bytesUploaded,
              totalBytes,
              progress,
              error: null
            });
            UploadLedger.update(uploadId, { bytes_uploaded: bytesUploaded });
          }
        }
      );

      const videoId = response.data.id;
      const videoUrl = `https://youtu.be/${videoId}`;
      const apiReturnedPrivacy = response.data?.status?.privacyStatus || apiPrivacyStatus;
      const apiReturnedPublishAt = response.data?.status?.publishAt || isoPublishAt;

      // Upload custom thumbnail if provided and within YouTube's 2MB thumbnail limit
      if (thumbnailPath && fs.existsSync(thumbnailPath)) {
        try {
          const thumbSize = fs.statSync(thumbnailPath).size;
          if (thumbSize <= 2 * 1024 * 1024) {
            console.log(`[YouTube Upload] Setting thumbnail from ${thumbnailPath}...`);
            await youtube.thumbnails.set({
              videoId: videoId,
              media: {
                body: fs.createReadStream(thumbnailPath)
              }
            });
          } else {
            console.warn(`[YouTube Upload] Skipping thumbnail upload (${(thumbSize / (1024 * 1024)).toFixed(2)} MB exceeds 2 MB limit).`);
          }
        } catch (thumbErr) {
          console.warn('[YouTube Upload] Thumbnail set warning:', thumbErr.message);
        }
      }

      const finalStatus = apiReturnedPublishAt ? 'scheduled' : 'success';
      const finalPrivacy = apiReturnedPublishAt ? 'scheduled' : apiReturnedPrivacy;

      activeUploads.set(uploadId, {
        uploadId,
        projectSlug,
        channelKey: resolvedChannelKey,
        status: finalStatus,
        privacyStatus: finalPrivacy,
        scheduledPublishTime: apiReturnedPublishAt || null,
        schedulingTimezone: timezone || 'America/New_York',
        bytesUploaded: totalBytes,
        totalBytes,
        progress: 100,
        youtubeVideoId: videoId,
        youtubeUrl: videoUrl,
        error: null
      });

      UploadLedger.update(uploadId, {
        youtube_video_id: videoId,
        youtube_url: videoUrl,
        privacy_status: apiReturnedPrivacy,
        status: finalStatus,
        bytes_uploaded: totalBytes,
        scheduled_publish_time: apiReturnedPublishAt || null,
        scheduling_timezone: timezone || 'America/New_York',
        scheduling_confirmed_at: apiReturnedPublishAt ? new Date().toISOString() : null
      });

      ProjectMeta.save(projectSlug, {
        channel_key: resolvedChannelKey,
        privacy_status: finalPrivacy,
        scheduled_publish_time: apiReturnedPublishAt || null,
        scheduling_timezone: timezone || 'America/New_York',
        youtube_status: apiReturnedPublishAt ? 'scheduled' : (apiReturnedPrivacy === 'public' ? 'published' : apiReturnedPrivacy),
        youtube_published_at: apiReturnedPrivacy === 'public' ? new Date().toISOString() : null
      });

      // Sync linked series episode & verified YouTube playlist (if explicitly linked)
      try {
        const serInfo = getEpisodeByProjectSlug(projectSlug);
        let linkedPlaylistId = serInfo?.episode?.youtube?.playlistId || serInfo?.series?.youtubePlaylistId || null;

        if (linkedPlaylistId) {
          const existingItems = YouTubePlaylistItems.getByPlaylist(linkedPlaylistId);
          const alreadyInPlaylist = existingItems.some(it => it.video_id === videoId);
          if (!alreadyInPlaylist) {
            const { addVideoToPlaylist } = require('./youtube_manage');
            const plRes = await addVideoToPlaylist({ playlistId: linkedPlaylistId, videoId, port, channelKey: resolvedChannelKey });
            if (plRes?.requiresPermissionUpgrade) {
              console.warn('[YouTube Upload] Skipped playlist auto-association: permission upgrade needed.');
            }
          }
        }

        syncEpisodeWithYouTubeState(projectSlug, {
          videoId,
          privacyStatus: apiReturnedPrivacy || 'private',
          publishAt: apiReturnedPublishAt || null,
          playlistId: linkedPlaylistId
        });
      } catch (serErr) {
        console.warn('[YouTube Upload] Series sync warning:', serErr.message);
      }

      ActivityLog.add(
        'YOUTUBE_UPLOAD',
        projectSlug,
        apiReturnedPublishAt ? `Video Scheduled for YouTube Release (${timezone})` : `Video Uploaded to YouTube (${apiReturnedPrivacy.toUpperCase()})`,
        apiReturnedPublishAt ? `Scheduled for: ${apiReturnedPublishAt} (${videoUrl})` : `Video URL: ${videoUrl}`
      );

      console.log(`[YouTube Upload] Success! Video ID: ${videoId} (${videoUrl}) [Status: ${finalStatus}, Privacy: ${apiReturnedPrivacy}]`);
    } catch (uploadError) {
      console.error('[YouTube Upload Error]:', uploadError.message);
      const errMsg = uploadError.message || 'YouTube upload failed';
      activeUploads.set(uploadId, {
        uploadId,
        projectSlug,
        status: 'failed',
        privacyStatus: ledgerPrivacyStatus,
        error: errMsg,
        progress: 0
      });
      UploadLedger.update(uploadId, {
        status: 'failed',
        error_message: errMsg
      });
      ActivityLog.add(
        'YOUTUBE_UPLOAD_FAILED',
        projectSlug,
        'YouTube Upload Failed',
        errMsg
      );
    }
  })();

  return {
    uploadId,
    message: 'Upload started'
  };
}

function getUploadProgress(uploadId) {
  if (activeUploads.has(uploadId)) {
    return activeUploads.get(uploadId);
  }
  const dbRecord = UploadLedger.get(uploadId);
  if (dbRecord) {
    const progress = dbRecord.total_bytes > 0
      ? Math.round((dbRecord.bytes_uploaded / dbRecord.total_bytes) * 100)
      : (dbRecord.status === 'success' || dbRecord.status === 'scheduled' ? 100 : 0);
    return {
      uploadId: dbRecord.id,
      projectSlug: dbRecord.project_slug,
      status: dbRecord.status,
      bytesUploaded: dbRecord.bytes_uploaded,
      totalBytes: dbRecord.total_bytes,
      progress,
      youtubeVideoId: dbRecord.youtube_video_id,
      youtubeUrl: dbRecord.youtube_url,
      scheduledPublishTime: dbRecord.scheduled_publish_time,
      schedulingTimezone: dbRecord.scheduling_timezone,
      error: dbRecord.error_message
    };
  }
  return null;
}

/**
 * Schedules an existing private YouTube video for automatic future publication.
 * Uses the official YouTube Data API v3 (status.publishAt with privacyStatus: private).
 * Carefully preserves all existing snippet properties (title, description, tags, etc.)
 */
async function scheduleExistingVideo({ projectSlug, videoId, scheduledPublishTime, timezone = DEFAULT_SCHEDULE_TIMEZONE, port = 4242, channelKey = null }) {
  if (!scheduledPublishTime) {
    throw new Error('A future publication date and time is required for scheduling.');
  }

  const pubDate = new Date(scheduledPublishTime);
  if (isNaN(pubDate.getTime()) || pubDate.getTime() <= Date.now()) {
    throw new Error('Publication time must be in the future.');
  }

  const isoPublishAt = pubDate.toISOString();

  const resolvedChannelKey = channelKey || ProjectMeta.get(projectSlug)?.channel_key || null;
  const oauth2Client = getOAuthClient(port, resolvedChannelKey);
  if (!oauth2Client) {
    throw new Error('YouTube channel is not connected. Please authorize your channel in YouTube Studio Hub first.');
  }

  const youtube = google.youtube({ version: 'v3', auth: oauth2Client });

  // 1. Fetch current video resource to preserve existing snippet
  const videoRes = await youtube.videos.list({
    part: ['snippet', 'status'],
    id: [videoId]
  });

  if (!videoRes.data.items || videoRes.data.items.length === 0) {
    throw new Error(`YouTube video ID "${videoId}" not found on channel.`);
  }

  const currentVideo = videoRes.data.items[0];
  const currentSnippet = currentVideo.snippet;

  // Invariant: Cannot schedule already-public video
  if (currentVideo.status.privacyStatus === 'public') {
    throw new Error('This video is already public. YouTube does not allow retroactive scheduling of public videos.');
  }

  // 2. Update with scheduled release
  const updateRes = await youtube.videos.update({
    part: ['snippet', 'status'],
    requestBody: {
      id: videoId,
      snippet: {
        title: currentSnippet.title,
        description: currentSnippet.description,
        tags: currentSnippet.tags,
        categoryId: currentSnippet.categoryId,
        defaultLanguage: currentSnippet.defaultLanguage
      },
      status: {
        privacyStatus: 'private',
        publishAt: isoPublishAt,
        selfDeclaredMadeForKids: false
      }
    }
  });

  const confirmedPublishAt = updateRes.data.status?.publishAt || isoPublishAt;

  // 3. Persist confirmed schedule to SQLite
  ProjectMeta.save(projectSlug, {
    scheduled_publish_time: confirmedPublishAt,
    scheduling_timezone: timezone,
    youtube_status: 'scheduled'
  });

  try {
    syncEpisodeWithYouTubeState(projectSlug, {
      videoId,
      privacyStatus: 'private',
      publishAt: confirmedPublishAt
    });
  } catch (_) {}

  const existingUploads = UploadLedger.getByProject(projectSlug);
  if (existingUploads.length > 0) {
    UploadLedger.update(existingUploads[0].id, {
      status: 'scheduled',
      scheduled_publish_time: confirmedPublishAt,
      scheduling_timezone: timezone,
      scheduling_confirmed_at: new Date().toISOString()
    });
  }

  ActivityLog.add(
    'YOUTUBE_SCHEDULED',
    projectSlug,
    'Video Publication Scheduled on YouTube',
    `Confirmed by YouTube for release at ${confirmedPublishAt} (${timezone})`
  );

  return {
    success: true,
    videoId,
    publishAt: confirmedPublishAt,
    timezone,
    status: 'scheduled'
  };
}

/**
 * Cancels a scheduled publication on YouTube, returning video to standard private status.
 */
async function cancelScheduledVideo({ projectSlug, videoId, port = 4242, channelKey = null }) {
  const resolvedChannelKey = channelKey || ProjectMeta.get(projectSlug)?.channel_key || null;
  const oauth2Client = getOAuthClient(port, resolvedChannelKey);
  if (!oauth2Client) {
    throw new Error('YouTube channel is not connected. Please connect in YouTube Studio Hub.');
  }

  const youtube = google.youtube({ version: 'v3', auth: oauth2Client });
  const videoRes = await youtube.videos.list({
    part: ['snippet', 'status'],
    id: [videoId]
  });

  if (!videoRes.data.items || videoRes.data.items.length === 0) {
    throw new Error(`YouTube video ID "${videoId}" not found.`);
  }

  const currentVideo = videoRes.data.items[0];
  const currentSnippet = currentVideo.snippet;

  // Clear publishAt and enforce private
  await youtube.videos.update({
    part: ['snippet', 'status'],
    requestBody: {
      id: videoId,
      snippet: {
        title: currentSnippet.title,
        description: currentSnippet.description,
        tags: currentSnippet.tags,
        categoryId: currentSnippet.categoryId,
        defaultLanguage: currentSnippet.defaultLanguage
      },
      status: {
        privacyStatus: 'private',
        publishAt: null,
        selfDeclaredMadeForKids: false
      }
    }
  });

  ProjectMeta.save(projectSlug, {
    scheduled_publish_time: null,
    youtube_status: 'private'
  });

  try {
    syncEpisodeWithYouTubeState(projectSlug, {
      videoId,
      privacyStatus: 'private',
      publishAt: null
    });
  } catch (_) {}

  const existingUploads = UploadLedger.getByProject(projectSlug);
  if (existingUploads.length > 0) {
    UploadLedger.update(existingUploads[0].id, {
      status: 'success',
      scheduled_publish_time: null,
      scheduling_confirmed_at: null
    });
  }

  ActivityLog.add(
    'YOUTUBE_SCHEDULE_CANCELLED',
    projectSlug,
    'Scheduled Release Cancelled on YouTube',
    'Reverted video to private status'
  );

  return { success: true, message: 'Scheduled release cancelled. Video reverted to private.' };
}

/**
 * Returns list of upcoming scheduled releases across all projects.
 */
async function getScheduleList(port = 4242, channelKey = null) {
  const { scanAllProjects } = require('./scanner');
  let projects = scanAllProjects();
  if (channelKey && channelKey !== 'all') {
    projects = projects.filter(p => p.channelKey === channelKey);
  }
  const scheduledItems = [];

  for (const p of projects) {
    const meta = p.metadata || {};
    const latestUpload = p.latestUpload;
    const scheduledTime = meta.scheduledPublishTime || latestUpload?.scheduledPublishTime;

    if (scheduledTime) {
      const pubDate = new Date(scheduledTime);
      const isPast = pubDate.getTime() <= Date.now();
      scheduledItems.push({
        projectSlug: p.slug,
        channelKey: p.channelKey,
        title: meta.youtubeTitle || p.title,
        thumbnail: p.contactSheetPath ? `/api/media/contact-sheet/${p.slug}` : null,
        scheduledPublishTime: scheduledTime,
        schedulingTimezone: meta.schedulingTimezone || DEFAULT_SCHEDULE_TIMEZONE,
        youtubeVideoId: meta.youtubeVideoId,
        youtubeUrl: meta.youtubeUrl,
        status: isPast ? 'published' : 'scheduled',
        hasRenderedVideo: p.hasRenderedVideo,
        duration: p.videoStream?.duration || 0,
        confirmedAt: latestUpload?.scheduling_confirmed_at || null
      });
    }
  }

  // Sort upcoming chronologically
  scheduledItems.sort((a, b) => new Date(a.scheduledPublishTime) - new Date(b.scheduledPublishTime));

  return scheduledItems;
}

const { syncChannelVideos, parseIsoDuration } = require('./youtube_sync');
const { 
  getGrantedPermissions,
  updateVideoVisibility, 
  updateVideoMetadata, 
  updateVideoThumbnail,
  syncPlaylists,
  createPlaylist,
  getPlaylistVideos,
  addVideoToPlaylist,
  removeVideoFromPlaylist
} = require('./youtube_manage');
const { getChannelAnalytics, getVideoAnalytics, exportAnalyticsCSV } = require('./youtube_analytics');
const { getChannelComments, replyToComment, moderateComment, listVideoCaptions } = require('./youtube_comments');

module.exports = {
  SCOPES,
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
  parseIsoDuration,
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
};
