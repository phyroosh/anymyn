import React, { useState, useEffect } from 'react';
import {
  ListVideo,
  Plus,
  Trash2,
  ExternalLink,
  RefreshCw,
  Film
} from 'lucide-react';
import { getStudioTokens, StatusBadge, Modal } from './ui/StudioPrimitives.jsx';

export default function PlaylistsView({
  channelVideos = [],
  activeChannelKey = 'anymyn-finance',
  onOpenYouTubeSettings,
  showToast,
  dark = true
}) {
  const [playlists, setPlaylists] = useState([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [playlistItems, setPlaylistItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingItems, setIsLoadingItems] = useState(false);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newPrivacy, setNewPrivacy] = useState('public');
  const [isCreating, setIsCreating] = useState(false);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const [deleteItemTarget, setDeleteItemTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { surface, surfaceSubtle, btnPrimary, btnSecondary, inputCls } = getStudioTokens(dark);
  const chQuery =
    activeChannelKey && activeChannelKey !== 'all'
      ? `channelKey=${encodeURIComponent(activeChannelKey)}`
      : '';

  const selectPlaylist = async (playlist) => {
    setSelectedPlaylist(playlist);
    setIsLoadingItems(true);
    try {
      const res = await fetch(`/api/youtube/playlists/${playlist.playlist_id}/items`);
      const data = await res.json();
      if (data.success) {
        setPlaylistItems(data.items || []);
      }
    } catch (err) {
      console.error('Failed to load playlist items:', err);
    } finally {
      setIsLoadingItems(false);
    }
  };

  const loadPlaylists = async (force = false) => {
    setIsLoading(true);
    try {
      const qs = [force ? 'force=true' : '', chQuery].filter(Boolean).join('&');
      const res = await fetch(`/api/youtube/playlists${qs ? `?${qs}` : ''}`);
      const data = await res.json();
      if (data.success) {
        const list = data.playlists || [];
        setPlaylists(list);
        if (list.length > 0 && !selectedPlaylist) {
          selectPlaylist(list[0]);
        }
      } else {
        showToast?.(data.error || 'Failed to load playlists', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setSelectedPlaylist(null);
    setPlaylistItems([]);
    loadPlaylists();
  }, [activeChannelKey]);

  const handleCreatePlaylist = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setIsCreating(true);
    try {
      const res = await fetch('/api/youtube/playlists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle.trim(),
          description: newDescription.trim(),
          privacyStatus: newPrivacy,
          channelKey: activeChannelKey && activeChannelKey !== 'all' ? activeChannelKey : undefined
        })
      });
      const data = await res.json();
      if (data.success) {
        showToast?.(`Playlist "${newTitle}" created successfully`, 'success');
        setIsCreateOpen(false);
        setNewTitle('');
        setNewDescription('');
        await loadPlaylists(true);
        if (data.playlist) selectPlaylist(data.playlist);
      } else if (data.requiresPermissionUpgrade) {
        showToast?.(data.message, 'error');
        onOpenYouTubeSettings?.();
      } else {
        showToast?.(data.error || 'Failed to create playlist', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsCreating(false);
    }
  };

  const handleAddVideoId = async (videoId) => {
    if (!selectedPlaylist || !videoId) return;
    setIsAdding(true);
    try {
      const res = await fetch(`/api/youtube/playlists/${selectedPlaylist.playlist_id}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoId })
      });
      const data = await res.json();
      if (data.success) {
        showToast?.('Video added to playlist', 'success');
        setIsAddOpen(false);
        await selectPlaylist(selectedPlaylist);
      } else if (data.requiresPermissionUpgrade) {
        showToast?.(data.message, 'error');
        onOpenYouTubeSettings?.();
      } else {
        showToast?.(data.error || 'Failed to add video', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsAdding(false);
    }
  };

  const handleConfirmDeleteItem = async () => {
    if (!deleteItemTarget || !selectedPlaylist) return;
    setIsDeleting(true);
    try {
      const res = await fetch(
        `/api/youtube/playlists/items/${deleteItemTarget.playlist_item_id || deleteItemTarget.playlistItemId}`,
        { method: 'DELETE' }
      );
      const data = await res.json();
      if (data.success) {
        showToast?.('Removed video from playlist', 'info');
        setDeleteItemTarget(null);
        await selectPlaylist(selectedPlaylist);
      } else {
        showToast?.(data.error || 'Failed to remove video', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const existingVideoIdsInPlaylist = new Set(playlistItems.map((it) => it.video_id || it.videoId));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Playlists</h1>
          <p className="text-xs opacity-60 mt-0.5">
            Curate YouTube playlists and attach channel videos
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => loadPlaylists(true)}
            disabled={isLoading}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
          >
            <Plus className="w-3.5 h-3.5" />
            New Playlist
          </button>
        </div>
      </div>

      {playlists.length === 0 ? (
        <div className={`rounded-2xl p-12 text-center space-y-3 ${surface}`}>
          <ListVideo className="w-8 h-8 mx-auto opacity-30" />
          <div className="text-sm font-medium">
            {isLoading ? 'Loading YouTube playlists…' : 'No playlists found'}
          </div>
          {!isLoading && (
            <button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
            >
              Create First Playlist
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Playlists List */}
          <div className="lg:col-span-4 space-y-2">
            {playlists.map((pl) => {
              const active = selectedPlaylist?.playlist_id === pl.playlist_id;
              return (
                <button
                  key={pl.playlist_id}
                  type="button"
                  onClick={() => selectPlaylist(pl)}
                  className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer ${
                    active
                      ? dark
                        ? 'bg-white/[0.08] border border-white/20'
                        : 'bg-white border border-zinc-900 shadow-sm'
                      : `${surface} hover:opacity-90`
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-sm font-semibold truncate">{pl.title}</span>
                    <StatusBadge status={pl.privacy_status || 'public'} dark={dark} />
                  </div>
                  <div className="text-[11px] font-mono opacity-50">
                    {pl.item_count ?? 0} videos
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Playlist Items */}
          <div className="lg:col-span-8">
            {selectedPlaylist && (
              <div className={`rounded-2xl p-5 space-y-4 ${surface}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-semibold">{selectedPlaylist.title}</h2>
                      <StatusBadge status={selectedPlaylist.privacy_status || 'public'} dark={dark} />
                    </div>
                    {selectedPlaylist.description && (
                      <p className="text-xs opacity-60 mt-1">{selectedPlaylist.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`https://www.youtube.com/playlist?list=${selectedPlaylist.playlist_id}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs ${btnSecondary}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      YouTube
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsAddOpen(true)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Video to Playlist
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {isLoadingItems ? (
                    <div className={`rounded-xl p-6 text-xs opacity-55 text-center ${surfaceSubtle}`}>
                      Loading playlist items…
                    </div>
                  ) : playlistItems.length === 0 ? (
                    <div className={`rounded-xl p-6 text-xs opacity-55 text-center ${surfaceSubtle}`}>
                      No videos in this playlist yet.
                    </div>
                  ) : (
                    playlistItems.map((item) => (
                      <div
                        key={item.playlist_item_id || item.video_id}
                        className={`rounded-xl p-2.5 flex items-center justify-between gap-3 ${surfaceSubtle}`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded overflow-hidden bg-black shrink-0 flex items-center justify-center">
                            {item.thumbnail_url ? (
                              <img src={item.thumbnail_url} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <Film className="w-4 h-4 text-zinc-500" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-medium truncate">{item.title}</div>
                            <div className="text-[11px] font-mono opacity-50">{item.video_id}</div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDeleteItemTarget(item)}
                          className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                          title="Remove from playlist"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create Playlist Modal */}
      <Modal
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="New YouTube Playlist"
        dark={dark}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleCreatePlaylist} className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium mb-1">Playlist Title</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Playlist name"
              required
              className={`w-full ${inputCls}`}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Description</label>
            <textarea
              rows={2}
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Optional description"
              className={`w-full ${inputCls}`}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Privacy</label>
            <select
              value={newPrivacy}
              onChange={(e) => setNewPrivacy(e.target.value)}
              className={`w-full ${inputCls}`}
            >
              <option value="public">Public</option>
              <option value="unlisted">Unlisted</option>
              <option value="private">Private</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsCreateOpen(false)}
              className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnSecondary}`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!newTitle.trim() || isCreating}
              className={`px-5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
            >
              {isCreating ? 'Creating…' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Video to Playlist Modal */}
      <Modal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Add Video to Playlist"
        subtitle={selectedPlaylist?.title}
        dark={dark}
        maxWidth="max-w-lg"
      >
        <div className="space-y-2">
          {channelVideos.length === 0 ? (
            <div className="text-xs opacity-60 text-center py-6">
              No synced channel videos available. Sync YouTube first.
            </div>
          ) : (
            channelVideos.map((v) => {
              const alreadyAdded = existingVideoIdsInPlaylist.has(v.video_id);
              return (
                <div
                  key={v.video_id}
                  className={`p-3 rounded-xl flex items-center justify-between gap-3 ${surfaceSubtle}`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">{v.title}</div>
                    <div className="text-[11px] opacity-55 font-mono">
                      {v.video_id} · {v.privacy_status || 'private'}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={alreadyAdded || isAdding}
                    onClick={() => handleAddVideoId(v.video_id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      alreadyAdded ? 'opacity-40 cursor-not-allowed' : btnPrimary
                    }`}
                  >
                    {alreadyAdded ? 'Added' : 'Add'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </Modal>

      {/* Remove Item Confirmation */}
      <Modal
        open={Boolean(deleteItemTarget)}
        onClose={() => setDeleteItemTarget(null)}
        title="Remove Video from Playlist"
        dark={dark}
        maxWidth="max-w-sm"
      >
        <div className="space-y-4">
          <p className="text-xs opacity-75">
            Remove <strong>{deleteItemTarget?.title}</strong> from this playlist? The video itself
            will remain on YouTube.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDeleteItemTarget(null)}
              disabled={isDeleting}
              className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${btnSecondary}`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmDeleteItem}
              disabled={isDeleting}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-rose-600 text-white hover:bg-rose-500 cursor-pointer"
            >
              {isDeleting ? 'Removing…' : 'Remove'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
