const { google } = require('googleapis');
const { YouTubeAuth, YouTubeOAuthApps } = require('./db');

const SCOPES = [
  'https://www.googleapis.com/auth/youtube.upload',
  'https://www.googleapis.com/auth/youtube.readonly',
  'https://www.googleapis.com/auth/youtube.force-ssl',
  'https://www.googleapis.com/auth/yt-analytics.readonly'
];

function getRedirectUri(port = 4242) {
  return `http://127.0.0.1:${port}/api/youtube/oauth/callback`;
}

function encodeOAuthState(obj) {
  if (!obj || typeof obj !== 'object') return undefined;
  return Buffer.from(JSON.stringify(obj), 'utf8').toString('base64url');
}

function decodeOAuthState(raw) {
  if (!raw || typeof raw !== 'string') return {};
  try {
    return JSON.parse(Buffer.from(raw, 'base64url').toString('utf8')) || {};
  } catch (_) {
    return {};
  }
}

function getOAuthClient(port = 4242, channelKey = null) {
  const authRecord = YouTubeAuth.get(channelKey);
  if (!authRecord) return null;

  const appCreds = authRecord.oauth_app_id ? YouTubeOAuthApps.get(authRecord.oauth_app_id) : null;
  const clientId = authRecord.client_id || appCreds?.client_id;
  const clientSecret = authRecord.client_secret || appCreds?.client_secret;
  if (!clientId || !clientSecret) {
    return null;
  }

  const oauth2Client = new google.auth.OAuth2(
    clientId,
    clientSecret,
    getRedirectUri(port)
  );

  if (authRecord.access_token || authRecord.refresh_token) {
    oauth2Client.setCredentials({
      access_token: authRecord.access_token || undefined,
      refresh_token: authRecord.refresh_token || undefined,
      expiry_date: authRecord.expiry_date || undefined,
      token_type: authRecord.token_type || undefined,
      scope: authRecord.scope || undefined
    });

    // Auto-update refreshed tokens in local SQLite database for this exact channel
    oauth2Client.on('tokens', (tokens) => {
      console.log(`[YouTube Auth] Refreshed tokens received from Google (${authRecord.channel_key || authRecord.id})`);
      YouTubeAuth.saveTokens(tokens, {}, authRecord.channel_key || authRecord.id, authRecord.oauth_app_id || 'default');
    });
  }

  return oauth2Client;
}

function getAuthUrl(clientId, clientSecret, port = 4242, scopeOverride = null, stateObj = null) {
  const oauth2Client = new google.auth.OAuth2(
    clientId,
    clientSecret,
    getRedirectUri(port)
  );

  const authParams = {
    access_type: 'offline', // ensures refresh_token is returned
    prompt: 'consent select_account', // forces account chooser and consent (supports different emails!)
    scope: scopeOverride || SCOPES
  };
  const encodedState = encodeOAuthState(stateObj);
  if (encodedState) {
    authParams.state = encodedState;
  }

  return oauth2Client.generateAuthUrl(authParams);
}

module.exports = {
  SCOPES,
  getRedirectUri,
  encodeOAuthState,
  decodeOAuthState,
  getOAuthClient,
  getAuthUrl
};
