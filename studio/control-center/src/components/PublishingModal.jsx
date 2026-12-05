import React, { useState, useEffect, useMemo } from 'react';
import {
  Upload,
  ChevronDown,
  ExternalLink,
  Image as ImageIcon,
  AlertCircle
} from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  LANGUAGE_OPTIONS,
  TIMEZONE_OPTIONS,
  DEFAULT_LOCAL_TIMEZONE,
  DEFAULT_PUBLISH_TIME,
  formatBytesCompact,
  formatDateTimeInZone,
  zonedDateTimeToIso,
  isoToZonedDateAndTime,
  getNextUsaPublishSlot
} from '../utils/studioHelpers.js';
import {
  getStudioTokens,
  Modal,
  ScheduleQuickPicker
} from './ui/StudioPrimitives.jsx';

export default function PublishingModal({
  isOpen,
  onClose,
  project,
  youtubeAuth,
  uploadProgress,
  onSaveMetadata,
  onStartUpload,
  dark = true
}) {
  const [step, setStep] = useState('confirm'); // 'configure' | 'confirm' | 'progress'
  const [expandMetadata, setExpandMetadata] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [category, setCategory] = useState('27');
  const [language, setLanguage] = useState('en');
  const [isSynthetic, setIsSynthetic] = useState(true);
  const [customThumbnail, setCustomThumbnail] = useState(null);
  const [thumbPreview, setThumbPreview] = useState(null);
  const [metadataModified, setMetadataModified] = useState(false);

  const [visibility, setVisibility] = useState('scheduled');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState(DEFAULT_PUBLISH_TIME);
  const [timezone, setTimezone] = useState(DEFAULT_LOCAL_TIMEZONE);

  const [explicitConfirmChecked, setExplicitConfirmChecked] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const { btnPrimary, btnSecondary, inputCls } = getStudioTokens(dark);

  const detectedLocalTz = useMemo(() => DEFAULT_LOCAL_TIMEZONE, []);

  const tzChoices = useMemo(() => {
    const exists = TIMEZONE_OPTIONS.some((t) => t.id === detectedLocalTz);
    return exists
      ? TIMEZONE_OPTIONS
      : [{ id: detectedLocalTz, label: `Local (${detectedLocalTz})` }, ...TIMEZONE_OPTIONS];
  }, [detectedLocalTz]);

  useEffect(() => {
    if (!isOpen || !project) return;
    const meta = project.metadata || {};
    const resolvedTags = Array.isArray(meta.tags) ? meta.tags.join(', ') : meta.tags || '';

    setTitle(meta.youtubeTitle || project.title || '');
    setDescription(meta.youtubeDescription || '');
    setTags(resolvedTags);
    setCategory(meta.categoryId || '27');
    setLanguage(meta.defaultLanguage || 'en');
    setIsSynthetic(meta.isSyntheticMedia !== undefined ? Boolean(meta.isSyntheticMedia) : true);
    setCustomThumbnail(null);
    setThumbPreview(project.thumbnail || null);
    setMetadataModified(false);

    const hasValidFutureSchedule = Boolean(
      meta.scheduledPublishTime &&
        new Date(meta.scheduledPublishTime).getTime() > Date.now() + 15 * 60 * 1000
    );
    const defaultTz =
      hasValidFutureSchedule && meta.schedulingTimezone
        ? meta.schedulingTimezone
        : project.channel?.defaultTimezone || DEFAULT_LOCAL_TIMEZONE;
    const defaultSlot = getNextUsaPublishSlot(defaultTz, DEFAULT_PUBLISH_TIME);

    let initialDate = defaultSlot?.scheduledDate || '';
    let initialTime = defaultSlot?.scheduledTime || DEFAULT_PUBLISH_TIME;
    if (hasValidFutureSchedule) {
      const parsed = isoToZonedDateAndTime(meta.scheduledPublishTime, defaultTz);
      if (parsed.date && parsed.time) {
        initialDate = parsed.date;
        initialTime = parsed.time;
      }
    }

    setVisibility('scheduled');
    setExplicitConfirmChecked(false);
    setExpandMetadata(false);
    setSubmitError(null);
    setScheduledDate(initialDate);
    setScheduledTime(initialTime);
    setTimezone(defaultTz);

    const resolvedTitle = meta.youtubeTitle || project.title || '';
    if (uploadProgress?.status === 'uploading') {
      setStep('progress');
    } else if (resolvedTitle.trim() && initialDate && initialTime) {
      setStep('confirm');
    } else {
      setStep('configure');
    }
  }, [isOpen, project?.slug]);

  if (!isOpen || !project) return null;

  const channel = youtubeAuth?.channel || {};
  const channelName = channel.channelTitle || channel.title || 'Connected YouTube Channel';
  const tagsList = tags
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const scheduledIso =
    visibility === 'scheduled' ? zonedDateTimeToIso(scheduledDate, scheduledTime, timezone) : null;
  const scheduledIsValid =
    visibility !== 'scheduled' ||
    Boolean(scheduledIso && new Date(scheduledIso).getTime() > Date.now() + 60 * 1000);

  const requiresExplicitCheck = visibility === 'public' || visibility === 'scheduled';

  const handleThumbChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCustomThumbnail(file);
    setThumbPreview(URL.createObjectURL(file));
    setMetadataModified(true);
  };

  const handleReviewClick = () => {
    setSubmitError(null);
    if (!title.trim()) {
      setSubmitError('YouTube title is required.');
      return;
    }
    if (visibility === 'scheduled' && !scheduledIsValid) {
      setSubmitError('Scheduled publication date and time must be in the future.');
      return;
    }
    setExplicitConfirmChecked(false);
    setStep('confirm');
  };

  const handleConfirmUpload = async () => {
    if (requiresExplicitCheck && !explicitConfirmChecked) return;
    if (visibility === 'scheduled' && !scheduledIsValid) {
      setSubmitError('Scheduled publication date and time must be in the future.');
      return;
    }
    setSubmitError(null);
    setStep('progress');

    try {
      if (metadataModified && onSaveMetadata) {
        await onSaveMetadata(project.slug, {
          youtubeTitle: title.trim(),
          youtubeDescription: description,
          tags: tagsList,
          categoryId: category,
          defaultLanguage: language,
          privacyStatus: visibility === 'scheduled' ? 'scheduled' : visibility,
          scheduledPublishTime: scheduledIso,
          isSyntheticMedia: isSynthetic
        });
      }

      const result = await onStartUpload(
        project,
        {
          title: title.trim(),
          description,
          tags,
          category,
          language,
          privacy: visibility,
          scheduledPublishTime: scheduledIso,
          timezone,
          isSynthetic,
          confirmPublic: true
        },
        customThumbnail
      );

      if (result?.error) {
        setSubmitError(result.error);
      }
    } catch (err) {
      setSubmitError(err.message || 'Upload failed to start');
    }
  };

  const progStatus = uploadProgress?.status;
  const progPercent = uploadProgress?.progress ?? uploadProgress?.percent ?? 0;
  const progBytes = uploadProgress?.bytesUploaded || 0;
  const progTotal = uploadProgress?.totalBytes || project.probe?.size || 0;
  const progVideoId = uploadProgress?.youtubeVideoId || project.metadata?.youtubeVideoId;
  const progVideoUrl =
    uploadProgress?.youtubeUrl || (progVideoId ? `https://youtu.be/${progVideoId}` : null);
  const isComplete = ['success', 'completed', 'scheduled'].includes(progStatus);
  const isFailed = progStatus === 'failed' || progStatus === 'error' || Boolean(submitError);

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      disableBackdropClose={step === 'progress' && progStatus === 'uploading'}
      title="Publish to YouTube"
      subtitle={`${project.slug} · ${channelName}`}
      dark={dark}
      maxWidth="max-w-2xl"
    >
      {submitError && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {step === 'configure' && (
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider opacity-60 mb-2">
              Visibility
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'private', label: 'Private' },
                { id: 'unlisted', label: 'Unlisted' },
                { id: 'public', label: 'Public' },
                { id: 'scheduled', label: 'Schedule publication' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVisibility(opt.id)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                    visibility === opt.id
                      ? dark
                        ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                        : 'bg-zinc-900 text-white border-zinc-900'
                      : dark
                        ? 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
                        : 'bg-white border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {visibility === 'scheduled' && (
            <ScheduleQuickPicker
              idPrefix="pub-modal"
              scheduledDate={scheduledDate}
              scheduledTime={scheduledTime}
              timezone={timezone}
              timezoneChoices={tzChoices}
              dark={dark}
              onUpdate={({ scheduledDate: d, scheduledTime: t, timezone: z }) => {
                setScheduledDate(d);
                setScheduledTime(t);
                setTimezone(z);
                setMetadataModified(true);
              }}
            />
          )}

          {/* Collapsible Metadata Review */}
          <div className={`rounded-xl border ${dark ? 'border-white/10' : 'border-zinc-200'}`}>
            <button
              type="button"
              onClick={() => setExpandMetadata((s) => !s)}
              className="w-full px-4 py-3 flex items-center justify-between text-xs font-medium cursor-pointer"
            >
              <span>Review &amp; Edit Metadata ({title.length}/100 chars)</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${expandMetadata ? 'rotate-180' : ''}`}
              />
            </button>
            {expandMetadata && (
              <div className="px-4 pb-4 space-y-3 border-t border-current/10 pt-3">
                <div>
                  <label className="block text-[11px] opacity-60 mb-1">Title</label>
                  <input
                    type="text"
                    maxLength={100}
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      setMetadataModified(true);
                    }}
                    className={`w-full ${inputCls}`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] opacity-60 mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      setMetadataModified(true);
                    }}
                    className={`w-full ${inputCls}`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] opacity-60 mb-1">Tags</label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => {
                      setTags(e.target.value);
                      setMetadataModified(true);
                    }}
                    className={`w-full ${inputCls}`}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] opacity-60 mb-1">Category</label>
                    <select
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value);
                        setMetadataModified(true);
                      }}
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
                    <label className="block text-[11px] opacity-60 mb-1">Language</label>
                    <select
                      value={language}
                      onChange={(e) => {
                        setLanguage(e.target.value);
                        setMetadataModified(true);
                      }}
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
                      checked={isSynthetic}
                      onChange={(e) => {
                        setIsSynthetic(e.target.checked);
                        setMetadataModified(true);
                      }}
                      className="accent-amber-500"
                    />
                    Synthetic / AI Media disclosure
                  </label>
                  <label
                    className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer inline-flex items-center gap-1.5 ${btnSecondary}`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    Custom Thumbnail
                    <input type="file" accept="image/*" onChange={handleThumbChange} className="hidden" />
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleReviewClick}
              className={`px-5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
            >
              Review / Continue
            </button>
          </div>
        </div>
      )}

      {step === 'confirm' && (
        <div className="space-y-5">
          <div
            className={`rounded-xl p-4 space-y-2 text-xs ${
              dark ? 'bg-white/[0.03] border border-white/10' : 'bg-zinc-50 border border-zinc-200'
            }`}
          >
            <div className="flex justify-between gap-4">
              <span className="opacity-55">Title</span>
              <span className="font-medium text-right truncate">{title}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="opacity-55">Channel</span>
              <span className="font-medium text-right">{channelName}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="opacity-55">Visibility</span>
              <span className="font-medium capitalize text-right">
                {visibility === 'scheduled' && scheduledIso
                  ? `Scheduled (${formatDateTimeInZone(scheduledIso, timezone)})`
                  : visibility}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="opacity-55">Synthetic Media Disclosure</span>
              <span className="font-medium">{isSynthetic ? 'Enabled' : 'Disabled'}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="opacity-55">Master File Size</span>
              <span className="font-mono">
                {project.probe?.sizeFormatted || formatBytesCompact(project.probe?.size)}
              </span>
            </div>
            {thumbPreview && (
              <div className="flex justify-between items-center gap-4 pt-1">
                <span className="opacity-55">Thumbnail</span>
                <img src={thumbPreview} alt="" className="w-10 h-14 rounded object-cover border border-white/10" />
              </div>
            )}
          </div>

          {visibility === 'scheduled' && (
            <ScheduleQuickPicker
              idPrefix="pub-confirm"
              scheduledDate={scheduledDate}
              scheduledTime={scheduledTime}
              timezone={timezone}
              timezoneChoices={tzChoices}
              compact
              dark={dark}
              onUpdate={({ scheduledDate: d, scheduledTime: t, timezone: z }) => {
                setScheduledDate(d);
                setScheduledTime(t);
                setTimezone(z);
                setMetadataModified(true);
              }}
            />
          )}

          {requiresExplicitCheck && (
            <label
              className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs cursor-pointer ${
                dark ? 'bg-amber-500/10 border border-amber-500/25' : 'bg-amber-50 border border-amber-200'
              }`}
            >
              <input
                type="checkbox"
                checked={explicitConfirmChecked}
                onChange={(e) => setExplicitConfirmChecked(e.target.checked)}
                className="mt-0.5 accent-amber-500"
              />
              <span>
                I confirm that title, metadata, and schedule are verified for{' '}
                <strong>{visibility === 'public' ? 'Public' : 'Scheduled'}</strong> publication on
                YouTube.
              </span>
            </label>
          )}

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setStep('configure')}
              className={`px-4 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
            >
              Edit Schedule / Options
            </button>
            <button
              type="button"
              disabled={(requiresExplicitCheck && !explicitConfirmChecked) || (visibility === 'scheduled' && !scheduledIsValid)}
              onClick={handleConfirmUpload}
              className={`px-5 py-2 rounded-xl text-xs inline-flex items-center gap-2 cursor-pointer ${
                (requiresExplicitCheck && !explicitConfirmChecked) || (visibility === 'scheduled' && !scheduledIsValid)
                  ? 'opacity-40 cursor-not-allowed bg-zinc-500 text-white'
                  : btnPrimary
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              Start Upload
            </button>
          </div>
        </div>
      )}

      {step === 'progress' && (
        <div className="space-y-5 py-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium">
              <span>
                {isComplete
                  ? 'Upload Complete'
                  : isFailed
                    ? 'Upload Failed'
                    : uploadProgress?.message || 'Uploading master video to YouTube…'}
              </span>
              <span className="font-mono">
                {formatBytesCompact(progBytes)} / {formatBytesCompact(progTotal)} · {progPercent}%
              </span>
            </div>
            <div className={`h-2 rounded-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-zinc-200'}`}>
              <div
                className={`h-full transition-all duration-300 ${
                  isComplete ? 'bg-emerald-500' : isFailed ? 'bg-rose-500' : 'bg-amber-500'
                }`}
                style={{ width: `${progPercent}%` }}
              />
            </div>
          </div>

          {(isComplete || isFailed) && (
            <div className="flex items-center justify-between pt-2">
              {progVideoUrl ? (
                <a
                  href={progVideoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs ${btnSecondary}`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  View on YouTube
                </a>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={onClose}
                className={`px-5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
              >
                Done / Close
              </button>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
