import React, { useState, useEffect } from 'react';
import { Sparkles, RotateCcw, Image as ImageIcon } from 'lucide-react';
import { CATEGORY_OPTIONS, LANGUAGE_OPTIONS } from '../utils/studioHelpers.js';
import { getStudioTokens, Modal } from './ui/StudioPrimitives.jsx';

export default function MetadataEditorModal({
  isOpen,
  onClose,
  project,
  onSaveMetadata,
  onGenerateMetadata,
  onRestoreMetadata,
  onRefreshStudio,
  showToast,
  dark = true
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [categoryId, setCategoryId] = useState('27');
  const [defaultLanguage, setDefaultLanguage] = useState('en');
  const [isSyntheticMedia, setIsSyntheticMedia] = useState(true);
  const [thumbFile, setThumbFile] = useState(null);
  const [thumbPreview, setThumbPreview] = useState(null);
  const [clearCustomThumb, setClearCustomThumb] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const [showChapters, setShowChapters] = useState(false);

  const { btnPrimary, btnSecondary, inputCls } = getStudioTokens(dark);

  useEffect(() => {
    if (isOpen && project) {
      const meta = project.metadata || {};
      const resolvedTags = Array.isArray(meta.tags) ? meta.tags.join(', ') : meta.tags || '';
      setTitle(meta.youtubeTitle || project.title || '');
      setDescription(meta.youtubeDescription || '');
      setTags(resolvedTags);
      setCategoryId(meta.categoryId || '27');
      setDefaultLanguage(meta.defaultLanguage || 'en');
      setIsSyntheticMedia(meta.isSyntheticMedia !== undefined ? Boolean(meta.isSyntheticMedia) : true);
      setThumbFile(null);
      setClearCustomThumb(false);
      setThumbPreview(project.thumbnail ? `${project.thumbnail}?t=${Date.now()}` : null);
    }
  }, [
    isOpen,
    project?.slug,
    project?.metadata?.youtubeTitle,
    project?.metadata?.youtubeDescription,
    project?.metadata?.tags
  ]);

  if (!isOpen || !project) return null;

  const meta = project.metadata || {};
  const altTitles = project.alternativeTitles || meta.alternativeTitles || [];
  const chapters = project.chapters || meta.chapters || [];
  const parsedTags = tags
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const handleThumbSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setThumbFile(file);
    setClearCustomThumb(false);
    setThumbPreview(URL.createObjectURL(file));
  };

  const handleResetThumb = () => {
    setThumbFile(null);
    setClearCustomThumb(true);
    setThumbPreview(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast?.('YouTube title cannot be empty.', 'error');
      return;
    }
    setIsSaving(true);
    try {
      if (thumbFile) {
        const fd = new FormData();
        fd.append('thumbnail', thumbFile);
        const thumbRes = await fetch(`/api/projects/${project.slug}/thumbnail`, {
          method: 'POST',
          body: fd
        });
        const thumbData = await thumbRes.json().catch(() => ({}));
        if (!thumbRes.ok || !thumbData.success) {
          throw new Error(thumbData.error || 'Failed to upload custom thumbnail');
        }
      } else if (clearCustomThumb && project.hasCustomThumbnail) {
        await fetch(`/api/projects/${project.slug}/thumbnail`, { method: 'DELETE' });
      }

      await onSaveMetadata(project.slug, {
        youtubeTitle: title.trim(),
        youtubeDescription: description,
        tags: parsedTags,
        categoryId,
        defaultLanguage,
        privacyStatus: meta.privacyStatus || 'private',
        scheduledPublishTime: meta.scheduledPublishTime || null,
        isSyntheticMedia
      });

      if (onRefreshStudio) await onRefreshStudio();
      onClose();
    } catch (err) {
      showToast?.(err.message || 'Failed to save metadata', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleRegenerate = async () => {
    if (!onGenerateMetadata) return;
    setIsRegenerating(true);
    try {
      const res = await onGenerateMetadata(project.slug, true);
      if (res?.metadata) {
        setTitle(res.metadata.title || title);
        setDescription(res.metadata.description || description);
        setTags(
          Array.isArray(res.metadata.tags)
            ? res.metadata.tags.join(', ')
            : res.metadata.tags || tags
        );
        setCategoryId(res.metadata.category || categoryId);
        setDefaultLanguage(res.metadata.language || defaultLanguage);
      }
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleRestore = async () => {
    if (!onRestoreMetadata) return;
    setIsRestoring(true);
    try {
      const res = await onRestoreMetadata(project.slug);
      if (res?.aiMetadata) {
        setTitle(res.aiMetadata.title || '');
        setDescription(res.aiMetadata.description || '');
        setTags(
          Array.isArray(res.aiMetadata.tags)
            ? res.aiMetadata.tags.join(', ')
            : res.aiMetadata.tags || ''
        );
        setCategoryId(res.aiMetadata.category || '27');
        setDefaultLanguage(res.aiMetadata.language || 'en');
      }
    } finally {
      setIsRestoring(false);
    }
  };

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title="Metadata Editor"
      subtitle={project.slug}
      dark={dark}
      maxWidth="max-w-2xl"
      headerActions={
        <>
          {onGenerateMetadata && (
            <button
              type="button"
              onClick={handleRegenerate}
              disabled={isRegenerating}
              className={`px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer ${btnSecondary}`}
            >
              <Sparkles className={`w-3.5 h-3.5 text-amber-500 ${isRegenerating ? 'animate-spin' : ''}`} />
              {isRegenerating ? 'Generating…' : 'Regenerate AI'}
            </button>
          )}
          {meta.isEdited && onRestoreMetadata && (
            <button
              type="button"
              onClick={handleRestore}
              disabled={isRestoring}
              className={`px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer ${btnSecondary}`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restore AI
            </button>
          )}
        </>
      }
    >
      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="meta-title-input" className="text-xs font-medium">
              YouTube Title
            </label>
            <span
              className={`text-[11px] font-mono ${title.length > 60 ? 'text-amber-500' : 'opacity-55'}`}
            >
              {title.length} / 60 rec (100 max)
            </span>
          </div>
          <input
            id="meta-title-input"
            type="text"
            maxLength={100}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter YouTube title..."
            required
            className={`w-full ${inputCls}`}
          />
          {altTitles.length > 0 && (
            <div className="mt-2 space-y-1">
              <div className="text-[11px] opacity-55">Alternative AI Titles:</div>
              <div className="flex flex-wrap gap-1.5">
                {altTitles.map((alt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setTitle(alt)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] text-left transition-colors cursor-pointer ${
                      title === alt ? 'bg-amber-500 text-zinc-950 font-medium' : btnSecondary
                    }`}
                  >
                    {alt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="meta-desc-input" className="text-xs font-medium">
              Description
            </label>
            {chapters.length > 0 && (
              <button
                type="button"
                onClick={() => setShowChapters((s) => !s)}
                className="text-[11px] text-amber-500 hover:underline font-medium cursor-pointer"
              >
                {showChapters ? 'Hide' : 'Show'} Derived Chapters ({chapters.length})
              </button>
            )}
          </div>
          <textarea
            id="meta-desc-input"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Video summary, chapters, sources, and educational disclaimer..."
            className={`w-full ${inputCls}`}
          />
          {showChapters && chapters.length > 0 && (
            <div
              className={`mt-2 p-3 rounded-xl space-y-1 text-xs font-mono ${
                dark ? 'bg-white/[0.03] border border-white/10' : 'bg-zinc-50 border border-zinc-200'
              }`}
            >
              {chapters.map((ch, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-amber-500">{ch.time}</span>
                  <span className="font-sans opacity-80">{ch.title || ch.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="meta-tags-input" className="block text-xs font-medium mb-1">
            Tags (comma-separated)
          </label>
          <input
            id="meta-tags-input"
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="personal finance, money management, investing"
            className={`w-full ${inputCls}`}
          />
          {parsedTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {parsedTags.map((tag, i) => (
                <span
                  key={i}
                  className={`px-2 py-0.5 rounded-full text-[11px] ${
                    dark ? 'bg-white/10 text-zinc-200' : 'bg-zinc-100 text-zinc-700'
                  }`}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="meta-category-select" className="block text-xs font-medium mb-1">
              Category
            </label>
            <select
              id="meta-category-select"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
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
            <label htmlFor="meta-lang-select" className="block text-xs font-medium mb-1">
              Language
            </label>
            <select
              id="meta-lang-select"
              value={defaultLanguage}
              onChange={(e) => setDefaultLanguage(e.target.value)}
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

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={isSyntheticMedia}
              onChange={(e) => setIsSyntheticMedia(e.target.checked)}
              className="accent-amber-500"
            />
            Synthetic / AI Media disclosure
          </label>
          <div className="flex items-center gap-2">
            {thumbPreview && (
              <img
                src={thumbPreview}
                alt=""
                className="w-8 h-10 rounded object-cover border border-white/10"
              />
            )}
            <label
              className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer inline-flex items-center gap-1.5 ${btnSecondary}`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Upload Custom Thumbnail
              <input
                type="file"
                accept="image/png, image/jpeg, image/webp"
                onChange={handleThumbSelect}
                className="hidden"
              />
            </label>
            {(thumbPreview || project.hasCustomThumbnail) && (
              <button
                type="button"
                onClick={handleResetThumb}
                className="px-2.5 py-1.5 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-current/10">
          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className={`px-5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
          >
            {isSaving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
