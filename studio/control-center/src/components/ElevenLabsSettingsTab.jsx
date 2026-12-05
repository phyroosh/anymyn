import React, { useState, useEffect, useRef } from 'react';
import { Eye, EyeOff, Play, Pause, CheckCircle2, AlertCircle } from 'lucide-react';
import { getStudioTokens, StatusBadge } from './ui/StudioPrimitives.jsx';

export default function ElevenLabsSettingsTab({ onStatusUpdate, dark = true }) {
  const [config, setConfig] = useState(null);
  const [voices, setVoices] = useState([]);
  const [models, setModels] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [apiKeyInput, setApiKeyInput] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isSavingKey, setIsSavingKey] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);

  const [selectedVoiceId, setSelectedVoiceId] = useState('PmelHiOxd6s1PUEdOmwF');
  const [selectedModelId, setSelectedModelId] = useState('eleven_multilingual_v2');
  const [stability, setStability] = useState(0.5);
  const [similarityBoost, setSimilarityBoost] = useState(0.75);
  const [style, setStyle] = useState(0.0);
  const [speed, setSpeed] = useState(1.0);
  const [useSpeakerBoost, setUseSpeakerBoost] = useState(true);

  const [previewPlaying, setPreviewPlaying] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const audioRef = useRef(null);

  const { surfaceSubtle, btnPrimary, btnSecondary, inputCls } = getStudioTokens(dark);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const [cfgData, vData, mData] = await Promise.all([
          fetch('/api/elevenlabs/config').then((r) => r.json()).catch(() => ({})),
          fetch('/api/elevenlabs/voices').then((r) => r.json()).catch(() => ({})),
          fetch('/api/elevenlabs/models').then((r) => r.json()).catch(() => ({}))
        ]);
        if (cfgData.success && cfgData.config) {
          const c = cfgData.config;
          setConfig(c);
          setSelectedVoiceId(c.defaultVoiceId || 'PmelHiOxd6s1PUEdOmwF');
          setSelectedModelId(c.defaultModelId || 'eleven_multilingual_v2');
          setStability(c.stability ?? 0.5);
          setSimilarityBoost(c.similarityBoost ?? 0.75);
          setStyle(c.style ?? 0.0);
          setSpeed(c.speed ?? 1.0);
          setUseSpeakerBoost(c.useSpeakerBoost !== false);

          if (c.status === 'verified') {
            const sData = await fetch('/api/elevenlabs/subscription')
              .then((r) => r.json())
              .catch(() => ({}));
            if (sData.success) setSubscription(sData.subscription);
          }
        }
        if (vData.success && Array.isArray(vData.voices)) setVoices(vData.voices);
        if (mData.success && Array.isArray(mData.models)) setModels(mData.models);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  const handleSaveCredentials = async () => {
    if (!apiKeyInput.trim()) {
      setStatusMessage({ type: 'error', text: 'Please enter your ElevenLabs API key.' });
      return;
    }
    setIsSavingKey(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/elevenlabs/credentials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: apiKeyInput.trim() })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatusMessage({
          type: 'success',
          text: data.message || 'ElevenLabs API key verified!'
        });
        setConfig(data.config);
        if (data.subscription) setSubscription(data.subscription);
        setApiKeyInput('');
        onStatusUpdate?.();
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Failed to authenticate' });
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: err.message });
    } finally {
      setIsSavingKey(false);
    }
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/elevenlabs/test-connection', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatusMessage({
          type: 'success',
          text:
            data.message ||
            `Connected! Tier: ${data.subscription?.tier || 'active'} (${data.subscription?.characterCount || 0} / ${data.subscription?.characterLimit || '∞'} chars)`
        });
        setConfig(data.config);
        if (data.subscription) setSubscription(data.subscription);
        onStatusUpdate?.();
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Connection test failed.' });
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: err.message });
    } finally {
      setIsTesting(false);
    }
  };

  const handleDisconnect = async () => {
    if (!window.confirm('Disconnect ElevenLabs API credentials?')) return;
    try {
      const res = await fetch('/api/elevenlabs/disconnect', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setConfig(data.config);
        setSubscription(null);
        setApiKeyInput('');
        setStatusMessage({ type: 'success', text: 'ElevenLabs credentials removed.' });
        onStatusUpdate?.();
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  const handleSaveSettings = async () => {
    setIsSavingSettings(true);
    setStatusMessage(null);
    const voiceObj = voices.find((v) => v.voice_id === selectedVoiceId);
    try {
      const res = await fetch('/api/elevenlabs/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          defaultVoiceId: selectedVoiceId,
          defaultVoiceName: voiceObj?.name || config?.defaultVoiceName,
          defaultModelId: selectedModelId,
          stability,
          similarityBoost,
          style,
          useSpeakerBoost,
          speed
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setConfig(data.config);
        setStatusMessage({ type: 'success', text: 'Voiceover production defaults saved.' });
        onStatusUpdate?.();
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Failed to save settings' });
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: err.message });
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleVoicePreview = () => {
    const activeVoice = voices.find((v) => v.voice_id === selectedVoiceId);
    if (previewPlaying) {
      setPreviewPlaying(false);
      audioRef.current?.pause();
      window.speechSynthesis?.cancel();
      return;
    }
    if (activeVoice?.preview_url) {
      if (!audioRef.current) audioRef.current = new Audio();
      audioRef.current.src = activeVoice.preview_url;
      audioRef.current.onended = () => setPreviewPlaying(false);
      audioRef.current.play().then(() => setPreviewPlaying(true)).catch(() => setPreviewPlaying(false));
    } else if (window.speechSynthesis) {
      setPreviewPlaying(true);
      const utter = new SpeechSynthesisUtterance(
        'ANYMYN Studio voice calibration active. Crisp, minimal, documentary cadence.'
      );
      utter.rate = speed || 1;
      utter.onend = () => setPreviewPlaying(false);
      utter.onerror = () => setPreviewPlaying(false);
      window.speechSynthesis.speak(utter);
    }
  };

  if (isLoading) {
    return (
      <div className="py-12 text-center text-xs opacity-60">Loading ElevenLabs settings…</div>
    );
  }

  const isConnected = config?.status === 'verified' || config?.hasKey;

  return (
    <div className="space-y-5">
      {statusMessage && (
        <div
          className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
            statusMessage.type === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-400'
              : 'bg-rose-500/10 border border-rose-500/25 text-rose-400'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* API Key Card */}
      <div className={`rounded-2xl p-4 space-y-3 ${surfaceSubtle}`}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold">ElevenLabs API Key</span>
          <StatusBadge status={isConnected ? 'Connected' : 'Disconnected'} dark={dark} />
        </div>
        {config?.maskedKey && (
          <div className="text-[11px] font-mono opacity-60">
            Stored Key: {config.maskedKey}
            {subscription?.tier ? ` · Tier: ${subscription.tier}` : ''}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder={config?.hasKey ? 'Enter new key to replace…' : 'sk_...'}
              className={`w-full pr-9 font-mono ${inputCls}`}
            />
            <button
              type="button"
              onClick={() => setShowKey((s) => !s)}
              aria-label={showKey ? 'Hide Key' : 'Show Key'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 cursor-pointer"
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <button
            type="button"
            disabled={isSavingKey}
            onClick={handleSaveCredentials}
            className={`px-3 py-2 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
          >
            {isSavingKey ? 'Saving…' : 'Save Key'}
          </button>
          <button
            type="button"
            disabled={isTesting}
            onClick={handleTestConnection}
            className={`px-3 py-2 rounded-lg text-xs cursor-pointer ${btnSecondary}`}
          >
            {isTesting ? 'Testing…' : 'Test Connection'}
          </button>
          {config?.hasKey && (
            <button
              type="button"
              onClick={handleDisconnect}
              className="px-3 py-2 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 cursor-pointer"
            >
              Disconnect
            </button>
          )}
        </div>
      </div>

      {/* Voice, Model & Production Defaults */}
      <div className={`rounded-2xl p-4 space-y-4 ${surfaceSubtle}`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] opacity-60 mb-1">Voice</label>
            <div className="flex gap-2">
              <select
                value={selectedVoiceId}
                onChange={(e) => setSelectedVoiceId(e.target.value)}
                className={`flex-1 ${inputCls}`}
              >
                {voices.map((v) => (
                  <option key={v.voice_id} value={v.voice_id}>
                    {v.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleVoicePreview}
                className={`px-3 py-2 rounded-lg text-xs inline-flex items-center gap-1.5 shrink-0 cursor-pointer ${btnSecondary}`}
              >
                {previewPlaying ? (
                  <Pause className="w-3.5 h-3.5 text-amber-500" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                {previewPlaying ? 'Stop' : 'Preview'}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-[11px] opacity-60 mb-1">Model</label>
            <select
              value={selectedModelId}
              onChange={(e) => setSelectedModelId(e.target.value)}
              className={`w-full ${inputCls}`}
            >
              {models.map((m) => (
                <option key={m.model_id} value={m.model_id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Stability', val: stability, set: setStability, min: 0, max: 1, step: 0.05 },
            {
              label: 'Similarity Boost',
              val: similarityBoost,
              set: setSimilarityBoost,
              min: 0,
              max: 1,
              step: 0.05
            },
            { label: 'Style Exaggeration', val: style, set: setStyle, min: 0, max: 1, step: 0.05 },
            { label: 'Speaking Rate', val: speed, set: setSpeed, min: 0.7, max: 1.3, step: 0.02 }
          ].map((ctrl) => (
            <div key={ctrl.label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="opacity-70">{ctrl.label}</span>
                <span className="font-mono">{ctrl.val}</span>
              </div>
              <input
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                step={ctrl.step}
                value={ctrl.val}
                onChange={(e) => ctrl.set(parseFloat(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={useSpeakerBoost}
              onChange={(e) => setUseSpeakerBoost(e.target.checked)}
              className="accent-amber-500"
            />
            Enable Speaker Boost
          </label>
          <button
            type="button"
            disabled={isSavingSettings}
            onClick={handleSaveSettings}
            className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
          >
            {isSavingSettings ? 'Saving…' : 'Save Voiceover Production Defaults'}
          </button>
        </div>
      </div>
    </div>
  );
}
