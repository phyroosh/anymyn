import React, { useState, useEffect, useRef } from 'react';
import {
  Upload,
  FileText,
  Activity,
  Image as ImageIcon,
  ShieldCheck,
  Calculator,
  Layers,
  Copy,
  Sparkles,
  Calendar,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Play,
  Pause,
  Film
} from 'lucide-react';
import YouTubeLiveManager from './YouTubeLiveManager.jsx';
import WorkspaceVoiceoverSection from './WorkspaceVoiceoverSection.jsx';
import {
  CATEGORY_OPTIONS,
  LANGUAGE_OPTIONS,
  DEFAULT_LOCAL_TIMEZONE,
  DEFAULT_PUBLISH_TIME,
  zonedDateTimeToIso,
  isoToZonedDateAndTime,
  getNextUsaPublishSlot,
  formatDurationCompact,
  formatBytesCompact
} from '../utils/studioHelpers.js';
import {
  getStudioTokens,
  StatusBadge,
  Modal,
  StudioVideoPlayer,
  ScheduleQuickPicker,
  copyTextSafe
} from './ui/StudioPrimitives.jsx';

export default function WorkspaceView({
  project,
  selectedVideo,
  projects = [],
  onSelectProject,
  initialTab = 'youtube',
  onTabChange,
  youtubeAuth,
  onSaveMetadata,
  onUploadToYouTube,
  uploadState = {},
  onOpenYouTubeSettings,
  onOpenElevenLabsSettings,
  onRefreshProject,
  onGenerateMetadata,
  onApproveMetadata,
  onRestoreMetadata,
  onScheduleVideo,
  onCancelSchedule,
  onOpenSeries,
  showToast,
  dark = true
}) {
  const [activeTab, setActiveTabState] = useState(initialTab || 'youtube');
  const setActiveTab = (tab) => {
    setActiveTabState(tab);
    onTabChange?.(tab);
  };

  const [seekSec, setSeekSec] = useState(null);
  const [audioStem, setAudioStem] = useState('master'); // 'master' | 'voiceover' | 'bgm'
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    category: '27',
    language: 'en',
    privacy: 'scheduled',
    scheduledDate: '',
    scheduledTime: DEFAULT_PUBLISH_TIME,
    timezone: DEFAULT_LOCAL_TIMEZONE,
    isSynthetic: true
  });

  const [customThumbnail, setCustomThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [showRegenConfirm, setShowRegenConfirm] = useState(false);
  const [showChapters, setShowChapters] = useState(false);

  const [rescheduleModalOpen, setRescheduleModalOpen] = useState(false);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState(DEFAULT_PUBLISH_TIME);
  const [rescheduleTz, setRescheduleTz] = useState(DEFAULT_LOCAL_TIMEZONE);
  const [rescheduleError, setRescheduleError] = useState('');
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  const { surface, surfaceSubtle, btnPrimary, btnSecondary, btnGhost, inputCls } =
    getStudioTokens(dark);

  useEffect(() => {
    if (!project) return;
    const meta = project.metadata || {};
    const rawTags = meta.tags || meta.youtubeTags;
    const initialTags = Array.isArray(rawTags) ? rawTags.join(', ') : rawTags || '';

    const hasValidFutureSchedule = Boolean(
      meta.scheduledPublishTime &&
        new Date(meta.scheduledPublishTime).getTime() > Date.now() + 60 * 1000
    );
    const targetTz =
      hasValidFutureSchedule && meta.schedulingTimezone
        ? meta.schedulingTimezone
        : project.channel?.defaultTimezone || DEFAULT_LOCAL_TIMEZONE;
    let schedDate = '';
    let schedTime = DEFAULT_PUBLISH_TIME;
    if (hasValidFutureSchedule) {
      const parsed = isoToZonedDateAndTime(meta.scheduledPublishTime, targetTz);
      schedDate = parsed.date;
      schedTime = parsed.time;
    } else {
      const defaultSlot = getNextUsaPublishSlot(targetTz, DEFAULT_PUBLISH_TIME);
      schedDate = defaultSlot?.scheduledDate || '';
      schedTime = defaultSlot?.scheduledTime || DEFAULT_PUBLISH_TIME;
    }

    const initialPrivacy =
      meta.privacyStatus === 'scheduled' ||
      meta.youtubeStatus === 'scheduled' ||
      meta.scheduledPublishTime
        ? 'scheduled'
        : meta.privacyStatus || 'scheduled';

    setFormData({
      title: meta.youtubeTitle || project.title || '',
      description: meta.youtubeDescription || '',
      tags: initialTags,
      category: meta.categoryId || meta.youtubeCategory || '27',
      language: meta.defaultLanguage || meta.youtubeLanguage || 'en',
      privacy: initialPrivacy,
      scheduledDate: schedDate,
      scheduledTime: schedTime,
      timezone: targetTz,
      isSynthetic: meta.isSyntheticMedia !== undefined ? Boolean(meta.isSyntheticMedia) : true
    });

    setCustomThumbnail(null);
    if (project.thumbnail) {
      setThumbnailPreview(project.thumbnail);
    } else if (project.contactSheetPath) {
      setThumbnailPreview(`/api/media/contact-sheet/${project.slug}`);
    } else {
      setThumbnailPreview(null);
    }
    setIsAudioPlaying(false);
    setAudioStem('master');
  }, [project?.slug, project?.metadata?.updatedAt, project?.metadata?.metadataStatus]);

  // Channel-only YouTube video mode
  if (!project && selectedVideo) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className={`lg:col-span-5 rounded-2xl p-5 space-y-4 ${surface}`}>
          <div className="aspect-video rounded-xl overflow-hidden bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${selectedVideo.video_id}`}
              title={selectedVideo.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div>
            <h2 className="text-base font-semibold">{selectedVideo.title}</h2>
            <div className="text-xs opacity-60 font-mono mt-1">
              Channel Video · ID: {selectedVideo.video_id}
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <YouTubeLiveManager
            videoId={selectedVideo.video_id}
            videoData={selectedVideo}
            onRefresh={onRefreshProject}
            onOpenYouTubeSettings={onOpenYouTubeSettings}
            showToast={showToast}
            dark={dark}
          />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className={`rounded-2xl p-12 text-center space-y-3 ${surface}`}>
        <Film className="w-8 h-8 mx-auto opacity-35" />
        <h2 className="text-base font-semibold">No Project or Video Selected</h2>
        <p className="text-xs opacity-60 max-w-md mx-auto">
          Select a project or channel video from Studio Home or Video Library to inspect its media
          and publishing controls.
        </p>
      </div>
    );
  }

  const meta = project.metadata || {};
  const activeYouTubeVideoId =
    selectedVideo?.video_id || meta.youtubeVideoId || project.latestUpload?.youtube_video_id;
  const isUploaded = Boolean(activeYouTubeVideoId);
  const isScheduled =
    meta.privacyStatus === 'scheduled' ||
    meta.youtubeStatus === 'scheduled' ||
    Boolean(meta.scheduledPublishTime);
  const currentUpload = uploadState[project.slug];

  const tabs = [
    { id: 'youtube', label: 'YouTube Publisher', icon: Upload },
    { id: 'script', label: 'Script & Voiceover', icon: FileText },
    { id: 'retention', label: 'Retention Map', icon: Activity },
    { id: 'storyboard', label: 'Storyboard', icon: ImageIcon },
    { id: 'qc', label: 'QC & Telemetry', icon: ShieldCheck },
    { id: 'math', label: 'Verified Math', icon: Calculator }
  ];

  const handleSaveDraft = async () => {
    setIsSaving(true);
    try {
      if (customThumbnail) {
        const fd = new FormData();
        fd.append('thumbnail', customThumbnail);
        await fetch(`/api/projects/${project.slug}/thumbnail`, { method: 'POST', body: fd });
      }
      const tagsArray = formData.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const schedIso =
        formData.privacy === 'scheduled'
          ? zonedDateTimeToIso(formData.scheduledDate, formData.scheduledTime, formData.timezone)
          : null;
      await onSaveMetadata?.(project.slug, {
        youtubeTitle: formData.title.trim(),
        youtubeDescription: formData.description,
        tags: tagsArray,
        categoryId: formData.category,
        defaultLanguage: formData.language,
        privacyStatus: formData.privacy,
        scheduledPublishTime: schedIso,
        schedulingTimezone: formData.timezone,
        isSyntheticMedia: formData.isSynthetic
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleRegenerateClick = async (confirmedForce = false) => {
    const needsConfirm =
      !confirmedForce && (meta.isEdited || meta.isApproved || meta.metadataStatus === 'approved');
    if (needsConfirm) {
      setShowRegenConfirm(true);
      return;
    }
    setShowRegenConfirm(false);
    setIsRegenerating(true);
    try {
      await onGenerateMetadata?.(project.slug, true);
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleApproveClick = async () => {
    setIsApproving(true);
    try {
      await onApproveMetadata?.(project.slug);
    } finally {
      setIsApproving(false);
    }
  };

  const handleRestoreClick = async () => {
    setIsRestoring(true);
    try {
      await onRestoreMetadata?.(project.slug);
    } finally {
      setIsRestoring(false);
    }
  };

  const handleStemSelect = (stemId) => {
    setAudioStem(stemId);
    setIsAudioPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      if (stemId !== 'master') {
        audioRef.current.load();
      }
    }
  };

  const toggleStemPlayback = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().then(() => setIsAudioPlaying(true)).catch(() => {});
    } else {
      audioRef.current.pause();
      setIsAudioPlaying(false);
    }
  };

  const handleOpenRescheduleModal = () => {
    const tz =
      (meta.scheduledPublishTime && meta.schedulingTimezone) ||
      formData.timezone ||
      project.channel?.defaultTimezone ||
      DEFAULT_LOCAL_TIMEZONE;
    setRescheduleTz(tz);
    if (meta.scheduledPublishTime) {
      const parsed = isoToZonedDateAndTime(meta.scheduledPublishTime, tz);
      setRescheduleDate(parsed.date);
      setRescheduleTime(parsed.time);
    } else {
      setRescheduleDate(formData.scheduledDate);
      setRescheduleTime(formData.scheduledTime);
    }
    setRescheduleError('');
    setRescheduleModalOpen(true);
  };

  const handleConfirmRescheduleSubmit = async () => {
    const iso = zonedDateTimeToIso(rescheduleDate, rescheduleTime, rescheduleTz);
    if (!iso || new Date(iso).getTime() <= Date.now() + 60 * 1000) {
      setRescheduleError('Scheduled release time must be in the future.');
      return;
    }
    setIsRescheduling(true);
    try {
      await onScheduleVideo?.(project.slug, iso, rescheduleTz);
      setRescheduleModalOpen(false);
    } catch (err) {
      setRescheduleError(err.message || 'Failed to reschedule');
    } finally {
      setIsRescheduling(false);
    }
  };

  const handleConfirmCancelSchedule = async () => {
    setIsCancelling(true);
    try {
      await onCancelSchedule?.(project.slug);
      setCancelModalOpen(false);
    } finally {
      setIsCancelling(false);
    }
  };

  const chapters = project.chapters || meta.chapters || [];
  const altTitles = project.alternativeTitles || meta.alternativeTitles || [];
  const titleAngles = project.titleAngles || meta.titleAngles || [];
  const vidWidth = project.probe?.width || project.videoStream?.width || 1080;
  const vidHeight = project.probe?.height || project.videoStream?.height || 1920;

  return (
    <div className="space-y-6">
      {/* Persistent Context Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          {projects.length > 0 && onSelectProject ? (
            <select
              value={project.slug}
              onChange={(e) => onSelectProject(e.target.value)}
              className={`font-semibold text-sm rounded-xl px-3 py-2 max-w-xs truncate ${inputCls}`}
            >
              {projects.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.metadata?.youtubeTitle || p.title}
                </option>
              ))}
            </select>
          ) : (
            <h1 className="text-lg font-semibold truncate">{meta.youtubeTitle || project.title}</h1>
          )}

          <StatusBadge status={project.status || 'Draft'} dark={dark} />

          {project.series && (
            <button
              type="button"
              onClick={() => onOpenSeries?.(project.series.seriesId)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer ${btnSecondary}`}
            >
              <Layers className="w-3 h-3 text-amber-500" />
              {project.series.seriesTitle} · Pt {project.series.partNumber}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            copyTextSafe(project.videoPath || project.renderPath || `videos/${project.slug}`, () =>
              showToast?.('Local file path copied.', 'success')
            )
          }
          title={project.videoPath || project.renderPath || project.slug}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer ${btnSecondary}`}
        >
          <Copy className="w-3.5 h-3.5" />
          Copy local file path
        </button>
      </div>

      {/* Main Workspace Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Persistent Media Column */}
        <div className="lg:col-span-4 space-y-3">
          <StudioVideoPlayer
            videoSrc={project.renderReady ? `/api/media/stream/${project.slug}` : null}
            poster={project.thumbnail || undefined}
            width={vidWidth}
            height={vidHeight}
            initialDuration={project.probe?.duration || project.videoStream?.duration || 0}
            externalSeekSec={seekSec}
            onClearExternalSeek={() => setSeekSec(null)}
            compact
            dark={dark}
          />

          {/* Audio Stem Selector */}
          <div className={`rounded-2xl p-3.5 space-y-2.5 ${surface}`}>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider opacity-55">
                Audio Stem Playback
              </span>
              {audioStem !== 'master' && (
                <button
                  type="button"
                  onClick={toggleStemPlayback}
                  className={`px-2 py-0.5 rounded text-[11px] inline-flex items-center gap-1 cursor-pointer ${btnSecondary}`}
                >
                  {isAudioPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {isAudioPlaying ? 'Pause' : 'Play'}
                </button>
              )}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'master', label: 'Master' },
                { id: 'voiceover', label: 'Voiceover' },
                { id: 'bgm', label: 'BGM' }
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => handleStemSelect(st.id)}
                  className={`py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    audioStem === st.id ? btnPrimary : btnSecondary
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
            {audioStem !== 'master' && (
              <audio
                ref={audioRef}
                src={`/api/media/audio/${project.slug}?stem=${audioStem}`}
                onEnded={() => setIsAudioPlaying(false)}
                controls
                className="w-full h-8"
              />
            )}
          </div>
        </div>

        {/* Right Tabbed Inspector */}
        <div className="lg:col-span-8 space-y-4">
          <div
            className={`flex flex-wrap items-center gap-1 p-1 rounded-2xl ${
              dark
                ? 'bg-zinc-900/90 border border-white/[0.06]'
                : 'bg-zinc-100 border border-zinc-200/70'
            }`}
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === t.id
                    ? dark
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'bg-white text-zinc-900 shadow-sm'
                    : 'opacity-65 hover:opacity-100'
                }`}
              >
                <t.icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            ))}
          </div>

          {/* TAB 1: YOUTUBE PUBLISHER */}
          {activeTab === 'youtube' && (
            <div className="space-y-4">
              <div className={`rounded-2xl p-5 space-y-4 ${surface}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold">Release &amp; Draft Controls</h3>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleSaveDraft}
                      disabled={isSaving}
                      className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnSecondary}`}
                    >
                      {isSaving ? 'Saving…' : 'Save Draft'}
                    </button>
                    {onGenerateMetadata && (
                      <button
                        type="button"
                        onClick={() => handleRegenerateClick(false)}
                        disabled={isRegenerating}
                        className={`px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer ${btnSecondary}`}
                      >
                        <Sparkles
                          className={`w-3 h-3 text-amber-500 ${isRegenerating ? 'animate-spin' : ''}`}
                        />
                        {isRegenerating ? 'Generating…' : 'Regenerate AI'}
                      </button>
                    )}
                    {onApproveMetadata && (
                      <button
                        type="button"
                        onClick={handleApproveClick}
                        disabled={isApproving}
                        className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${
                          meta.isApproved
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                            : btnSecondary
                        }`}
                      >
                        {meta.isApproved ? 'Approved' : 'Approve Metadata'}
                      </button>
                    )}
                    {meta.isEdited && onRestoreMetadata && (
                      <button
                        type="button"
                        onClick={handleRestoreClick}
                        disabled={isRestoring}
                        className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnGhost}`}
                      >
                        Restore AI
                      </button>
                    )}
                  </div>
                </div>

                {/* Metadata Fields */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <label className="text-[11px] uppercase tracking-wider opacity-55">
                        YouTube Title
                      </label>
                      <span className={`text-[11px] font-mono ${formData.title.length > 60 ? 'text-amber-400' : 'opacity-55'}`}>
                        {formData.title.length} / 60 rec (100 max)
                      </span>
                    </div>
                    <input
                      type="text"
                      maxLength={100}
                      value={formData.title}
                      onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                      placeholder="Enter high-retention title..."
                      className={`w-full ${inputCls}`}
                    />
                    {titleAngles.length > 0 ? (
                      <div className="flex flex-col gap-1.5 mt-2">
                        {titleAngles.map((item, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setFormData((p) => ({ ...p, title: item.title }))}
                            title={item.rationale || ''}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] text-left flex flex-wrap items-center justify-between gap-2 cursor-pointer ${
                              formData.title === item.title ? 'bg-amber-500 text-zinc-950 font-medium' : btnSecondary
                            }`}
                          >
                            <span>
                              <strong className="uppercase tracking-wider text-[10px] opacity-75 mr-1.5">{item.angle}:</strong>
                              {item.title}
                            </span>
                            {item.thumbnailHook && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/20">
                                Thumb: {item.thumbnailHook}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    ) : altTitles.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {altTitles.map((alt, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setFormData((p) => ({ ...p, title: alt }))}
                            className={`px-2 py-1 rounded-lg text-[11px] cursor-pointer ${btnSecondary}`}
                          >
                            {alt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] uppercase tracking-wider opacity-55">
                        Description
                      </label>
                      {chapters.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setShowChapters((s) => !s)}
                          className="text-[11px] text-amber-500 hover:underline cursor-pointer"
                        >
                          {showChapters ? 'Hide' : 'Show'} Chapters ({chapters.length})
                        </button>
                      )}
                    </div>
                    <textarea
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                      placeholder="Add video overview, sources, calculations, and financial education disclaimer..."
                      className={`w-full ${inputCls}`}
                    />
                    {showChapters && chapters.length > 0 && (
                      <div className={`mt-2 p-3 rounded-xl space-y-1 text-xs font-mono ${surfaceSubtle}`}>
                        {chapters.map((ch, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className="text-amber-500">{ch.time}</span>
                            <span className="font-sans opacity-80">{ch.title || ch.label}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider opacity-55 mb-1">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={formData.tags}
                      onChange={(e) => setFormData((p) => ({ ...p, tags: e.target.value }))}
                      placeholder="finance, investing, money, compound interest"
                      className={`w-full ${inputCls}`}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider opacity-55 mb-1">
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value }))}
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
                        value={formData.language}
                        onChange={(e) => setFormData((p) => ({ ...p, language: e.target.value }))}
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

                {/* Visibility Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  {[
                    { id: 'private', label: 'Private' },
                    { id: 'unlisted', label: 'Unlisted' },
                    { id: 'public', label: 'Public' },
                    { id: 'scheduled', label: 'Schedule Release' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, privacy: opt.id }))}
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        formData.privacy === opt.id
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

                {formData.privacy === 'scheduled' && (
                  <ScheduleQuickPicker
                    idPrefix="ws-pub"
                    scheduledDate={formData.scheduledDate}
                    scheduledTime={formData.scheduledTime}
                    timezone={formData.timezone}
                    dark={dark}
                    onUpdate={({ scheduledDate, scheduledTime, timezone }) =>
                      setFormData((p) => ({ ...p, scheduledDate, scheduledTime, timezone }))
                    }
                  />
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-current/10">
                  <div className="flex items-center gap-3">
                    {thumbnailPreview && (
                      <img
                        src={thumbnailPreview}
                        alt=""
                        className="w-8 h-10 rounded object-cover border border-white/10"
                      />
                    )}
                    <label
                      className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer inline-flex items-center gap-1.5 ${btnSecondary}`}
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      Custom Thumbnail
                      <input
                        type="file"
                        accept="image/png, image/jpeg, image/webp"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            setCustomThumbnail(f);
                            setThumbnailPreview(URL.createObjectURL(f));
                          }
                        }}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {isScheduled && isUploaded && (
                      <>
                        <button
                          type="button"
                          onClick={handleOpenRescheduleModal}
                          className={`px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
                        >
                          Reschedule
                        </button>
                        <button
                          type="button"
                          onClick={() => setCancelModalOpen(true)}
                          className="px-3.5 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 cursor-pointer"
                        >
                          Cancel Schedule
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      disabled={
                        !project.hasRenderedVideo || currentUpload?.status === 'uploading'
                      }
                      onClick={() => {
                        if (!youtubeAuth?.authenticated) {
                          onOpenYouTubeSettings?.();
                          return;
                        }
                        onUploadToYouTube?.(project, formData, customThumbnail);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 ${btnPrimary}`}
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {!youtubeAuth?.authenticated
                        ? 'Connect YouTube Channel'
                        : currentUpload?.status === 'uploading'
                          ? 'Uploading…'
                          : isUploaded
                            ? 'Retry / Re-Upload'
                            : 'Upload to YouTube'}
                    </button>
                  </div>
                </div>
              </div>

              {activeYouTubeVideoId && (
                <YouTubeLiveManager
                  videoId={activeYouTubeVideoId}
                  onRefresh={onRefreshProject}
                  onOpenYouTubeSettings={onOpenYouTubeSettings}
                  showToast={showToast}
                  dark={dark}
                />
              )}
            </div>
          )}

          {/* TAB 2: SCRIPT & VOICEOVER */}
          {activeTab === 'script' && (
            <WorkspaceVoiceoverSection
              project={project}
              onRefreshProject={onRefreshProject}
              onOpenSettings={onOpenElevenLabsSettings || onOpenYouTubeSettings}
              dark={dark}
            />
          )}

          {/* TAB 3: RETENTION MAP */}
          {activeTab === 'retention' && (
            <div className={`rounded-2xl p-5 space-y-4 ${surface}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold">Retention Architecture</h3>
                  <p className="text-xs opacity-55 mt-0.5">
                    Scene timing &amp; pacing beats ({project.sceneTiming?.length || 0} timed segments)
                  </p>
                </div>
                <StatusBadge status="Active Engine" dark={dark} />
              </div>

              {Array.isArray(project.sceneTiming) && project.sceneTiming.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.sceneTiming.map((sc, idx) => {
                    const startSec = sc.start_sec ?? (sc.start_frame ? sc.start_frame / (sc.fps || 60) : 0);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSeekSec(startSec)}
                        className={`p-3 rounded-xl text-left transition-colors cursor-pointer ${surfaceSubtle} hover:border-amber-500/40`}
                      >
                        <div className="flex justify-between text-[11px] font-mono opacity-60 mb-1">
                          <span className="text-amber-500 font-semibold">
                            Scene {idx + 1}
                          </span>
                          <span>{startSec.toFixed(1)}s</span>
                        </div>
                        <p className="text-xs opacity-85 line-clamp-2">{sc.text || sc.label || 'Scene segment'}</p>
                      </button>
                    );
                  })}
                </div>
              )}

              {project.retentionMap ? (
                <pre
                  className={`p-4 rounded-xl text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-[420px] overflow-y-auto ${surfaceSubtle}`}
                >
                  {project.retentionMap}
                </pre>
              ) : (
                <div className="p-6 text-center text-xs opacity-55">
                  No retention_map.md found in project directory.
                </div>
              )}
            </div>
          )}

          {/* TAB 4: STORYBOARD */}
          {activeTab === 'storyboard' && (
            <div className={`rounded-2xl p-5 space-y-4 ${surface}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold">Visual Storyboard &amp; QC Contact Sheet</h3>
                  <p className="text-xs opacity-55 mt-0.5">
                    Frame-accurate blueprint and rendered contact sheet
                  </p>
                </div>
              </div>

              {project.hasContactSheet && (
                <div className={`rounded-xl overflow-hidden border ${dark ? 'border-white/10' : 'border-zinc-200'}`}>
                  <img
                    src={`/api/media/contact-sheet/${project.slug}`}
                    alt="QC Contact Sheet"
                    className="w-full h-auto object-contain bg-black"
                  />
                </div>
              )}

              {project.storyboard ? (
                <pre
                  className={`p-4 rounded-xl text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-[420px] overflow-y-auto ${surfaceSubtle}`}
                >
                  {project.storyboard}
                </pre>
              ) : (
                <div className="p-6 text-center text-xs opacity-55">
                  No storyboard.md found in project directory.
                </div>
              )}
            </div>
          )}

          {/* TAB 5: QC & TELEMETRY */}
          {activeTab === 'qc' && (
            <div className={`rounded-2xl p-5 space-y-4 ${surface}`}>
              <div
                className={`p-4 rounded-xl flex items-center gap-3 ${
                  project.qcPassed
                    ? 'bg-emerald-500/10 border border-emerald-500/25'
                    : 'bg-amber-500/10 border border-amber-500/25'
                }`}
              >
                {project.qcPassed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                )}
                <div>
                  <div className="text-sm font-semibold">
                    QC Verdict: {project.qcVerdict?.toUpperCase() || (project.qcPassed ? 'PASS' : 'REQUIRED')}
                  </div>
                  <div className="text-xs opacity-75 mt-0.5">{project.qcMessage}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  {
                    label: 'Duration',
                    value: project.probe?.durationFormatted || formatDurationCompact(project.probe?.duration)
                  },
                  { label: 'Resolution', value: `${vidWidth} × ${vidHeight}` },
                  { label: 'FPS', value: `${project.probe?.fps || 30}` },
                  { label: 'Video Codec', value: project.probe?.videoCodec || 'h264' },
                  { label: 'Audio Codec', value: project.probe?.audioCodec || 'aac' },
                  {
                    label: 'File Size',
                    value: project.probe?.sizeFormatted || formatBytesCompact(project.probe?.size)
                  }
                ].map((m) => (
                  <div key={m.label} className={`p-3 rounded-xl ${surfaceSubtle}`}>
                    <div className="text-[11px] opacity-55">{m.label}</div>
                    <div className="text-xs font-mono font-semibold mt-1">{m.value}</div>
                  </div>
                ))}
              </div>

              {project.qcReport ? (
                <pre
                  className={`p-4 rounded-xl text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-[380px] overflow-y-auto ${surfaceSubtle}`}
                >
                  {project.qcReport}
                </pre>
              ) : (
                <div className="p-6 text-center text-xs opacity-55">
                  No qc_report.md found in project directory.
                </div>
              )}
            </div>
          )}

          {/* TAB 6: VERIFIED MATH */}
          {activeTab === 'math' && (
            <div className={`rounded-2xl p-5 space-y-3 ${surface}`}>
              <h3 className="text-sm font-semibold">Verified Financial Calculations &amp; Sources</h3>
              {project.calculations ? (
                <pre
                  className={`p-4 rounded-xl text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-[460px] overflow-y-auto ${surfaceSubtle}`}
                >
                  {typeof project.calculations === 'object'
                    ? JSON.stringify(project.calculations, null, 2)
                    : project.calculations}
                </pre>
              ) : (
                <div className="p-6 text-center text-xs opacity-55">
                  No verified_calculations.json found in project directory.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Regenerate Confirm Modal */}
      <Modal
        open={showRegenConfirm}
        onClose={() => setShowRegenConfirm(false)}
        title="Regenerate AI Metadata?"
        subtitle={project.slug}
        dark={dark}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs opacity-75 leading-relaxed">
            This project has manual edits or approved metadata. Regenerating will replace them with
            a fresh AI draft derived from your script and scene timing.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowRegenConfirm(false)}
              className={`px-3.5 py-2 rounded-xl text-xs cursor-pointer ${btnSecondary}`}
            >
              Keep Current Metadata
            </button>
            <button
              type="button"
              onClick={() => handleRegenerateClick(true)}
              className={`px-3.5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
            >
              Confirm &amp; Regenerate
            </button>
          </div>
        </div>
      </Modal>

      {/* Reschedule Modal */}
      <Modal
        open={rescheduleModalOpen}
        onClose={() => setRescheduleModalOpen(false)}
        title="Reschedule Release"
        subtitle={formData.title || project.title}
        dark={dark}
      >
        <div className="space-y-4">
          {rescheduleError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {rescheduleError}
            </div>
          )}
          <ScheduleQuickPicker
            idPrefix="ws-resched"
            scheduledDate={rescheduleDate}
            scheduledTime={rescheduleTime}
            timezone={rescheduleTz}
            dark={dark}
            onUpdate={({ scheduledDate, scheduledTime, timezone }) => {
              setRescheduleDate(scheduledDate);
              setRescheduleTime(scheduledTime);
              setRescheduleTz(timezone);
            }}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setRescheduleModalOpen(false)}
              disabled={isRescheduling}
              className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnSecondary}`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmRescheduleSubmit}
              disabled={isRescheduling}
              className={`px-4 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
            >
              {isRescheduling ? 'Updating…' : 'Confirm Reschedule'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Cancel Schedule Modal */}
      <Modal
        open={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        title="Cancel Scheduled Release?"
        dark={dark}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs opacity-75 leading-relaxed">
            Canceling the scheduled release for <strong>{formData.title || project.title}</strong>{' '}
            reverts the YouTube video immediately to <strong>Private</strong> visibility.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setCancelModalOpen(false)}
              disabled={isCancelling}
              className={`px-3.5 py-2 rounded-xl text-xs cursor-pointer ${btnSecondary}`}
            >
              Keep Scheduled
            </button>
            <button
              type="button"
              onClick={handleConfirmCancelSchedule}
              disabled={isCancelling}
              className="px-3.5 py-2 rounded-xl text-xs font-medium bg-rose-600 text-white hover:bg-rose-500 cursor-pointer"
            >
              {isCancelling ? 'Cancelling…' : 'Cancel Schedule'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
