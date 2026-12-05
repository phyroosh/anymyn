import React, { useState, useEffect, useRef } from 'react';
import {
  Upload,
  FolderKanban,
  Calendar,
  Film,
  Layers,
  ListVideo,
  BarChart3,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Settings,
  Sun,
  Moon,
  ChevronDown,
  Check,
  Plug,
  Unplug,
  Key,
  Globe,
  Mic,
  Menu
} from 'lucide-react';
import { getStudioTokens } from './ui/StudioPrimitives.jsx';

export const STUDIO_NAV_ITEMS = [
  { id: 'studio', label: 'Studio', icon: Upload, group: 'primary' },
  { id: 'library', label: 'Video Library', icon: FolderKanban, group: 'primary' },
  { id: 'schedule', label: 'Publishing Schedule', icon: Calendar, group: 'primary' },
  { id: 'workspace', label: 'Video Workspace', icon: Film, group: 'primary' },
  { id: 'series', label: 'Series Library', icon: Layers, group: 'secondary' },
  { id: 'playlists', label: 'Playlists', icon: ListVideo, group: 'secondary' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, group: 'secondary' },
  { id: 'comments', label: 'Comments', icon: MessageSquare, group: 'secondary' }
];

function formatTimeAgo(isoString) {
  if (!isoString) return 'Never';
  const elapsedSec = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
  if (Number.isNaN(elapsedSec) || elapsedSec < 0) return 'Just now';
  if (elapsedSec < 60) return 'Just now';
  if (elapsedSec < 3600) return `${Math.floor(elapsedSec / 60)}m ago`;
  if (elapsedSec < 86400) return `${Math.floor(elapsedSec / 3600)}h ago`;
  return new Date(isoString).toLocaleDateString();
}

