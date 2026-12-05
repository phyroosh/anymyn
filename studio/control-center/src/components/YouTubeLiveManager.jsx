import React, { useState, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { CATEGORY_OPTIONS, LANGUAGE_OPTIONS } from '../utils/studioHelpers.js';
import { getStudioTokens, Modal } from './ui/StudioPrimitives.jsx';

export default function YouTubeLiveManager({
  videoId,
  videoData,
  onRefresh,
  onOpenYouTubeSettings,
  showToast,
  dark = true
}) {
  const [video, setVideo] = useState(videoData || null);
  const [isLoading, setIsLoading] = useState(!videoData);
  const [selectedPrivacy, setSelectedPrivacy] = useState(videoData?.privacy_status || 'private');
  const [isUpdatingPrivacy, setIsUpdatingPrivacy] = useState(false);
  const [showPublicConfirm, setShowPublicConfirm] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [category, setCategory] = useState('27');
  const [language, setLanguage] = useState('en');
  const [isSavingMetadata, setIsSavingMetadata] = useState(false);
  const [isUploadingThumb, setIsUploadingThumb] = useState(false);

  const { surface, btnPrimary, btnSecondary, btnGhost, inputCls } = getStudioTokens(dark);

  const fetchVideoDetails = async () => {
    if (!videoId) return;
    setIsLoading(true);
    try {
      const res = await fetch(`/api/youtube/videos/${videoId}`);
      const data = await res.json();
      if (data.success && data.video) {
        setVideo(data.video);
        setSelectedPrivacy(data.video.privacy_status || 'private');
        setTitle(data.video.title || '');
        setDescription(data.video.description || '');
        setCategory(data.video.category_id || '27');
        setLanguage(data.video.default_language || 'en');

        let tagsFormatted = '';
        if (data.video.tags) {
          try {
            const parsed = JSON.parse(data.video.tags);
            tagsFormatted = Array.isArray(parsed) ? parsed.join(', ') : data.video.tags;
          } catch {
            tagsFormatted = data.video.tags;
          }
        }
        setTags(tagsFormatted);
      }
    } catch (err) {
      console.error('Failed to load live YouTube video details:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVideoDetails();
  }, [videoId]);

  const handlePrivacyChange = async (newPrivacy, confirmed = false) => {
    if (newPrivacy === 'public' && !confirmed) {
      setShowPublicConfirm(true);
      return;
    }
    setIsUpdatingPrivacy(true);
    try {
      const res = await fetch(`/api/youtube/videos/${videoId}/visibility`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ privacyStatus: newPrivacy, confirmPublic: confirmed })
      });
      const data = await res.json();
      if (data.success) {
        showToast?.(`Visibility updated to ${newPrivacy.toUpperCase()}`, 'success');
        setShowPublicConfirm(false);
        await fetchVideoDetails();
        onRefresh?.();
      } else if (data.requiresConfirmation) {
        setShowPublicConfirm(true);
      } else if (data.requiresPermissionUpgrade) {
        showToast?.(data.message, 'error');
        onOpenYouTubeSettings?.();
      } else {
        showToast?.(data.error || 'Failed to update visibility', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsUpdatingPrivacy(false);
    }
  };

  const handleSaveLiveMetadata = async () => {
    if (!title.trim()) return;
    setIsSavingMetadata(true);
    try {
      const tagsArray = tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const res = await fetch(`/api/youtube/videos/${videoId}/metadata`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          description,
          tags: tagsArray,
          categoryId: category,
          defaultLanguage: language
        })
      });
      const data = await res.json();
      if (data.success) {
        showToast?.('Saved live metadata changes to YouTube', 'success');
        await fetchVideoDetails();
        onRefresh?.();
      } else if (data.requiresPermissionUpgrade) {
        showToast?.(data.message, 'error');
        onOpenYouTubeSettings?.();
      } else {
        showToast?.(data.error || 'Failed to update live metadata', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsSavingMetadata(false);
    }
  };

  const handleLiveThumbUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingThumb(true);
    try {
      const fd = new FormData();
      fd.append('thumbnail', file);
      const res = await fetch(`/api/youtube/videos/${videoId}/thumbnail`, {
        method: 'POST',
        body: fd
      });
      const data = await res.json();
      if (data.success) {
        showToast?.('Uploaded new live thumbnail to YouTube', 'success');
        await fetchVideoDetails();
        onRefresh?.();
      } else {
        showToast?.(data.error || 'Thumbnail upload failed', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsUploadingThumb(false);
    }
  };

  const handleReset = () => {
    if (!video) return;
    setTitle(video.title || '');
    setDescription(video.description || '');
    setCategory(video.category_id || '27');
    setLanguage(video.default_language || 'en');
    try {
      const parsed = JSON.parse(video.tags || '[]');
      setTags(Array.isArray(parsed) ? parsed.join(', ') : video.tags || '');
    } catch {
      setTags(video.tags || '');
    }
  };

  return (
    <div className={`rounded-2xl p-5 space-y-4 ${surface}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">Live YouTube Manager</h3>
          <p className="text-xs opacity-55 font-mono mt-0.5">
            Video ID: {videoId} {isLoading ? '· Syncing…' : ''}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {['private', 'unlisted', 'public'].map((vOpt) => (
            <button
              key={vOpt}
              type="button"
              disabled={isUpdatingPrivacy}
              onClick={() => handlePrivacyChange(vOpt, vOpt !== 'public')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize cursor-pointer ${
                selectedPrivacy === vOpt ? btnPrimary : btnSecondary
              }`}
            >
              {vOpt}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-[11px] uppercase tracking-wider opacity-55 mb-1">
            Live Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full ${inputCls}`}
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider opacity-55 mb-1">
            Live Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`w-full ${inputCls}`}
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider opacity-55 mb-1">
            Live Tags (comma-separated)
          </label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="e.g. personal finance, investing, money, budget"
            className={`w-full ${inputCls}`}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] uppercase tracking-wider opacity-55 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`w-full ${inputCls}`}
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-wider opacity-55 mb-1">
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className={`w-full ${inputCls}`}
            >
              {LANGUAGE_OPTIONS.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <label
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs cursor-pointer ${btnSecondary}`}
        >
          <ImageIcon className="w-3.5 h-3.5" />
          {isUploadingThumb ? 'Uploading…' : 'Upload Live Thumbnail'}
          <input
            type="file"
            accept="image/png, image/jpeg, image/webp"
            onChange={handleLiveThumbUpload}
            className="hidden"
          />
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${btnGhost}`}
          >
            Reset
          </button>
          <button
            type="button"
            disabled={isSavingMetadata}
            onClick={handleSaveLiveMetadata}
            className={`px-3.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
          >
            {isSavingMetadata ? 'Saving…' : 'Save Live Changes'}
          </button>
        </div>
      </div>

      <Modal
        open={showPublicConfirm}
        onClose={() => setShowPublicConfirm(false)}
        title="Switch Live Video to Public?"
        dark={dark}
        maxWidth="max-w-sm"
      >
        <div className="space-y-4">
          <p className="text-xs opacity-75">
            This video will become immediately visible to all subscribers and YouTube search.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowPublicConfirm(false)}
              className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${btnSecondary}`}
            >
              Keep Private
            </button>
            <button
              type="button"
              disabled={isUpdatingPrivacy}
              onClick={() => handlePrivacyChange('public', true)}
              className={`px-3.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnPrimary}`}
            >
              Confirm Public
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
