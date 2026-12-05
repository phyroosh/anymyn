/**
 * ANYMYN Studio — Official ElevenLabs REST API Client
 * 
 * Provides authenticated communication with ElevenLabs endpoints:
 * - GET  /v1/user/subscription
 * - GET  /v1/voices
 * - GET  /v1/models
 * - POST /v1/text-to-speech/{voice_id}/with-timestamps
 * 
 * Enforces strict API key format validation (warning if Key ID is provided instead of sk_ key),
 * honest error reporting, and never leaks plain-text keys in logs.
 */

const { ElevenLabsConfig } = require('./db');

const ELEVENLABS_BASE_URL = 'https://api.elevenlabs.io/v1';

// Standard fallback models when offline or unconfigured
const STANDARD_TTS_MODELS = [
  {
    model_id: 'eleven_multilingual_v2',
    name: 'Eleven Multilingual v2',
    description: 'State-of-the-art multilingual model with rich emotional delivery and high naturalness. Best for documentary & educational narration.',
    can_do_text_to_speech: true,
    languages: ['en', 'hi', 'es', 'fr', 'de', 'ja', 'it', 'pt'],
    max_characters: 10000
  },
  {
    model_id: 'eleven_flash_v2_5',
    name: 'Eleven Flash v2.5',
    description: 'Ultra-low latency model engineered for speed and cost efficiency while preserving natural cadence.',
    can_do_text_to_speech: true,
    languages: ['en', 'hi', 'es', 'fr', 'de', 'ja'],
    max_characters: 40000
  },
  {
    model_id: 'eleven_turbo_v2_5',
    name: 'Eleven Turbo v2.5',
    description: 'High-quality, low-latency synthesis designed for fast rendering workflows.',
    can_do_text_to_speech: true,
    languages: ['en', 'es', 'fr', 'de', 'it', 'pt'],
    max_characters: 40000
  }
];

// Curated voices catalog including user's chosen Buster voice
const CURATED_DEFAULT_VOICES = [
  {
    voice_id: 'PmelHiOxd6s1PUEdOmwF',
    name: 'Buster - Conversational, Original Eric',
    category: 'cloned / community',
    description: 'Warm, conversational, natural American narrator. Perfect for ANYMYN financial documentaries.',
    labels: { accent: 'american', style: 'conversational', age: 'middle-aged', gender: 'male' },
    preview_url: null
  },
  {
    voice_id: '21m00Tcm4TlvDq8ikWAM',
    name: 'Rachel',
    category: 'premade',
    description: 'Calm, thoughtful, clear professional female narrator.',
    labels: { accent: 'american', style: 'calm', gender: 'female' },
    preview_url: null
  },
  {
    voice_id: 'pNInz6obpgDQGcFmaJgB',
    name: 'Adam',
    category: 'premade',
    description: 'Deep, authoritative, confident documentary narrator.',
    labels: { accent: 'american', style: 'authoritative', gender: 'male' },
    preview_url: null
  }
];

/**
 * Validates the format of an ElevenLabs API key.
 * In ElevenLabs, secret keys begin with 'sk_'.
 * Key IDs (hex strings, 32-64 chars) are displayed in the dashboard list but cannot authenticate.
 */
function validateKeyFormat(key) {
  if (!key || typeof key !== 'string' || !key.trim()) {
    return { valid: false, error: 'API key is required' };
  }
  const cleanKey = key.trim();

  // Check if user accidentally entered the API Key ID (hex string without sk_)
  if (!cleanKey.startsWith('sk_') && /^[0-9a-fA-F]{32,64}$/.test(cleanKey)) {
    return {
      valid: false,
      isKeyId: true,
      error: 'API key ID provided instead of secret API key. In ElevenLabs, the secret key starts with "sk_" and is revealed when you create or rotate a key. Please supply the key starting with "sk_".'
    };
  }

  return { valid: true, cleanKey };
}

