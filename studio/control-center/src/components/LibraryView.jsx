import React, { useState, useEffect } from 'react';
import {
  Search,
  X,
  Grid,
  List,
  ExternalLink,
  Film,
  Layers
} from 'lucide-react';
import { getStudioTokens, StatusBadge } from './ui/StudioPrimitives.jsx';

export default function LibraryView({
  projects = [],
  channelVideos = [],
  initialFilters = {},
  onFiltersChange,
  onSelectProject,
  onSelectVideo,
  onLoadInStudio,
  onOpenSeries,
  dark = true
}) {
  const [searchQuery, setSearchQuery] = useState(initialFilters.searchQuery || '');
  const [sourceFilter, setSourceFilter] = useState(initialFilters.sourceFilter || 'all');
  const [statusFilter, setStatusFilter] = useState(initialFilters.statusFilter || 'all');
  const [viewMode, setViewMode] = useState(initialFilters.viewMode || 'grid');

  const { surface, btnPrimary, btnSecondary, btnGhost, inputCls } = getStudioTokens(dark);

  useEffect(() => {
    onFiltersChange?.({ searchQuery, sourceFilter, statusFilter, viewMode });
  }, [searchQuery, sourceFilter, statusFilter, viewMode, onFiltersChange]);

  // Merge local projects & channel videos without duplicates
  const unifiedEntries = [];
  const processedVideoIds = new Set();
  const processedSlugs = new Set();

  for (const p of projects) {
    const meta = p.metadata || {};
    const ytVideoId = meta.youtubeVideoId || p.latestUpload?.youtube_video_id;
    const matchingChannelVideo = ytVideoId
      ? channelVideos.find((v) => v.video_id === ytVideoId)
      : null;

    if (ytVideoId) processedVideoIds.add(ytVideoId);
    processedSlugs.add(p.slug);

    const w = p.probe?.width || p.videoStream?.width || 1080;
    const h = p.probe?.height || p.videoStream?.height || 1920;

    unifiedEntries.push({
      id: `local_${p.slug}`,
      type: ytVideoId ? 'local_and_uploaded' : 'local_only',
      localSlug: p.slug,
      project: p,
      videoId: ytVideoId || null,
      title: meta.youtubeTitle || p.title,
      description: meta.youtubeDescription || '',
      thumbnail:
        p.thumbnail ||
        matchingChannelVideo?.thumbnail_url ||
        (p.renderPath ? `/api/media/thumbnail/${p.slug}` : null),
      aspectRatio: w > h ? '16:9' : '9:16',
      durationFormatted: p.probe?.durationFormatted || matchingChannelVideo?.duration || null,
      privacyStatus:
        matchingChannelVideo?.privacy_status ||
        (meta.scheduledPublishTime ? 'scheduled' : meta.privacyStatus) ||
        'draft',
      publishAt: matchingChannelVideo?.publish_at || meta.scheduledPublishTime || null,
      hasRenderedVideo: Boolean(p.hasRenderedVideo || p.renderReady),
      seriesId: p.series?.seriesId || null,
      seriesLabel: p.series ? `${p.series.seriesTitle} · Pt ${p.series.partNumber}` : null
    });
  }

  for (const v of channelVideos) {
    if (
      !processedVideoIds.has(v.video_id) &&
      (!v.local_project_slug || !processedSlugs.has(v.local_project_slug))
    ) {
      unifiedEntries.push({
        id: `channel_${v.video_id}`,
        type: 'channel_only',
        localSlug: null,
        project: null,
        videoId: v.video_id,
        title: v.title,
        description: v.description || '',
        thumbnail: v.thumbnail_url,
        aspectRatio: '16:9',
        durationFormatted: v.duration
          ? v.duration.replace('PT', '').replace('S', 's').replace('M', 'm ')
          : null,
        privacyStatus: v.publish_at ? 'scheduled' : v.privacy_status || 'private',
        publishAt: v.publish_at || null,
        hasRenderedVideo: false,
        seriesId: null,
        seriesLabel: null
      });
    }
  }

  const filteredEntries = unifiedEntries.filter((item) => {
    const q = searchQuery.toLowerCase().trim();
    if (q) {
      const matchTitle = item.title?.toLowerCase().includes(q);
      const matchSlug = item.localSlug?.toLowerCase().includes(q);
      const matchId = item.videoId?.toLowerCase().includes(q);
      const matchDesc = item.description?.toLowerCase().includes(q);
      if (!matchTitle && !matchSlug && !matchId && !matchDesc) return false;
    }

    if (sourceFilter === 'local' && item.type === 'channel_only') return false;
    if (sourceFilter === 'channel' && item.type === 'local_only') return false;

    const priv = (item.privacyStatus || '').toLowerCase();
    if (statusFilter === 'public' && priv !== 'public') return false;
    if (statusFilter === 'unlisted' && priv !== 'unlisted') return false;
    if (statusFilter === 'private' && (priv !== 'private' || item.publishAt)) return false;
    if (statusFilter === 'scheduled' && !item.publishAt && priv !== 'scheduled') return false;
    if (statusFilter === 'rendered' && !item.hasRenderedVideo) return false;

    return true;
  });

  const localCount = unifiedEntries.filter((e) => e.type !== 'channel_only').length;
  const channelCount = unifiedEntries.filter((e) => e.videoId).length;

  const getDisplayStatus = (item) => {
    const p = (item.privacyStatus || '').toLowerCase();
    if (item.publishAt || p === 'scheduled') return 'Scheduled';
    if (p === 'public') return 'Public';
    if (p === 'unlisted') return 'Unlisted';
    if (p === 'private') return 'Private';
    if (item.hasRenderedVideo) return 'Rendered Master';
    return 'Draft';
  };

  const openWorkspace = (item) => {
    if (item.localSlug) {
      onSelectProject?.(item.localSlug);
    } else if (item.videoId) {
      onSelectVideo?.(item.videoId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Video Library</h1>
          <p className="text-xs opacity-60 mt-0.5">
            {filteredEntries.length} of {unifiedEntries.length} videos across local renders and YouTube
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
            className={`p-2 rounded-lg cursor-pointer ${viewMode === 'grid' ? btnPrimary : btnSecondary}`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="List view"
            className={`p-2 rounded-lg cursor-pointer ${viewMode === 'list' ? btnPrimary : btnSecondary}`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className={`rounded-2xl p-4 space-y-3 ${surface}`}>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, slug, or YouTube ID..."
              className={`w-full pl-9 pr-9 ${inputCls}`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded hover:bg-white/10 opacity-60 hover:opacity-100 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className={`inline-flex p-1 rounded-xl ${dark ? 'bg-zinc-900' : 'bg-zinc-100'}`}>
            {[
              { id: 'all', label: `All Videos (${unifiedEntries.length})` },
              { id: 'channel', label: `YouTube Channel (${channelCount})` },
              { id: 'local', label: `Local Projects (${localCount})` }
            ].map((src) => (
              <button
                key={src.id}
                type="button"
                onClick={() => setSourceFilter(src.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  sourceFilter === src.id
                    ? dark
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'bg-white text-zinc-900 shadow-sm'
                    : 'opacity-65 hover:opacity-100'
                }`}
              >
                {src.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: 'public', label: 'Public' },
            { id: 'unlisted', label: 'Unlisted' },
            { id: 'private', label: 'Private' },
            { id: 'scheduled', label: 'Scheduled' },
            { id: 'rendered', label: 'Rendered Masters' }
          ].map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStatusFilter(st.id)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                statusFilter === st.id
                  ? dark
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'bg-zinc-900 text-white'
                  : dark
                    ? 'bg-white/[0.05] text-zinc-300 hover:bg-white/10'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filteredEntries.length === 0 ? (
        <div className={`rounded-2xl p-12 text-center ${surface}`}>
          <p className="text-sm font-medium">No matching videos</p>
          <p className="text-xs opacity-55 mt-1">
            Adjust your search or status filter to see more projects.
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEntries.map((item) => {
            const st = getDisplayStatus(item);
            return (
              <div key={item.id} className={`rounded-2xl overflow-hidden flex flex-col ${surface}`}>
                <div
                  onClick={() => openWorkspace(item)}
                  className="relative h-48 bg-black overflow-hidden cursor-pointer flex items-center justify-center"
                >
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Film className="w-8 h-8 text-zinc-600" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <StatusBadge status={st} dark={true} />
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 text-[11px] font-mono px-1.5 py-0.5 rounded bg-black/75 text-white">
                    {item.aspectRatio}
                    {item.durationFormatted ? ` · ${item.durationFormatted}` : ''}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold line-clamp-2">{item.title}</h3>
                    <div className="text-[11px] font-mono opacity-50 mt-1 truncate">
                      {item.videoId ? `YT: ${item.videoId}` : item.localSlug}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-current/5">
                    <button
                      type="button"
                      onClick={() => openWorkspace(item)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${btnPrimary}`}
                    >
                      Workspace
                    </button>
                    {item.localSlug && onLoadInStudio && (
                      <button
                        type="button"
                        onClick={() => onLoadInStudio(item.localSlug)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnSecondary}`}
                      >
                        Load in Studio
                      </button>
                    )}
                    {item.seriesId && onOpenSeries && (
                      <button
                        type="button"
                        onClick={() => onOpenSeries(item.seriesId)}
                        className={`px-2 py-1.5 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer ${btnGhost}`}
                      >
                        <Layers className="w-3 h-3 text-amber-500" />
                        Series
                      </button>
                    )}
                    {item.videoId && (
                      <a
                        href={`https://youtube.com/watch?v=${item.videoId}`}
                        target="_blank"
                        rel="noreferrer"
                        className={`ml-auto p-1.5 rounded-lg ${btnGhost}`}
                        title="Open on YouTube"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div
          className={`rounded-2xl divide-y overflow-hidden ${surface} ${
            dark ? 'divide-white/[0.06]' : 'divide-zinc-100'
          }`}
        >
          {filteredEntries.map((item) => {
            const st = getDisplayStatus(item);
            return (
              <div key={item.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-black shrink-0 flex items-center justify-center">
                    {item.thumbnail ? (
                      <img src={item.thumbnail} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <Film className="w-4 h-4 text-zinc-600" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{item.title}</div>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-xs opacity-60">
                      <StatusBadge status={st} dark={dark} />
                      <span className="font-mono">{item.aspectRatio}</span>
                      {item.durationFormatted && (
                        <span className="font-mono">{item.durationFormatted}</span>
                      )}
                      <span className="font-mono truncate">{item.videoId || item.localSlug}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openWorkspace(item)}
                    className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
                  >
                    Workspace
                  </button>
                  {item.localSlug && onLoadInStudio && (
                    <button
                      type="button"
                      onClick={() => onLoadInStudio(item.localSlug)}
                      className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${btnSecondary}`}
                    >
                      Load in Studio
                    </button>
                  )}
                  {item.seriesId && onOpenSeries && (
                    <button
                      type="button"
                      onClick={() => onOpenSeries(item.seriesId)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnGhost}`}
                    >
                      Series
                    </button>
                  )}
                  {item.videoId && (
                    <a
                      href={`https://youtube.com/watch?v=${item.videoId}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`p-1.5 rounded-lg ${btnGhost}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
