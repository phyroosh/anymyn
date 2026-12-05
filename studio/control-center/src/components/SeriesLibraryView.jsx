import React, { useState, useEffect, useCallback } from 'react';
import {
  Search,
  RefreshCw,
  Plus,
  Link2,
  Copy,
  Layers
} from 'lucide-react';
import {
  getStudioTokens,
  StatusBadge,
  Modal,
  copyTextSafe
} from './ui/StudioPrimitives.jsx';

export default function SeriesLibraryView({
  seriesList = [],
  activeChannelKey = 'anymyn-finance',
  initialSelectedSeriesId = null,
  onSelectSeriesChange,
  onClearInitialSeries,
  onSelectProject,
  onRefreshStudio,
  showToast,
  dark = true
}) {
  const [selectedSeriesId, setSelectedSeriesIdState] = useState(
    initialSelectedSeriesId || (seriesList[0]?.seriesId ?? null)
  );
  const [seriesDetail, setSeriesDetail] = useState(null);
  const [continuity, setContinuity] = useState(null);
  const [availablePlaylists, setAvailablePlaylists] = useState([]);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [isNewSeriesOpen, setIsNewSeriesOpen] = useState(false);
  const [newSeriesForm, setNewSeriesForm] = useState({
    canonicalTitle: '',
    description: '',
    generalTopic: ''
  });

  const [isEditSeriesOpen, setIsEditSeriesOpen] = useState(false);
  const [editSeriesForm, setEditSeriesForm] = useState({
    canonicalTitle: '',
    description: '',
    generalTopic: ''
  });

  const [isNextPartOpen, setIsNextPartOpen] = useState(false);
  const [nextPartConflict, setNextPartConflict] = useState(null);
  const [isSubmittingEpisode, setIsSubmittingEpisode] = useState(false);
  const [nextPartForm, setNextPartForm] = useState({
    partNumber: 1,
    episodeTitle: '',
    centralTopic: '',
    hook: '',
    mainTakeaway: '',
    projectSlug: ''
  });

  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);
  const [playlistMode, setPlaylistMode] = useState('existing');
  const [selectedPlaylistId, setSelectedPlaylistId] = useState('');
  const [newPlaylistTitle, setNewPlaylistTitle] = useState('');
  const [isLinkingPlaylist, setIsLinkingPlaylist] = useState(false);

  const [previewEpisode, setPreviewEpisode] = useState(null);

  const { surface, surfaceSubtle, btnPrimary, btnSecondary, inputCls } = getStudioTokens(dark);

  const setSelectedSeriesId = (id) => {
    setSelectedSeriesIdState(id);
    onSelectSeriesChange?.(id);
  };

  useEffect(() => {
    if (initialSelectedSeriesId) {
      setSelectedSeriesIdState(initialSelectedSeriesId);
      onClearInitialSeries?.();
    }
  }, [initialSelectedSeriesId, onClearInitialSeries]);

  const loadSeriesDetail = useCallback(
    async (id) => {
      if (!id) {
        setSeriesDetail(null);
        setContinuity(null);
        return;
      }
      setIsLoadingDetail(true);
      try {
        const res = await fetch(`/api/series/${encodeURIComponent(id)}`);
        const data = await res.json();
        if (data.success) {
          setSeriesDetail(data.series);
          setContinuity(data.continuity);
          setAvailablePlaylists(data.availablePlaylists || []);
        } else {
          showToast?.(data.error || 'Failed to load series workspace', 'error');
        }
      } catch (err) {
        showToast?.(err.message, 'error');
      } finally {
        setIsLoadingDetail(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    if (selectedSeriesId) {
      loadSeriesDetail(selectedSeriesId);
    }
  }, [selectedSeriesId, loadSeriesDetail]);

  const handleSyncRegistry = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch('/api/series/sync', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        showToast?.('Series registry reconciled with workspace files', 'success');
        await onRefreshStudio?.();
        if (selectedSeriesId) await loadSeriesDetail(selectedSeriesId);
      } else {
        showToast?.(data.error || 'Sync failed', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleCreateSeries = async (e) => {
    e.preventDefault();
    if (!newSeriesForm.canonicalTitle.trim()) return;
    try {
      const res = await fetch('/api/series', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newSeriesForm,
          channelKey: activeChannelKey && activeChannelKey !== 'all' ? activeChannelKey : undefined
        })
      });
      const data = await res.json();
      if (data.success) {
        showToast?.(`Created series "${data.series.canonicalTitle}"`, 'success');
        setIsNewSeriesOpen(false);
        setNewSeriesForm({ canonicalTitle: '', description: '', generalTopic: '' });
        await onRefreshStudio?.();
        setSelectedSeriesId(data.series.seriesId);
      } else {
        showToast?.(data.error || 'Could not create series', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    }
  };

  const openEditSeries = () => {
    if (!seriesDetail) return;
    setEditSeriesForm({
      canonicalTitle: seriesDetail.canonicalTitle || '',
      description: seriesDetail.description || '',
      generalTopic: seriesDetail.generalTopic || ''
    });
    setIsEditSeriesOpen(true);
  };

  const handleSaveSeriesEdit = async (e) => {
    e.preventDefault();
    if (!seriesDetail) return;
    try {
      const res = await fetch(`/api/series/${seriesDetail.seriesId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editSeriesForm)
      });
      const data = await res.json();
      if (data.success) {
        showToast?.('Series details updated', 'success');
        setIsEditSeriesOpen(false);
        await onRefreshStudio?.();
        await loadSeriesDetail(seriesDetail.seriesId);
      } else {
        showToast?.(data.error || 'Update failed', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    }
  };

  const handleSetSeriesStatus = async (status) => {
    if (!seriesDetail) return;
    try {
      const res = await fetch(`/api/series/${seriesDetail.seriesId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        showToast?.(`Series marked as ${status}`, 'success');
        await onRefreshStudio?.();
        await loadSeriesDetail(seriesDetail.seriesId);
      } else {
        showToast?.(data.error || 'Failed to update status', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    }
  };

  const openNextPartModal = () => {
    if (!seriesDetail) return;
    const targetPart = seriesDetail.nextPartNumber || 1;
    const existingForTarget = (seriesDetail.episodes || []).find(
      (e) => e.partNumber === targetPart
    );
    const activeInProd = (seriesDetail.inProgressEpisodes || [])[0] || null;

    setNextPartConflict(
      existingForTarget
        ? { reason: 'duplicate_part', existingEpisode: existingForTarget }
        : activeInProd
          ? { reason: 'episode_in_progress', inProgressEpisode: activeInProd }
          : null
    );

    const suggestedPart = existingForTarget
      ? seriesDetail.nextUnusedPartNumber || targetPart + 1
      : targetPart;
    setNextPartForm({
      partNumber: suggestedPart,
      episodeTitle: `${seriesDetail.canonicalTitle} — Part ${suggestedPart}`,
      centralTopic: '',
      hook: '',
      mainTakeaway: '',
      projectSlug: `${seriesDetail.slug}-part-${suggestedPart}`
    });
    setIsNextPartOpen(true);
  };

  const handleCreateNextEpisode = async (e, { allowWhileInProgress = false } = {}) => {
    e?.preventDefault();
    if (!seriesDetail) return;
    setIsSubmittingEpisode(true);
    setNextPartConflict(null);
    try {
      const res = await fetch(`/api/series/${seriesDetail.seriesId}/episodes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          partNumber: Number(nextPartForm.partNumber),
          episodeTitle: nextPartForm.episodeTitle,
          centralTopic: nextPartForm.centralTopic,
          hook: nextPartForm.hook,
          mainTakeaway: nextPartForm.mainTakeaway,
          projectSlug:
            nextPartForm.projectSlug || `${seriesDetail.slug}-part-${nextPartForm.partNumber}`,
          initialStatus: 'planned',
          allowWhileInProgress
        })
      });
      const data = await res.json();
      if (res.status === 409 || data.conflict) {
        setNextPartConflict(data);
        showToast?.(data.message || 'Part conflict detected', 'error');
        return;
      }
      if (data.success) {
        showToast?.(
          `Registered Part ${data.episode.partNumber}: "${data.episode.episodeTitle}"`,
          'success'
        );
        setIsNextPartOpen(false);
        await onRefreshStudio?.();
        await loadSeriesDetail(seriesDetail.seriesId);
        if (data.episode?.projectSlug && onSelectProject) {
          onSelectProject(data.episode.projectSlug);
        }
      } else {
        showToast?.(data.error || 'Failed to register next episode', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsSubmittingEpisode(false);
    }
  };

  const handleResumeEpisode = async (episode) => {
    if (!seriesDetail || !episode) return;
    try {
      const res = await fetch(
        `/api/series/${seriesDetail.seriesId}/episodes/${episode.episodeId}/status`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'resume' })
        }
      );
      const data = await res.json();
      if (data.success) {
        showToast?.(`Resumed Part ${episode.partNumber}`, 'success');
        setIsNextPartOpen(false);
        await onRefreshStudio?.();
        await loadSeriesDetail(seriesDetail.seriesId);
        if (episode.projectSlug && onSelectProject) {
          onSelectProject(episode.projectSlug);
        }
      } else {
        showToast?.(data.error || 'Failed to resume episode', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    }
  };

  const handleEpisodeStatusChange = async (episode, nextStatus) => {
    if (!seriesDetail || !episode) return;
    try {
      const res = await fetch(
        `/api/series/${seriesDetail.seriesId}/episodes/${episode.episodeId}/status`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: nextStatus })
        }
      );
      const data = await res.json();
      if (data.success) {
        showToast?.(`Part ${episode.partNumber} marked ${nextStatus}`, 'info');
        await loadSeriesDetail(seriesDetail.seriesId);
      } else {
        showToast?.(data.error || 'Failed to update episode status', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    }
  };

  const handleLinkPlaylist = async (e) => {
    e.preventDefault();
    if (!seriesDetail) return;
    setIsLinkingPlaylist(true);
    try {
      const body =
        playlistMode === 'create'
          ? {
              createNew: true,
              title: newPlaylistTitle || seriesDetail.canonicalTitle,
              privacyStatus: 'public'
            }
          : { playlistId: selectedPlaylistId || null };

      const res = await fetch(`/api/series/${seriesDetail.seriesId}/link-playlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (res.status === 409 && data.existingPlaylist) {
        showToast?.(data.message, 'error');
        setPlaylistMode('existing');
        setSelectedPlaylistId(data.existingPlaylist.playlist_id);
        return;
      }
      if (data.success) {
        showToast?.('YouTube playlist linked to series', 'success');
        setIsPlaylistModalOpen(false);
        await onRefreshStudio?.();
        await loadSeriesDetail(seriesDetail.seriesId);
      } else {
        showToast?.(data.error || 'Failed to link playlist', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsLinkingPlaylist(false);
    }
  };

  const filteredSeries = seriesList.filter((s) => {
    const q = searchQuery.toLowerCase().trim();
    if (q) {
      const mTitle = s.canonicalTitle?.toLowerCase().includes(q);
      const mTopic = s.generalTopic?.toLowerCase().includes(q);
      const mSlug = s.slug?.toLowerCase().includes(q);
      if (!mTitle && !mTopic && !mSlug) return false;
    }
    if (statusFilter !== 'all' && s.status !== statusFilter) return false;
    return true;
  });

  const copyAgentPrompt = () => {
    if (!seriesDetail) return;
    const text =
      continuity?.agentPrompt ||
      `Continue the "${seriesDetail.canonicalTitle}" series as Part ${
        seriesDetail.nextPartNumber || (seriesDetail.episodes?.length || 0) + 1
      }.\nTopic: ${seriesDetail.generalTopic || ''}\nPremise: ${seriesDetail.description || ''}`;
    copyTextSafe(text, () => showToast?.('Agent production prompt copied.', 'success'));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Series Library</h1>
          <p className="text-xs opacity-60 mt-0.5">
            Multi-part arcs, playlist linking, and episode production continuity
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSyncRegistry}
            disabled={isSyncing}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            Sync Registry
          </button>
          <button
            type="button"
            onClick={() => setIsNewSeriesOpen(true)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
          >
            <Plus className="w-3.5 h-3.5" />
            New Series
          </button>
        </div>
      </div>

      {/* Top Search & Status Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-45" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search series..."
            className={`w-full pl-9 ${inputCls}`}
          />
        </div>
        <div className="flex items-center gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: 'active', label: 'Active' },
            { id: 'paused', label: 'Paused' },
            { id: 'archived', label: 'Archived' }
          ].map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStatusFilter(st.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                statusFilter === st.id ? btnPrimary : btnSecondary
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {seriesList.length === 0 ? (
        <div className={`rounded-2xl p-12 text-center space-y-3 ${surface}`}>
          <Layers className="w-8 h-8 mx-auto opacity-30" />
          <div className="text-sm font-medium">No series registered yet</div>
          <button
            type="button"
            onClick={() => setIsNewSeriesOpen(true)}
            className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
          >
            Register First Series
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Series List */}
          <div className="lg:col-span-4 space-y-2">
            {filteredSeries.map((ser) => {
              const selected = selectedSeriesId === ser.seriesId;
              return (
                <button
                  key={ser.seriesId}
                  type="button"
                  onClick={() => setSelectedSeriesId(ser.seriesId)}
                  className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer ${
                    selected
                      ? dark
                        ? 'bg-white/[0.08] border border-white/20'
                        : 'bg-white border border-zinc-900 shadow-sm'
                      : `${surface} hover:opacity-90`
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-sm font-semibold truncate">{ser.canonicalTitle}</span>
                    <StatusBadge status={ser.status} dark={dark} />
                  </div>
                  <div className="text-xs opacity-60 truncate">{ser.generalTopic}</div>
                  <div className="text-[11px] font-mono opacity-45 mt-2">
                    {ser.producedCount ?? ser.episodes?.length ?? 0} episodes
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Series Workspace */}
          <div className="lg:col-span-8">
            {isLoadingDetail ? (
              <div className={`rounded-2xl p-10 text-center text-xs opacity-60 ${surface}`}>
                Loading series workspace…
              </div>
            ) : seriesDetail ? (
              <div className={`rounded-2xl p-6 space-y-6 ${surface}`}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-lg font-semibold">{seriesDetail.canonicalTitle}</h2>
                      <StatusBadge status={seriesDetail.status} dark={dark} />
                    </div>
                    <p className="text-xs opacity-70 max-w-xl leading-relaxed">
                      {seriesDetail.description || seriesDetail.generalTopic}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {['active', 'paused', 'archived'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => handleSetSeriesStatus(st)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium capitalize cursor-pointer ${
                          seriesDetail.status === st ? btnPrimary : btnSecondary
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={openEditSeries}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${btnSecondary}`}
                    >
                      Edit Series
                    </button>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={openNextPartModal}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Create Next Part
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNewPlaylistTitle(seriesDetail.canonicalTitle);
                      setSelectedPlaylistId(
                        seriesDetail.youtubePlaylistId || availablePlaylists[0]?.playlist_id || ''
                      );
                      setIsPlaylistModalOpen(true);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    {seriesDetail.youtubePlaylistId ? 'Change Linked Playlist' : 'Link YouTube Playlist'}
                  </button>
                  <button
                    type="button"
                    onClick={copyAgentPrompt}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy Agent Prompt
                  </button>
                </div>

                {/* Episodes List */}
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold uppercase tracking-wider opacity-55">
                    Episodes ({seriesDetail.episodes?.length || 0})
                  </div>
                  {(seriesDetail.episodes || []).map((ep) => (
                    <div
                      key={ep.episodeId}
                      className={`rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 ${surfaceSubtle}`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono opacity-55">PT.{ep.partNumber}</span>
                          <span className="text-sm font-medium truncate">{ep.episodeTitle}</span>
                        </div>
                        <p className="text-xs opacity-60 mt-0.5 truncate">
                          {ep.centralTopic || ep.projectSlug}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <select
                          value={ep.status}
                          onChange={(e) => handleEpisodeStatusChange(ep, e.target.value)}
                          className={`text-xs rounded-lg px-2 py-1 ${
                            dark ? 'bg-zinc-900 border border-white/10' : 'bg-white border border-zinc-200'
                          }`}
                        >
                          {['planned', 'in_progress', 'rendered', 'scheduled', 'published'].map(
                            (st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            )
                          )}
                        </select>
                        <button
                          type="button"
                          onClick={() => setPreviewEpisode(ep)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnSecondary}`}
                        >
                          Preview
                        </button>
                        {ep.projectSlug && onSelectProject ? (
                          <button
                            type="button"
                            onClick={() => onSelectProject(ep.projectSlug)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
                          >
                            Open in Workspace
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleResumeEpisode(ep)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
                          >
                            Resume Episode
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className={`rounded-2xl p-10 text-center text-xs opacity-60 ${surface}`}>
                Select a series on the left to manage its episodes.
              </div>
            )}
          </div>
        </div>
      )}

      {/* New Series Modal */}
      <Modal
        open={isNewSeriesOpen}
        onClose={() => setIsNewSeriesOpen(false)}
        title="New Series"
        dark={dark}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleCreateSeries} className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium mb-1">Series Title</label>
            <input
              type="text"
              required
              value={newSeriesForm.canonicalTitle}
              onChange={(e) => setNewSeriesForm((p) => ({ ...p, canonicalTitle: e.target.value }))}
              placeholder="e.g. Investing Basics"
              className={`w-full ${inputCls}`}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Niche / Topic</label>
            <input
              type="text"
              value={newSeriesForm.generalTopic}
              onChange={(e) => setNewSeriesForm((p) => ({ ...p, generalTopic: e.target.value }))}
              placeholder="e.g. Index funds, compounding, asset allocation"
              className={`w-full ${inputCls}`}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Educational Arc / Premise</label>
            <textarea
              rows={3}
              value={newSeriesForm.description}
              onChange={(e) => setNewSeriesForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Overall educational arc for this series..."
              className={`w-full ${inputCls}`}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsNewSeriesOpen(false)}
              className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnSecondary}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}>
              Create Series
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Series Modal */}
      <Modal
        open={isEditSeriesOpen}
        onClose={() => setIsEditSeriesOpen(false)}
        title="Edit Series"
        dark={dark}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSaveSeriesEdit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium mb-1">Series Title</label>
            <input
              type="text"
              required
              value={editSeriesForm.canonicalTitle}
              onChange={(e) => setEditSeriesForm((p) => ({ ...p, canonicalTitle: e.target.value }))}
              className={`w-full ${inputCls}`}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Topic</label>
            <input
              type="text"
              value={editSeriesForm.generalTopic}
              onChange={(e) => setEditSeriesForm((p) => ({ ...p, generalTopic: e.target.value }))}
              className={`w-full ${inputCls}`}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Description</label>
            <textarea
              rows={3}
              value={editSeriesForm.description}
              onChange={(e) => setEditSeriesForm((p) => ({ ...p, description: e.target.value }))}
              className={`w-full ${inputCls}`}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsEditSeriesOpen(false)}
              className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnSecondary}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}>
              Save Series
            </button>
          </div>
        </form>
      </Modal>

      {/* Create Next Part Modal */}
      <Modal
        open={isNextPartOpen}
        onClose={() => setIsNextPartOpen(false)}
        title={`Create Part ${nextPartForm.partNumber}`}
        subtitle={seriesDetail?.canonicalTitle}
        dark={dark}
        maxWidth="max-w-lg"
      >
        {nextPartConflict ? (
          <div className="space-y-4">
            <div
              className={`p-4 rounded-xl text-xs space-y-1.5 ${
                dark ? 'bg-amber-500/10 border border-amber-500/25' : 'bg-amber-50 border border-amber-200'
              }`}
            >
              <div className="font-semibold text-amber-500">In-progress episode detected</div>
              <p className="opacity-85">
                Part {(nextPartConflict.existingEpisode || nextPartConflict.inProgressEpisode)?.partNumber}{' '}
                is already active. Would you like to resume it or create a new part anyway?
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setNextPartConflict(null)}
                className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnSecondary}`}
              >
                Create Anyway
              </button>
              <button
                type="button"
                onClick={() =>
                  handleResumeEpisode(
                    nextPartConflict.existingEpisode || nextPartConflict.inProgressEpisode
                  )
                }
                className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
              >
                Resume Existing
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => handleCreateNextEpisode(e, { allowWhileInProgress: true })}
            className="space-y-3.5"
          >
            <div>
              <label className="block text-xs font-medium mb-1">Episode Topic</label>
              <input
                type="text"
                required
                value={nextPartForm.centralTopic}
                onChange={(e) => setNextPartForm((p) => ({ ...p, centralTopic: e.target.value }))}
                placeholder="e.g. Building a 6-month emergency buffer using separate liquid buckets"
                className={`w-full ${inputCls}`}
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Opening Hook</label>
              <input
                type="text"
                value={nextPartForm.hook}
                onChange={(e) => setNextPartForm((p) => ({ ...p, hook: e.target.value }))}
                placeholder="e.g. Why one unexpected medical bill wipes out years of investing"
                className={`w-full ${inputCls}`}
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Key Takeaway</label>
              <textarea
                rows={2}
                value={nextPartForm.mainTakeaway}
                onChange={(e) => setNextPartForm((p) => ({ ...p, mainTakeaway: e.target.value }))}
                placeholder="Single memorable takeaway viewers leave with..."
                className={`w-full ${inputCls}`}
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsNextPartOpen(false)}
                className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnSecondary}`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmittingEpisode}
                className={`px-5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
              >
                {isSubmittingEpisode ? 'Creating…' : 'Create Episode'}
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* Link YouTube Playlist Modal */}
      <Modal
        open={isPlaylistModalOpen}
        onClose={() => setIsPlaylistModalOpen(false)}
        title="Link YouTube Playlist"
        subtitle={seriesDetail?.canonicalTitle}
        dark={dark}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleLinkPlaylist} className="space-y-4">
          <div className={`grid grid-cols-2 p-1 rounded-xl ${dark ? 'bg-zinc-900' : 'bg-zinc-100'}`}>
            <button
              type="button"
              onClick={() => setPlaylistMode('existing')}
              className={`py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                playlistMode === 'existing'
                  ? dark
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'bg-white shadow-sm'
                  : 'opacity-65'
              }`}
            >
              Existing Playlist ({availablePlaylists.length})
            </button>
            <button
              type="button"
              onClick={() => setPlaylistMode('create')}
              className={`py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                playlistMode === 'create'
                  ? dark
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'bg-white shadow-sm'
                  : 'opacity-65'
              }`}
            >
              Create New Playlist
            </button>
          </div>

          {playlistMode === 'existing' ? (
            <select
              value={selectedPlaylistId}
              onChange={(e) => setSelectedPlaylistId(e.target.value)}
              className={`w-full ${inputCls}`}
            >
              <option value="">— Unlink Playlist —</option>
              {availablePlaylists.map((p) => (
                <option key={p.playlist_id} value={p.playlist_id}>
                  {p.title}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={newPlaylistTitle}
              onChange={(e) => setNewPlaylistTitle(e.target.value)}
              placeholder={seriesDetail?.canonicalTitle}
              className={`w-full ${inputCls}`}
            />
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsPlaylistModalOpen(false)}
              className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnSecondary}`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLinkingPlaylist}
              className={`px-5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
            >
              {isLinkingPlaylist
                ? 'Linking…'
                : playlistMode === 'existing'
                  ? 'Link Playlist'
                  : 'Create & Link'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Preview Episode Modal */}
      <Modal
        open={Boolean(previewEpisode)}
        onClose={() => setPreviewEpisode(null)}
        title={previewEpisode ? `Part ${previewEpisode.partNumber} — ${previewEpisode.episodeTitle}` : ''}
        subtitle={seriesDetail?.canonicalTitle}
        dark={dark}
        maxWidth="max-w-lg"
      >
        {previewEpisode && (
          <div className="space-y-3 text-xs">
            <div className={`p-3.5 rounded-xl ${surfaceSubtle}`}>
              <div className="opacity-55 uppercase tracking-wider text-[10px] mb-1">Topic</div>
              <div className="text-sm font-medium">{previewEpisode.centralTopic || '—'}</div>
            </div>
            <div className={`p-3.5 rounded-xl ${surfaceSubtle}`}>
              <div className="opacity-55 uppercase tracking-wider text-[10px] mb-1">Opening Hook</div>
              <div className="leading-relaxed">{previewEpisode.hook || '—'}</div>
            </div>
            <div className={`p-3.5 rounded-xl ${surfaceSubtle}`}>
              <div className="opacity-55 uppercase tracking-wider text-[10px] mb-1">Key Takeaway</div>
              <div className="leading-relaxed">{previewEpisode.mainTakeaway || '—'}</div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