/**
 * Resolves the active API key from parameter, DB, or process.env.
 */
function resolveApiKey(overrideKey) {
  if (overrideKey && typeof overrideKey === 'string' && overrideKey.trim()) {
    return overrideKey.trim();
  }
  return ElevenLabsConfig.getEffectiveApiKey();
}

/**
 * Internal authenticated fetch helper.
 */
async function callElevenLabsApi(endpoint, options = {}) {
  const apiKey = resolveApiKey(options.apiKey);
  if (!apiKey) {
    const err = new Error('ElevenLabs API key is not configured. Please configure your API key in Settings.');
    err.code = 'KEY_MISSING';
    err.status = 401;
    throw err;
  }

  const url = endpoint.startsWith('http') ? endpoint : `${ELEVENLABS_BASE_URL}${endpoint}`;
  const headers = {
    'xi-api-key': apiKey,
    'Accept': 'application/json',
    ...(options.headers || {})
  };

  const timeoutMs = options.timeoutMs || 30000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const fetchOptions = {
      method: options.method || 'GET',
      headers,
      signal: controller.signal
    };

    if (options.body) {
      if (typeof options.body === 'object') {
        fetchOptions.headers['Content-Type'] = 'application/json';
        fetchOptions.body = JSON.stringify(options.body);
      } else {
        fetchOptions.body = options.body;
      }
    }

    const response = await fetch(url, fetchOptions);
    clearTimeout(timer);

    if (!response.ok) {
      let errorBody = {};
      try {
        errorBody = await response.json();
      } catch (_) {
        errorBody = { message: await response.text().catch(() => 'Unknown error') };
      }

      const detail = errorBody.detail || errorBody;
      const message = detail.message || (typeof detail === 'string' ? detail : `ElevenLabs API error (${response.status})`);
      const err = new Error(message);
      err.status = response.status;
      err.detail = detail;
      err.code = detail.code || detail.status || 'API_ERROR';
      throw err;
    }

    return await response.json();
  } catch (err) {
    clearTimeout(timer);
    if (err.name === 'AbortError') {
      const timeoutErr = new Error(`ElevenLabs API request timed out after ${Math.round(timeoutMs / 1000)}s`);
      timeoutErr.code = 'TIMEOUT';
      timeoutErr.status = 504;
      throw timeoutErr;
    }
    throw err;
  }
}

/**
 * Fetches user subscription, character quota, and billing tier.
 */
async function getSubscription(apiKey) {
  try {
    const data = await callElevenLabsApi('/user/subscription', { apiKey });
    return {
      tier: data.tier || 'free',
      characterCount: data.character_count || 0,
      characterLimit: data.character_limit || 0,
      canExtendCharacterLimit: Boolean(data.can_extend_character_limit),
      allowedToExtendCharacterLimit: Boolean(data.allowed_to_extend_character_limit),
      nextResetUnix: data.next_character_count_reset_unix || null,
      status: data.status || 'active',
      isRestricted: false
    };
  } catch (err) {
    const isPermission = err.detail?.status === 'missing_permissions' ||
                         (err.message && err.message.toLowerCase().includes('missing the permission')) ||
                         (err.message && err.message.toLowerCase().includes('user_read'));
    if (isPermission) {
      return {
        tier: 'Active (Scoped Key)',
        characterCount: 0,
        characterLimit: 0,
        canExtendCharacterLimit: false,
        allowedToExtendCharacterLimit: false,
        nextResetUnix: null,
        status: 'active',
        isRestricted: true,
        missingPermission: 'user_read'
      };
    }
    throw err;
  }
}

/**
 * Discovers available voices for the authenticated account.
 */