export function TopUtilityBar({
  setCurrentTab,
  channels = [],
  activeChannelKey = 'anymyn-finance',
  onSelectChannel,
  onOpenSettings,
  youtubeAuth,
  onSyncChannel,
  isSyncing = false,
  onRefresh,
  isRefreshing = false,
  lastSyncedAt,
  theme = 'dark',
  onToggleTheme,
  mobileNavOpen,
  setMobileNavOpen
}) {
  const dark = theme === 'dark';
  const { btnSecondary, btnGhost } = getStudioTokens(dark);
  const [channelMenuOpen, setChannelMenuOpen] = useState(false);
  const [settingsMenuOpen, setSettingsMenuOpen] = useState(false);
  const channelRef = useRef(null);
  const settingsRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (channelRef.current && !channelRef.current.contains(e.target)) setChannelMenuOpen(false);
      if (settingsRef.current && !settingsRef.current.contains(e.target)) setSettingsMenuOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setChannelMenuOpen(false);
        setSettingsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const activeChannel =
    activeChannelKey === 'all'
      ? null
      : channels.find((c) => c.id === activeChannelKey) || channels[0] || null;

  const isConnected = Boolean(youtubeAuth?.authenticated);
  const ytChannel = youtubeAuth?.channel || {};
  const ytDisplayName = ytChannel.channelTitle || ytChannel.title || activeChannel?.youtubeTitle || 'Connected';
  const connectedCount = channels.filter((c) => c.youtubeConnected).length;

  return (
    <header
      className={`sticky top-0 z-30 h-14 px-4 flex items-center justify-between gap-3 border-b backdrop-blur-md transition-colors ${
        dark ? 'bg-[#09090B]/85 border-white/[0.08]' : 'bg-[#F9F9F8]/90 border-zinc-200/80'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => setMobileNavOpen((o) => !o)}
          aria-label="Toggle navigation"
          className={`lg:hidden p-1.5 rounded-lg ${btnGhost}`}
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Brand */}
        <button
          type="button"
          onClick={() => setCurrentTab('studio')}
          className="flex items-center gap-2 shrink-0 group cursor-pointer"
        >
          <img
            src="/anymyn-logo.jpg"
            alt="ANYMYN"
            className="w-6 h-6 rounded-md object-cover border border-white/10"
          />
          <span className="font-semibold text-sm tracking-tight hidden sm:inline">ANYMYN Studio</span>
          <span className="hidden xl:inline-flex items-center gap-1.5 text-[10px] font-mono opacity-55 px-1.5 py-0.5 rounded bg-current/5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            127.0.0.1:4242
          </span>
        </button>

        <span className="opacity-20 hidden sm:inline">/</span>

        {/* Channel Workspace Switcher */}
        {channels.length > 0 && (
          <div ref={channelRef} className="relative">
            <button
              type="button"
              aria-expanded={channelMenuOpen}
              aria-haspopup="menu"
              onClick={() => {
                setChannelMenuOpen((o) => !o);
                setSettingsMenuOpen(false);
              }}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${btnSecondary}`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  activeChannel
                    ? activeChannel.youtubeConnected
                      ? 'bg-emerald-500'
                      : 'bg-amber-500'
                    : 'bg-sky-400'
                }`}
              />
              <span className="max-w-[130px] sm:max-w-[180px] truncate">
                {activeChannel ? activeChannel.name : 'All Channels'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            {channelMenuOpen && (
              <div
                role="menu"
                className={`absolute left-0 mt-2 w-64 rounded-xl p-1.5 shadow-2xl z-40 ${
                  dark ? 'bg-[#141418] border border-white/10' : 'bg-white border border-zinc-200'
                }`}
              >
                <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider opacity-50">
                  Channel Workspace
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setChannelMenuOpen(false);
                    onSelectChannel?.('all');
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors ${
                    activeChannelKey === 'all'
                      ? dark
                        ? 'bg-white/10 text-white font-medium'
                        : 'bg-zinc-100 text-zinc-900 font-medium'
                      : btnGhost
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    All Channels ({channels.length})
                  </span>
                  {activeChannelKey === 'all' && <Check className="w-3.5 h-3.5" />}
                </button>
                <div className={`my-1 border-t ${dark ? 'border-white/[0.08]' : 'border-zinc-100'}`} />
                {channels.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setChannelMenuOpen(false);
                      onSelectChannel?.(ch.id);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors ${
                      activeChannelKey === ch.id
                        ? dark
                          ? 'bg-white/10 text-white font-medium'
                          : 'bg-zinc-100 text-zinc-900 font-medium'
                        : btnGhost
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          ch.youtubeConnected ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                      />
                      <div className="text-left truncate">
                        <div className="truncate">{ch.name}</div>
                        <div className="text-[10px] opacity-55 truncate">
                          {ch.youtubeTitle || ch.niche}
                        </div>
                      </div>
                    </div>
                    {activeChannelKey === ch.id && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                ))}
                <div className={`my-1 border-t ${dark ? 'border-white/[0.08]' : 'border-zinc-100'}`} />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setChannelMenuOpen(false);
                    onOpenSettings?.('channels');
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs text-amber-500 hover:bg-amber-500/10 font-medium"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Manage Channels &amp; Voices
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Global Right Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onSyncChannel}
          disabled={isSyncing}
          title={`Last synced: ${formatTimeAgo(lastSyncedAt)}`}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${btnSecondary}`}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-amber-500' : ''}`} />
          <span className="hidden md:inline">{isSyncing ? 'Syncing…' : 'Sync YouTube'}</span>
          <span className="hidden xl:inline text-[10px] opacity-50 font-mono">
            {formatTimeAgo(lastSyncedAt)}
          </span>
        </button>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          title="Refresh Studio / Project Index"
          aria-label="Refresh Studio Index"
          className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${btnGhost}`}
        >
          <RotateCcw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span className="hidden lg:inline">Refresh Index</span>
        </button>

        {/* YouTube Connection Status */}
        <button
          type="button"
          onClick={() => onOpenSettings?.('channels')}
          className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            !isConnected
              ? dark
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/30 hover:bg-amber-500/25'
                : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
              : dark
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20 hover:bg-emerald-500/20'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
          }`}
        >
          {!isConnected ? (
            <>
              <Unplug className="w-3.5 h-3.5" />
              <span>Connect YouTube</span>
            </>
          ) : (
            <>
              {ytChannel.channelThumbnail || ytChannel.thumbnail ? (
                <img
                  src={ytChannel.channelThumbnail || ytChannel.thumbnail}
                  alt={ytDisplayName}
                  className="w-4 h-4 rounded-full object-cover"
                />
              ) : (
                <Plug className="w-3.5 h-3.5" />
              )}
              <span className="max-w-[120px] truncate">
                {activeChannelKey === 'all' ? `${connectedCount}/${channels.length} Connected` : ytDisplayName}
              </span>
            </>
          )}
        </button>

        {/* Settings Quick Menu */}
        <div ref={settingsRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setSettingsMenuOpen((o) => !o);
              setChannelMenuOpen(false);
            }}
            aria-label="Settings"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${btnGhost}`}
          >
            <Settings className="w-4 h-4" />
          </button>
          {settingsMenuOpen && (
            <div
              role="menu"
              className={`absolute right-0 mt-2 w-60 rounded-xl p-1.5 shadow-2xl z-40 ${
                dark ? 'bg-[#141418] border border-white/10' : 'bg-white border border-zinc-200'
              }`}
            >
              <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider opacity-50">
                Studio Settings
              </div>
              {[
                { tab: 'channels', label: 'Channels & Google Login', icon: Key },
                { tab: 'localization', label: 'Audience & Localization', icon: Globe },
                { tab: 'elevenlabs', label: 'Voiceover API (ElevenLabs)', icon: Mic }
              ].map((item) => (
                <button
                  key={item.tab}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setSettingsMenuOpen(false);
                    onOpenSettings?.(item.tab);
                  }}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-colors ${btnGhost}`}
                >
                  <item.icon className="w-3.5 h-3.5 opacity-70" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          title={`Switch to ${dark ? 'Light' : 'Dark'} mode`}
          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${btnGhost}`}
        >
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
}

export function LeftNavRail({
  currentTab,
  setCurrentTab,
  scheduledCount = 0,
  seriesCount = 0,
  dark = true,
  mobileNavOpen = false,
  setMobileNavOpen
}) {
  const { btnGhost } = getStudioTokens(dark);
  const primaryItems = STUDIO_NAV_ITEMS.filter((i) => i.group === 'primary');
  const secondaryItems = STUDIO_NAV_ITEMS.filter((i) => i.group === 'secondary');

  const isNavActive = (id) =>
    currentTab === id || (id === 'studio' && currentTab === 'dashboard');

  return (
    <aside
      className={`${
        mobileNavOpen ? 'fixed inset-y-14 left-0 z-30 block shadow-2xl' : 'hidden'
      } lg:block w-56 shrink-0 border-r px-3 py-4 overflow-y-auto ${
        dark ? 'bg-[#09090B] border-white/[0.08]' : 'bg-[#F9F9F8] border-zinc-200/80'
      }`}
    >
      <div className="space-y-1">
        {primaryItems.map((item) => {
          const active = isNavActive(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCurrentTab(item.id);
                setMobileNavOpen?.(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? dark
                    ? 'bg-white/10 text-white'
                    : 'bg-zinc-900 text-white'
                  : btnGhost
              }`}
            >
              <span className="flex items-center gap-2.5">
                <item.icon className="w-4 h-4 opacity-80" />
                {item.label}
              </span>
              {item.id === 'schedule' && scheduledCount > 0 && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-white/20' : dark ? 'bg-white/10' : 'bg-zinc-200'
                  }`}
                >
                  {scheduledCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className={`my-4 border-t ${dark ? 'border-white/[0.06]' : 'border-zinc-200/70'}`} />
      <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider opacity-45">
        Channel &amp; Production
      </div>

      <div className="space-y-1">
        {secondaryItems.map((item) => {
          const active = isNavActive(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCurrentTab(item.id);
                setMobileNavOpen?.(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? dark
                    ? 'bg-white/10 text-white'
                    : 'bg-zinc-900 text-white'
                  : btnGhost
              }`}
            >
              <span className="flex items-center gap-2.5">
                <item.icon className="w-4 h-4 opacity-80" />
                {item.label}
              </span>
              {item.id === 'series' && seriesCount > 0 && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-white/20' : dark ? 'bg-white/10' : 'bg-zinc-200'
                  }`}
                >
                  {seriesCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </aside>
  );
}

export default TopUtilityBar;
