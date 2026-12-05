import React, { useState, useEffect, useRef } from 'react';
import {
  Copy,
  Check,
  Upload,
  Plus,
  Trash2,
  Edit3,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Key
} from 'lucide-react';
import { getStudioTokens, copyTextSafe, StatusBadge } from './ui/StudioPrimitives.jsx';
import { DEFAULT_LOCAL_TIMEZONE, TIMEZONE_OPTIONS } from '../utils/studioHelpers.js';

export default function ChannelsSettingsTab({
  channels = [],
  activeChannelKey = 'anymyn-finance',
  voicePresets = [],
  oauthApps = [],
  onSelectChannel,
  onRefreshStudio,
  onRefreshAuth,
  onSyncChannel,
  isSyncing = false,
  showToast,
  dark = true
}) {
  const [panelMode, setPanelMode] = useState(null); // null | 'oauth_apps' | 'add_channel' | 'edit_channel'
  const [inlineMsg, setInlineMsg] = useState(null);
  const [isBusy, setIsBusy] = useState(false);

  const [appLabel, setAppLabel] = useState('');
  const [clientId, setClientId] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [copiedUri, setCopiedUri] = useState(false);

  const [addName, setAddName] = useState('');
  const [addNiche, setAddNiche] = useState('finance');
  const [addVoicePresetId, setAddVoicePresetId] = useState('mako_dramatic');
  const [addOAuthAppId, setAddOAuthAppId] = useState('default');

  const [editForm, setEditForm] = useState(null);

  const jsonInputRef = useRef(null);
  const pollTimerRef = useRef(null);

  const { surfaceSubtle, btnPrimary, btnSecondary, inputCls } = getStudioTokens(dark);
  const redirectUri = 'http://127.0.0.1:4242/api/youtube/oauth/callback';

  useEffect(() => {
    const handleMessage = async (event) => {
      if (event.data?.type === 'ANYMYN_OAUTH_SUCCESS') {
        if (pollTimerRef.current) clearInterval(pollTimerRef.current);
        setPanelMode(null);
        setAddName('');
        const chTitle = event.data.channel?.title || event.data.channelKey || 'Channel';
        setInlineMsg({ type: 'success', text: `Connected "${chTitle}" via Google!` });
        await onRefreshStudio?.();
        await onRefreshAuth?.();
        if (event.data.channelKey) onSelectChannel?.(event.data.channelKey);
        showToast?.(`Connected YouTube channel: ${chTitle}`, 'success');
      }
    };
    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
    };
  }, [onRefreshStudio, onRefreshAuth, onSelectChannel, showToast]);

  const handleCopyUri = () => {
    copyTextSafe(redirectUri, () => {
      setCopiedUri(true);
      showToast?.('Redirect URI copied.', 'success');
      setTimeout(() => setCopiedUri(false), 1800);
    });
  };

  const handleJsonUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const block = parsed.installed || parsed.web || parsed;
        if (!block?.client_id) {
          setInlineMsg({ type: 'error', text: 'Could not find "client_id" in JSON file.' });
          return;
        }
        setClientId(block.client_id);
        setClientSecret(block.client_secret || '');
        if (!appLabel.trim()) {
          setAppLabel(
            block.project_id ? `${block.project_id}` : file.name.replace(/\.json$/i, '').slice(0, 28)
          );
        }
        setInlineMsg({
          type: 'success',
          text: block.client_secret
            ? 'Client ID and Client Secret imported from JSON!'
            : 'Client ID imported! Paste Client Secret below if omitted.'
        });
      } catch (err) {
        setInlineMsg({ type: 'error', text: `Invalid JSON file: ${err.message}` });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSaveClientId = async () => {
    if (!clientId.trim() || !clientSecret.trim()) {
      setInlineMsg({ type: 'error', text: 'Both Client ID and Client Secret are required.' });
      return;
    }
    setIsBusy(true);
    setInlineMsg(null);
    try {
      const nextAppId = `app_${Date.now().toString(36)}`;
      const res = await fetch('/api/youtube/credentials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appOnly: true,
          oauthAppId: nextAppId,
          label: appLabel.trim() || undefined,
          clientId: clientId.trim(),
          clientSecret: clientSecret.trim()
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setInlineMsg({ type: 'error', text: data.error || 'Could not save Client ID.' });
        return;
      }
      setAddOAuthAppId(data.oauthAppId || nextAppId);
      setAppLabel('');
      setClientId('');
      setClientSecret('');
      setInlineMsg({ type: 'success', text: 'Google Client ID saved!' });
      showToast?.('Google Client ID saved', 'success');
      await onRefreshStudio?.();
    } catch (err) {
      setInlineMsg({ type: 'error', text: err.message });
    } finally {
      setIsBusy(false);
    }
  };

  const handleDeleteOAuthApp = async (appId) => {
    try {
      const res = await fetch(`/api/oauth-apps/${encodeURIComponent(appId)}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        showToast?.('Deleted OAuth Client ID', 'info');
        await onRefreshStudio?.();
      } else {
        showToast?.(data.error || 'Could not delete Client ID', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    }
  };

  const launchGoogleLoginPopup = async (authQuery) => {
    setInlineMsg(null);
    const nonce = `n_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    try {
      const res = await fetch(`/api/youtube/auth-url?${authQuery}&nonce=${encodeURIComponent(nonce)}`);
      const data = await res.json();
      if (!res.ok || !data.success || !data.authUrl) {
        setInlineMsg({ type: 'error', text: data.error || 'Could not start Google login.' });
        return;
      }
      window.open(data.authUrl, '_blank', 'width=600,height=720');
      setInlineMsg({
        type: 'info',
        text: 'Google Login window opened — choose your Gmail/channel and allow access.'
      });

      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
      pollTimerRef.current = setInterval(async () => {
        const check = await fetch(`/api/youtube/oauth/result?nonce=${encodeURIComponent(nonce)}`)
          .then((r) => r.json())
          .catch(() => null);
        if (check?.ready) {
          clearInterval(pollTimerRef.current);
          pollTimerRef.current = null;
          setPanelMode(null);
          setAddName('');
          const chTitle = check.channel?.title || check.channelKey;
          setInlineMsg({ type: 'success', text: `Connected "${chTitle}"!` });
          await onRefreshStudio?.();
          await onRefreshAuth?.();
          if (check.channelKey) onSelectChannel?.(check.channelKey);
          showToast?.(`Connected "${chTitle}"`, 'success');
        }
      }, 1500);

      setTimeout(() => {
        if (pollTimerRef.current) {
          clearInterval(pollTimerRef.current);
          pollTimerRef.current = null;
        }
      }, 120000);
    } catch (err) {
      setInlineMsg({ type: 'error', text: err.message });
    }
  };

  const handleGoogleLoginAddChannel = () => {
    const params = new URLSearchParams({
      mode: 'add_channel',
      channelKey: '__new__',
      oauthAppId: addOAuthAppId || 'default',
      channelName: addName.trim(),
      niche: addNiche,
      voicePresetId: addVoicePresetId
    });
    launchGoogleLoginPopup(params.toString());
  };

  const handleSaveOfflineChannel = async () => {
    if (!addName.trim()) {
      setInlineMsg({ type: 'error', text: 'Enter a channel name to save offline.' });
      return;
    }
    setIsBusy(true);
    try {
      const res = await fetch('/api/channels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: addName.trim(),
          niche: addNiche,
          voicePresetId: addVoicePresetId,
          oauthAppId: addOAuthAppId || 'default',
          defaultPublishTime: '00:00',
          defaultTimezone: DEFAULT_LOCAL_TIMEZONE
        })
      });
      const data = await res.json();
      if (!data.success) {
        setInlineMsg({ type: 'error', text: data.error || 'Failed to create channel' });
        return;
      }
      setAddName('');
      setPanelMode(null);
      await onRefreshStudio?.();
      onSelectChannel?.(data.channel.id);
      showToast?.(`Added channel "${data.channel.name}"`, 'success');
    } catch (err) {
      setInlineMsg({ type: 'error', text: err.message });
    } finally {
      setIsBusy(false);
    }
  };

  const handleConnectExistingChannel = (ch) => {
    const params = new URLSearchParams({
      channelKey: ch.id,
      oauthAppId: ch.oauthAppId || 'default'
    });
    launchGoogleLoginPopup(params.toString());
  };

  const handleDisconnectChannel = async (ch) => {
    if (!window.confirm(`Disconnect Google/YouTube login from "${ch.name}"?`)) return;
    await fetch('/api/youtube/disconnect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ channelKey: ch.id })
    });
    setPanelMode(null);
    setEditForm(null);
    await onRefreshStudio?.();
    await onRefreshAuth?.();
    showToast?.(`Disconnected YouTube from "${ch.name}"`, 'info');
  };

  const handleSaveEdit = async () => {
    if (!editForm?.name?.trim()) return;
    setIsBusy(true);
    try {
      const res = await fetch(`/api/channels/${editForm.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editForm.name.trim(),
          niche: editForm.niche,
          voicePresetId: editForm.voicePresetId || null,
          ttsStyle: editForm.ttsStyle,
          disclaimerText: editForm.disclaimerText,
          defaultTimezone: editForm.defaultTimezone,
          oauthAppId: editForm.oauthAppId
        })
      });
      const data = await res.json();
      if (!data.success) {
        setInlineMsg({ type: 'error', text: data.error || 'Could not update channel' });
        return;
      }
      setPanelMode(null);
      setEditForm(null);
      await onRefreshStudio?.();
      showToast?.(`Updated "${data.channel.name}"`, 'success');
    } catch (err) {
      setInlineMsg({ type: 'error', text: err.message });
    } finally {
      setIsBusy(false);
    }
  };

  const handleDelete = async (ch) => {
    if (!window.confirm(`Delete channel "${ch.name}"? Local video files on disk are kept.`)) return;
    const res = await fetch(`/api/channels/${ch.id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!data.success) {
      showToast?.(data.error || 'Could not delete channel', 'error');
      return;
    }
    if (activeChannelKey === ch.id) onSelectChannel?.('anymyn-finance');
    await onRefreshStudio?.();
    showToast?.(`Removed "${ch.name}"`, 'info');
  };

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">Channels ({channels.length})</div>
          <div className="text-xs opacity-60">
            Add a Google Client ID once per email, then sign in to attach any YouTube channel.
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPanelMode(panelMode === 'oauth_apps' ? null : 'oauth_apps')}
            className={`px-3 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer ${btnSecondary}`}
          >
            <Key className="w-3.5 h-3.5" />
            Client IDs ({oauthApps.length})
          </button>
          <button
            type="button"
            onClick={() => setPanelMode(panelMode === 'add_channel' ? null : 'add_channel')}
            className={`px-3 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer ${btnPrimary}`}
          >
            <Plus className="w-3.5 h-3.5" />
            Add Channel
          </button>
        </div>
      </div>

      {inlineMsg && (
        <div
          className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
            inlineMsg.type === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-400'
              : inlineMsg.type === 'error'
                ? 'bg-rose-500/10 border border-rose-500/25 text-rose-400'
                : 'bg-amber-500/10 border border-amber-500/25 text-amber-400'
          }`}
        >
          {inlineMsg.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{inlineMsg.text}</span>
        </div>
      )}

      {/* OAuth Client IDs Panel */}
      {panelMode === 'oauth_apps' && (
        <div className={`rounded-2xl p-4 space-y-3 ${surfaceSubtle}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold">Manage OAuth Client IDs</div>
              <div className="text-[11px] opacity-55 font-mono">{redirectUri}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyUri}
                className={`px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer ${btnSecondary}`}
              >
                {copiedUri ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                Copy Redirect URI
              </button>
              <input
                ref={jsonInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleJsonUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => jsonInputRef.current?.click()}
                className={`px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer ${btnSecondary}`}
              >
                <Upload className="w-3 h-3" />
                Import client_secret_*.json
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              value={appLabel}
              onChange={(e) => setAppLabel(e.target.value)}
              placeholder="Label"
              className={inputCls}
            />
            <input
              type="text"
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              placeholder="Client ID"
              className={inputCls}
            />
            <input
              type="password"
              value={clientSecret}
              onChange={(e) => setClientSecret(e.target.value)}
              placeholder="Client Secret"
              className={inputCls}
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={isBusy || !clientId.trim() || !clientSecret.trim()}
              onClick={handleSaveClientId}
              className={`px-3.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
            >
              Save Client ID
            </button>
          </div>

          {oauthApps.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-current/10">
              {oauthApps.map((app) => (
                <div key={app.id} className="flex items-center justify-between gap-2 text-xs py-1">
                  <div className="min-w-0">
                    <span className="font-medium">{app.label}</span>
                    <span className="opacity-50 font-mono ml-2">{app.clientIdMasked}</span>
                  </div>
                  {app.id !== 'default' && (
                    <button
                      type="button"
                      onClick={() => handleDeleteOAuthApp(app.id)}
                      className="text-rose-400 hover:underline text-[11px] shrink-0 cursor-pointer"
                    >
                      Delete Client ID
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add Channel Panel */}
      {panelMode === 'add_channel' && (
        <div className={`rounded-2xl p-4 space-y-3 ${surfaceSubtle}`}>
          <div className="text-xs font-semibold">Add Channel</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
              placeholder="Channel name (optional for Google)"
              className={inputCls}
            />
            <input
              type="text"
              value={addNiche}
              onChange={(e) => setAddNiche(e.target.value)}
              placeholder="Niche (e.g. finance, lifethings)"
              className={inputCls}
            />
            <select
              value={addVoicePresetId}
              onChange={(e) => setAddVoicePresetId(e.target.value)}
              className={inputCls}
            >
              {voicePresets.map((vp) => (
                <option key={vp.id} value={vp.id}>
                  {vp.label}
                </option>
              ))}
            </select>
          </div>
          {oauthApps.length > 0 && (
            <div>
              <label className="block text-[11px] opacity-60 mb-1">Google OAuth Client ID</label>
              <select
                value={addOAuthAppId}
                onChange={(e) => setAddOAuthAppId(e.target.value)}
                className={`w-full ${inputCls}`}
              >
                {oauthApps.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label} ({a.clientIdMasked})
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <button
              type="button"
              disabled={isBusy}
              onClick={handleSaveOfflineChannel}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${btnSecondary}`}
            >
              Save offline first (connect later)
            </button>
            <button
              type="button"
              onClick={handleGoogleLoginAddChannel}
              className={`px-3.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
            >
              Open Google Login &amp; Select Channel
            </button>
          </div>
        </div>
      )}

      {/* Channel List */}
      <div className="space-y-2.5">
        {channels.map((ch) => {
          const isEditing = panelMode === 'edit_channel' && editForm?.id === ch.id;
          return (
            <div key={ch.id} className={`rounded-2xl p-4 space-y-3 ${surfaceSubtle}`}>
              {!isEditing ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold truncate">{ch.name}</span>
                      <StatusBadge
                        status={ch.youtubeConnected ? 'Connected' : 'Offline'}
                        dark={dark}
                      />
                    </div>
                    <div className="text-xs opacity-60 mt-0.5 truncate">
                      {ch.niche} · {ch.ttsVoiceName || ch.ttsVoiceId || 'Default voice'}
                      {ch.youtubeTitle ? ` · YT: ${ch.youtubeTitle}` : ''}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleConnectExistingChannel(ch)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
                    >
                      {ch.youtubeConnected ? 'Reconnect' : 'Connect Google'}
                    </button>
                    {ch.youtubeConnected && onSyncChannel && (
                      <button
                        type="button"
                        disabled={isSyncing}
                        onClick={onSyncChannel}
                        className={`px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer ${btnSecondary}`}
                      >
                        <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
                        Sync
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setEditForm({
                          id: ch.id,
                          name: ch.name,
                          niche: ch.niche || 'general',
                          voicePresetId: ch.voicePresetId || '',
                          ttsStyle: ch.ttsStyle || '',
                          disclaimerText: ch.disclaimerText || '',
                          defaultTimezone: ch.defaultTimezone || DEFAULT_LOCAL_TIMEZONE,
                          oauthAppId: ch.oauthAppId || 'default',
                          youtubeConnected: ch.youtubeConnected
                        });
                        setPanelMode('edit_channel');
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer ${btnSecondary}`}
                    >
                      <Edit3 className="w-3 h-3" />
                      Edit
                    </button>
                    {channels.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDelete(ch)}
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                        title="Delete channel"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] opacity-55 mb-1">Channel Name</label>
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        className={`w-full ${inputCls}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] opacity-55 mb-1">Niche</label>
                      <input
                        type="text"
                        value={editForm.niche}
                        onChange={(e) => setEditForm({ ...editForm, niche: e.target.value })}
                        className={`w-full ${inputCls}`}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] opacity-55 mb-1">Voice Preset</label>
                    <select
                      value={editForm.voicePresetId}
                      onChange={(e) => setEditForm({ ...editForm, voicePresetId: e.target.value })}
                      className={`w-full ${inputCls}`}
                    >
                      <option value="">Default</option>
                      {voicePresets.map((vp) => (
                        <option key={vp.id} value={vp.id}>
                          {vp.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] opacity-55 mb-1">
                      Default Schedule Timezone (12:00 AM)
                    </label>
                    <select
                      value={editForm.defaultTimezone || DEFAULT_LOCAL_TIMEZONE}
                      onChange={(e) => setEditForm({ ...editForm, defaultTimezone: e.target.value })}
                      className={`w-full ${inputCls}`}
                    >
                      {TIMEZONE_OPTIONS.map((tz) => (
                        <option key={tz.id} value={tz.id}>
                          {tz.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] opacity-55 mb-1">Voice Style Prompt</label>
                    <input
                      type="text"
                      value={editForm.ttsStyle}
                      onChange={(e) => setEditForm({ ...editForm, ttsStyle: e.target.value })}
                      placeholder="Voice style prompt"
                      className={`w-full ${inputCls}`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] opacity-55 mb-1">
                      Description Disclaimer
                    </label>
                    <textarea
                      rows={2}
                      value={editForm.disclaimerText}
                      onChange={(e) => setEditForm({ ...editForm, disclaimerText: e.target.value })}
                      placeholder="YouTube description disclaimer"
                      className={`w-full ${inputCls}`}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {editForm.youtubeConnected ? (
                      <button
                        type="button"
                        onClick={() => handleDisconnectChannel(editForm)}
                        className="px-3 py-1.5 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 cursor-pointer"
                      >
                        Disconnect YouTube
                      </button>
                    ) : (
                      <span />
                    )}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPanelMode(null);
                          setEditForm(null);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${btnSecondary}`}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={handleSaveEdit}
                        className={`px-4 py-1.5 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