async function getVoices(apiKey) {
  try {
    const data = await callElevenLabsApi('/voices', { apiKey });
    const rawVoices = data.voices || [];

    const voices = rawVoices.map(v => ({
      voice_id: v.voice_id,
      name: v.name,
      category: v.category || 'general',
      description: v.description || '',
      labels: v.labels || {},
      preview_url: v.preview_url || null,
      settings: v.settings || null
    }));

    // Ensure the user's Buster voice is present in the list
    const hasBuster = voices.some(v => v.voice_id === 'PmelHiOxd6s1PUEdOmwF');
    if (!hasBuster) {
      voices.unshift(CURATED_DEFAULT_VOICES[0]);
    }

    return voices;
  } catch (err) {
    // If not authenticated or key is missing voices_read scope, return curated default options so UI remains fully functional
    if (err.code === 'KEY_MISSING' || err.status === 401 || err.detail?.status === 'missing_permissions') {
      return CURATED_DEFAULT_VOICES;
    }
    throw err;
  }
}

/**
 * Discovers available TTS models.
 */
async function getModels(apiKey) {
  try {
    const data = await callElevenLabsApi('/models', { apiKey });
    const rawModels = Array.isArray(data) ? data : (data.models || []);

    const ttsModels = rawModels
      .filter(m => m.can_do_text_to_speech)
      .map(m => ({
        model_id: m.model_id,
        name: m.name,
        description: m.description,
        can_do_text_to_speech: true,
        languages: (m.languages || []).map(l => l.language_id || l),
        max_characters: m.max_characters_request_subscribed_user || m.max_characters_request_free_user || 10000
      }));

    return ttsModels.length > 0 ? ttsModels : STANDARD_TTS_MODELS;
  } catch (err) {
    if (err.code === 'KEY_MISSING' || err.status === 401 || err.detail?.status === 'missing_permissions') {
      return STANDARD_TTS_MODELS;
    }
    throw err;
  }
}

/**
 * Generates speech with character-level timestamps using official with-timestamps endpoint:
 * POST /v1/text-to-speech/{voice_id}/with-timestamps?output_format={format}
 */
async function generateSpeechWithTimestamps({
  apiKey,
  voiceId,
  text,
  modelId = 'eleven_multilingual_v2',
  voiceSettings = {},
  outputFormat = 'mp3_44100_128'
}) {
  if (!text || !text.trim()) {
    throw new Error('Narration text is empty');
  }
  const cleanVoiceId = voiceId || 'PmelHiOxd6s1PUEdOmwF';

  const body = {
    text: text.trim(),
    model_id: modelId,
    voice_settings: {
      stability: typeof voiceSettings.stability === 'number' ? voiceSettings.stability : 0.5,
      similarity_boost: typeof voiceSettings.similarityBoost === 'number' ? voiceSettings.similarityBoost : 0.75,
      style: typeof voiceSettings.style === 'number' ? voiceSettings.style : 0.0,
      use_speaker_boost: voiceSettings.useSpeakerBoost !== false,
      speed: typeof voiceSettings.speed === 'number' ? voiceSettings.speed : 1.0
    }
  };

  const endpoint = `/text-to-speech/${cleanVoiceId}/with-timestamps?output_format=${encodeURIComponent(outputFormat)}`;

  // TTS with timestamps can take 15-45s for long narrations
  try {
    const result = await callElevenLabsApi(endpoint, {
      method: 'POST',
      apiKey,
      body,
      timeoutMs: 90000
    });

    return {
      audioBase64: result.audio_base64,
      alignment: result.alignment || null,
      normalizedAlignment: result.normalized_alignment || null
    };
  } catch (err) {
    if (err.status === 402 || (err.message && err.message.toLowerCase().includes('free users cannot use library voices'))) {
      const customErr = new Error('ElevenLabs Restriction: Community library voices (like Buster) require an active paid ElevenLabs subscription (Starter $5/mo or higher) via the API. However, you can generate with Buster for FREE on the ElevenLabs website! Simply use the Manual Handoff workflow in ANYMYN Studio Workspace.');
      customErr.status = 402;
      customErr.code = 'PAID_PLAN_REQUIRED';
      customErr.detail = err.detail;
      throw customErr;
    }
    throw err;
  }
}

