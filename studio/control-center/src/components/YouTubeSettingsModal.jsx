import React, { useState, useEffect } from 'react';
import { Key, Globe, Mic } from 'lucide-react';
import ElevenLabsSettingsTab from './ElevenLabsSettingsTab.jsx';
import LocalizationSettingsTab from './LocalizationSettingsTab.jsx';
import ChannelsSettingsTab from './ChannelsSettingsTab.jsx';
import { getStudioTokens, Modal } from './ui/StudioPrimitives.jsx';

export default function YouTubeSettingsModal({
  isOpen,
  onClose,
  channels = [],
  activeChannelKey = 'anymyn-finance',
  voicePresets = [],
  oauthApps = [],
  onSelectChannel,
  onRefreshStudio,
  showToast,
  onRefreshAuth,
  onSyncChannel,
  isSyncing,
  initialTab = 'channels',
  dark = true
}) {
  const normalizeTab = (t) => (t === 'youtube' || !t ? 'channels' : t);
  const [activeModalTab, setActiveModalTab] = useState(normalizeTab(initialTab));

  useEffect(() => {
    if (isOpen) {
      setActiveModalTab(normalizeTab(initialTab));
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title="Studio Settings"
      subtitle="Localhost workstation configuration (127.0.0.1:4242)"
      dark={dark}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-5">
        <div className={`grid grid-cols-3 p-1 rounded-xl ${dark ? 'bg-zinc-900' : 'bg-zinc-100'}`}>
          {[
            { id: 'channels', label: 'Channels & Google Login', icon: Key },
            { id: 'localization', label: 'Localization', icon: Globe },
            { id: 'elevenlabs', label: 'ElevenLabs / Voiceover API', icon: Mic }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveModalTab(t.id)}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeModalTab === t.id
                  ? dark
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'bg-white text-zinc-900 shadow-sm'
                  : 'opacity-65 hover:opacity-100'
              }`}
            >
              <t.icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{t.label}</span>
            </button>
          ))}
        </div>

        {activeModalTab === 'channels' && (
          <ChannelsSettingsTab
            channels={channels}
            activeChannelKey={activeChannelKey}
            voicePresets={voicePresets}
            oauthApps={oauthApps}
            onSelectChannel={onSelectChannel}
            onRefreshStudio={onRefreshStudio}
            onRefreshAuth={onRefreshAuth}
            onSyncChannel={onSyncChannel}
            isSyncing={isSyncing}
            showToast={showToast}
            dark={dark}
          />
        )}

        {activeModalTab === 'localization' && (
          <LocalizationSettingsTab showToast={showToast} dark={dark} />
        )}

        {activeModalTab === 'elevenlabs' && (
          <ElevenLabsSettingsTab onStatusUpdate={onRefreshStudio} dark={dark} />
        )}
      </div>
    </Modal>
  );
}