/**
 * Tests connection and updates DB subscription record.
 */
async function testConnection(apiKey) {
  const checkKey = resolveApiKey(apiKey);
  if (!checkKey) {
    return { ok: false, error: 'No API key configured.' };
  }

  const formatCheck = validateKeyFormat(checkKey);
  if (!formatCheck.valid) {
    return { ok: false, error: formatCheck.error, isKeyId: formatCheck.isKeyId };
  }

  try {
    const sub = await getSubscription(checkKey);

    // If key lacks user_read, verify API key against /models endpoint
    if (sub.isRestricted) {
      try {
        await callElevenLabsApi('/models', { apiKey: checkKey });
      } catch (modelErr) {
        if (modelErr.status === 401 && !modelErr.message?.includes('missing the permission')) {
          ElevenLabsConfig.updateSubscription({
            tier: null,
            characterCount: 0,
            characterLimit: 0,
            status: 'error'
          });
          return { ok: false, error: 'Invalid API key. Please check your secret key in ElevenLabs.', status: 401 };
        }
      }

      ElevenLabsConfig.updateSubscription({
        tier: 'Active (Scoped Key)',
        characterCount: 0,
        characterLimit: 0,
        status: 'verified'
      });

      return {
        ok: true,
        isPermissionRestricted: true,
        missingPermission: 'user_read',
        message: 'ElevenLabs API connected successfully! (Note: Key lacks "user_read" permission so live quota details are hidden. To show live quota in Studio, edit the API key in ElevenLabs and enable "user_read").',
        subscription: sub
      };
    }

    ElevenLabsConfig.updateSubscription({
      tier: sub.tier,
      characterCount: sub.characterCount,
      characterLimit: sub.characterLimit,
      status: 'verified'
    });
    return { ok: true, subscription: sub };
  } catch (err) {
    const isPermissionError = err.detail?.status === 'missing_permissions' ||
                              (err.message && err.message.toLowerCase().includes('missing the permission')) ||
                              (err.message && err.message.toLowerCase().includes('user_read'));
    const isKeyIdError = err.detail?.status === 'api_key_id_used_as_api_key' ||
                         (err.message && err.message.includes('API key ID used as API key'));

    if (isPermissionError) {
      // The key is authentic and active, but created with restricted permissions (e.g. missing user_read)
      ElevenLabsConfig.updateSubscription({
        tier: 'Active (Scoped Key)',
        characterCount: 0,
        characterLimit: 0,
        status: 'verified'
      });

      return {
        ok: true,
        isPermissionRestricted: true,
        missingPermission: err.message,
        message: 'ElevenLabs API connected successfully! (Note: Key lacks "user_read" permission so live quota details are hidden. To show live quota in Studio, edit the API key in ElevenLabs and enable "user_read").',
        subscription: {
          tier: 'Active (Scoped Key)',
          characterCount: 0,
          characterLimit: 0,
          isRestricted: true
        }
      };
    }

    let errorMsg = err.message || 'Failed to authenticate with ElevenLabs';
    if (isKeyIdError) {
      errorMsg = 'API key ID provided instead of secret key. ElevenLabs keys start with "sk_". Please generate or copy your secret key from the ElevenLabs dashboard.';
    }

    ElevenLabsConfig.updateSubscription({
      tier: null,
      characterCount: 0,
      characterLimit: 0,
      status: 'error'
    });

    return {
      ok: false,
      error: errorMsg,
      isKeyId: isKeyIdError,
      status: err.status || 500
    };
  }
}

module.exports = {
  validateKeyFormat,
  resolveApiKey,
  getSubscription,
  getVoices,
  getModels,
  generateSpeechWithTimestamps,
  testConnection,
  STANDARD_TTS_MODELS,
  CURATED_DEFAULT_VOICES
};
