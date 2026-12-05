import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Sparkles,
  Edit3,
  Upload,
  ExternalLink,
  Layers,
  Plug,
  Film,
  FolderKanban,
  RotateCw
} from 'lucide-react';
import {
  getCategoryLabel,
  formatDurationCompact,
  formatBytesCompact,
  formatDateTimeInZone,
  formatRelativeCountdown,
  getPublishStatusMeta
} from '../utils/studioHelpers.js';
import {
  getStudioTokens,
  StatusBadge,
  StudioVideoPlayer
} from './ui/StudioPrimitives.jsx';

export default function StudioHomeView({
  projects = [],
  heroProject,
  isManuallySelected = false,
  onResetToLatest,
  onSelectHeroSlug,
  youtubeAuth,
  uploadState = {},
  onOpenPublishModal,
  onOpenMetadataModal,
  onGenerateMetadata,
  onOpenYouTubeSettings,
  onNavigateTab,
  onOpenWorkspace,
  onOpenSeries,
  onRefresh,
  isRefreshing = false,
  dark = true
}) {
  const [preflightError, setPreflightError] = useState(null);
  const [isGeneratingMeta, setIsGeneratingMeta] = useState(false);

  const { surface, surfaceSubtle, btnPrimary, btnSecondary, btnGhost } = getStudioTokens(dark);

  const activeUpload = heroProject ? uploadState[heroProject.slug] : null;
  const statusMeta = heroProject ? getPublishStatusMeta(heroProject, activeUpload) : null;
  const isConnected = Boolean(youtubeAuth?.authenticated);
  const channel = youtubeAuth?.channel || {};
  const channelName =
    heroProject?.channel?.name || channel.channelTitle || channel.title || 'YouTube Channel';

  const handlePrimaryUploadClick = (targetProject = heroProject) => {
    if (!targetProject) return;
    setPreflightError(null);

    if (!targetProject.renderReady) {
      setPreflightError('Final rendered MP4 is missing or invalid. Render the video first.');
      return;
    }
    if (!targetProject.productionComplete) {
      setPreflightError('Production is incomplete. Check audio and render status in Workspace.');
      return;
    }
    if (!targetProject.qcPassed) {
      setPreflightError(
        targetProject.qcMessage || 'Required quality-control checks have not passed yet.'
      );
      return;
    }
    if (!targetProject.metadataReady) {
      const missing = targetProject.metadataChecks?.missing?.filter((m) => m !== 'Thumbnail') || [];
      setPreflightError(
        `Required YouTube metadata is incomplete (${missing.join(', ') || 'check metadata'}). Click Edit Metadata or Generate AI Metadata.`
      );
      return;
    }
    if (!isConnected) {
      setPreflightError('YouTube account is not connected. Connect your channel to upload.');
      onOpenYouTubeSettings?.();
      return;
    }

    onOpenPublishModal?.(targetProject);
  };

  const handleGenerateClick = async () => {
    if (!heroProject || !onGenerateMetadata) return;
    setIsGeneratingMeta(true);
    try {
      await onGenerateMetadata(heroProject.slug, false);
      setPreflightError(null);
    } finally {
      setIsGeneratingMeta(false);
    }
  };

  const queueProjects = projects.filter((p) => !heroProject || p.slug !== heroProject.slug).slice(0, 6);
  const inProgressCount = projects.filter((p) => !p.renderReady).length;
  const vidWidth = heroProject?.probe?.width || 1080;
  const vidHeight = heroProject?.probe?.height || 1920;

  if (!heroProject) {
    return (
      <div className={`rounded-2xl p-12 text-center space-y-4 ${surface}`}>
        <div className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center bg-amber-500/15 text-amber-500">
          <Film className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-semibold tracking-tight">No Completed Video Ready to Upload Yet</h1>
        <p className="text-xs opacity-65 max-w-md mx-auto leading-relaxed">
          {projects.length === 0
            ? 'No video projects were found in the local workspace yet.'
            : `${inProgressCount} ${inProgressCount === 1 ? 'project is' : 'projects are'} currently in production without a final rendered MP4. Once a video finishes rendering and passes QC, it will appear here ready to upload.`}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => onNavigateTab('library')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs ${btnPrimary}`}
          >
            <FolderKanban className="w-3.5 h-3.5" />
            Open Video Library
          </button>
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs ${btnSecondary}`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing…' : 'Refresh Status'}
          </button>
        </div>
      </div>
    );
  }

  const tagsList = Array.isArray(heroProject.metadata?.tags)
    ? heroProject.metadata.tags
    : String(heroProject.metadata?.tags || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

  return (
    <div className="space-y-8">
      {/* Top Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs opacity-55 mb-1">
            <span>{isManuallySelected ? 'Selected Video' : 'Upload Station'}</span>
            <span>·</span>
            <span>{channelName}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
            {heroProject.metadata?.youtubeTitle || heroProject.title}
          </h1>
        </div>
        {isManuallySelected && onResetToLatest && (
          <button
            type="button"
            onClick={onResetToLatest}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${btnSecondary}`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to latest
          </button>
        )}
      </div>

      {/* Hero Split: Player + Readiness & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <StudioVideoPlayer
            videoSrc={heroProject.renderReady ? `/api/media/stream/${heroProject.slug}` : null}
            poster={heroProject.thumbnail || undefined}
            width={vidWidth}
            height={vidHeight}
            initialDuration={heroProject.probe?.duration || 0}
            dark={dark}
          />
        </div>

        <div className="lg:col-span-7 space-y-5">
          {/* Status & Series Row */}
          <div className="flex flex-wrap items-center gap-2">
            {statusMeta && <StatusBadge status={statusMeta.label} tone={statusMeta.tone} dark={dark} />}
            {heroProject.series && (
              <button
                type="button"
                onClick={() => onOpenSeries?.(heroProject.series.seriesId)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${btnSecondary}`}
              >
                <Layers className="w-3 h-3 text-amber-500" />
                {heroProject.series.seriesTitle} · Pt {heroProject.series.partNumber}
              </button>
            )}
            <span className="text-xs font-mono opacity-50 ml-auto">{heroProject.slug}</span>
          </div>

          {/* Preflight Readiness Grid */}
          <div className={`rounded-2xl p-5 space-y-4 ${surface}`}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                {
                  label: 'Production',
                  ok: Boolean(heroProject.productionComplete),
                  text: heroProject.productionComplete ? 'Completed' : 'Incomplete'
                },
                {
                  label: 'Quality Control',
                  ok: Boolean(heroProject.qcPassed),
                  text: heroProject.qcPassed
                    ? 'QC Passed'
                    : heroProject.qcVerdict === 'failed'
                      ? 'QC Failed'
                      : 'QC Required'
                },
                {
                  label: 'YouTube Account',
                  ok: isConnected,
                  text: isConnected ? channel.channelTitle || 'Connected' : 'Disconnected'
                },
                {
                  label: 'Metadata',
                  ok: Boolean(heroProject.metadataReady),
                  text: heroProject.metadataReady ? 'Ready' : 'Incomplete'
                }
              ].map((item) => (
                <div key={item.label} className={`rounded-xl p-3 ${surfaceSubtle}`}>
                  <div className="text-[11px] opacity-55 mb-1">{item.label}</div>
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    {item.ok ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    )}
                    <span className="truncate">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Technical Specs Strip */}
            <div
              className={`flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 border-t text-xs font-mono opacity-70 ${
                dark ? 'border-white/[0.06]' : 'border-zinc-200/70'
              }`}
            >
              <span>{heroProject.probe?.durationFormatted || formatDurationCompact(heroProject.probe?.duration)}</span>
              <span>
                {vidWidth} × {vidHeight}
              </span>
              <span>{heroProject.probe?.sizeFormatted || formatBytesCompact(heroProject.probe?.size)}</span>
              <span>{heroProject.probe?.fps || 30} FPS</span>
              {heroProject.renderModified && (
                <span className="font-sans">
                  Rendered {new Date(heroProject.renderModified).toLocaleDateString()}
                </span>
              )}
            </div>

            {/* Actionable Preflight Callout */}
            {(preflightError ||
              !isConnected ||
              !heroProject.metadataReady ||
              !heroProject.qcPassed ||
              !heroProject.productionComplete ||
              activeUpload?.status === 'failed' ||
              activeUpload?.status === 'error') &&
              !heroProject.metadata?.youtubeVideoId && (
                <div
                  className={`rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 ${
                    dark
                      ? 'bg-amber-500/10 border border-amber-500/25 text-amber-200'
                      : 'bg-amber-50 border border-amber-200 text-amber-900'
                  }`}
                >
                  <div className="flex items-start gap-2.5 text-xs">
                    <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium">Preflight attention needed</div>
                      <div className="opacity-80 mt-0.5">
                        {preflightError ||
                          activeUpload?.error ||
                          activeUpload?.message ||
                          (!isConnected
                            ? 'YouTube account is not connected via Google OAuth yet.'
                            : heroProject.missingRequirements?.join(' ') ||
                              'Complete preflight requirements before uploading.')}
                      </div>
                    </div>
                  </div>
                  {!isConnected ? (
                    <button
                      type="button"
                      onClick={onOpenYouTubeSettings}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500 text-zinc-950 hover:bg-amber-400 cursor-pointer"
                    >
                      Connect Account
                    </button>
                  ) : !heroProject.metadataReady && onGenerateMetadata ? (
                    <button
                      type="button"
                      onClick={handleGenerateClick}
                      disabled={isGeneratingMeta}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500 text-zinc-950 hover:bg-amber-400 cursor-pointer"
                    >
                      {isGeneratingMeta ? 'Generating…' : 'Generate AI Metadata'}
                    </button>
                  ) : null}
                </div>
              )}

            {/* Primary Hero Actions */}
            <div className="pt-1 space-y-3">
              {activeUpload?.status === 'uploading' ? (
                <div className={`rounded-xl p-4 space-y-2 ${surfaceSubtle}`}>
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="flex items-center gap-2">
                      <Upload className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
                      Uploading to YouTube…
                    </span>
                    <span className="font-mono">
                      {formatBytesCompact(activeUpload.bytesUploaded || 0)} /{' '}
                      {formatBytesCompact(activeUpload.totalBytes || heroProject.probe?.size)} ·{' '}
                      {activeUpload.progress ?? activeUpload.percent ?? 0}%
                    </span>
                  </div>
                  <div className={`h-1.5 rounded-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-zinc-200'}`}>
                    <div
                      className="h-full bg-amber-500 transition-all duration-300"
                      style={{ width: `${activeUpload.progress ?? activeUpload.percent ?? 0}%` }}
                    />
                  </div>
                </div>
              ) : heroProject.metadata?.youtubeVideoId ? (
                <div className="space-y-3">
                  <div className={`rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2 ${surfaceSubtle}`}>
                    <div className="text-xs">
                      <div className="font-semibold">
                        {statusMeta?.key === 'published' && 'Published on YouTube'}
                        {statusMeta?.key === 'scheduled' && 'Scheduled for YouTube Release'}
                        {statusMeta?.key === 'uploaded_private' && 'Uploaded Privately to YouTube'}
                        {statusMeta?.key === 'uploaded_unlisted' && 'Uploaded as Unlisted on YouTube'}
                      </div>
                      <div className="opacity-65 font-mono mt-0.5">
                        ID: {heroProject.metadata.youtubeVideoId}
                        {statusMeta?.key === 'scheduled' && heroProject.metadata.scheduledPublishTime && (
                          <span className="font-sans">
                            {' '}
                            · {formatDateTimeInZone(heroProject.metadata.scheduledPublishTime, heroProject.metadata.schedulingTimezone)} (
                            {formatRelativeCountdown(heroProject.metadata.scheduledPublishTime)})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={heroProject.metadata.youtubeUrl || `https://youtu.be/${heroProject.metadata.youtubeVideoId}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs ${btnPrimary}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      {statusMeta?.key === 'published' ? 'View on YouTube' : 'Watch on YouTube'}
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigateTab('library')}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
                    >
                      Select another video
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenWorkspace(heroProject.slug)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
                    >
                      Manage
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handlePrimaryUploadClick(heroProject)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload to YouTube
                  </button>

                  {!heroProject.metadataReady && onGenerateMetadata && (
                    <button
                      type="button"
                      onClick={handleGenerateClick}
                      disabled={isGeneratingMeta}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
                    >
                      <Sparkles className={`w-3.5 h-3.5 text-amber-500 ${isGeneratingMeta ? 'animate-spin' : ''}`} />
                      {isGeneratingMeta ? 'Generating…' : 'Generate AI Metadata'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenMetadataModal?.(heroProject)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit Metadata
                  </button>

                  {!isConnected && (
                    <button
                      type="button"
                      onClick={onOpenYouTubeSettings}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-amber-500/15 text-amber-400 border border-amber-500/30 hover:bg-amber-500/25 cursor-pointer"
                    >
                      <Plug className="w-3.5 h-3.5" />
                      Connect Account
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenWorkspace(heroProject.slug)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium cursor-pointer ${btnGhost}`}
                  >
                    Open Workspace
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Metadata Preview Strip */}
          <div className={`rounded-2xl p-4 space-y-2 ${surfaceSubtle}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider opacity-55">
                Description &amp; Metadata
              </span>
              <span className="text-[11px] font-mono opacity-55">
                {getCategoryLabel(heroProject.metadata?.categoryId)} ·{' '}
                {(heroProject.metadata?.defaultLanguage || 'en').toUpperCase()} · {tagsList.length} tags
              </span>
            </div>
            <p className="text-xs opacity-75 line-clamp-2 leading-relaxed">
              {heroProject.metadata?.youtubeDescription ||
                'No description drafted yet. Click Generate AI Metadata or Edit Metadata.'}
            </p>
          </div>
        </div>
      </div>

      {/* Recent Videos Queue */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-tight">Recent Videos Queue</h2>
          <button
            type="button"
            onClick={() => onNavigateTab('library')}
            className="text-xs opacity-65 hover:opacity-100 inline-flex items-center gap-1 transition-opacity cursor-pointer"
          >
            View All
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {queueProjects.length === 0 ? (
          <div className={`rounded-2xl p-8 text-center text-xs opacity-60 ${surface}`}>
            No other local video projects found.
          </div>
        ) : (
          <div
            className={`rounded-2xl divide-y overflow-hidden ${surface} ${
              dark ? 'divide-white/[0.06]' : 'divide-zinc-100'
            }`}
          >
            {queueProjects.map((proj) => {
              const projUpload = uploadState[proj.slug];
              const projStatus = getPublishStatusMeta(proj, projUpload);
              const ytId = proj.metadata?.youtubeVideoId;
              const dateLabel = proj.renderModified
                ? new Date(proj.renderModified).toLocaleDateString()
                : proj.projectModified
                  ? new Date(proj.projectModified).toLocaleDateString()
                  : 'Draft';

              return (
                <div
                  key={proj.slug}
                  onClick={() => {
                    if (proj.renderReady && onSelectHeroSlug) {
                      onSelectHeroSlug(proj.slug);
                    } else {
                      onOpenWorkspace(proj.slug);
                    }
                  }}
                  className={`p-3.5 flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                    dark ? 'hover:bg-white/[0.03]' : 'hover:bg-zinc-50/70'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-12 rounded-lg overflow-hidden bg-black shrink-0 relative flex items-center justify-center">
                      {proj.thumbnail ? (
                        <img
                          src={proj.thumbnail}
                          alt={proj.metadata?.youtubeTitle || proj.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Film className="w-4 h-4 text-zinc-500" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">
                        {proj.metadata?.youtubeTitle || proj.title}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs opacity-60 mt-0.5">
                        <StatusBadge status={projStatus.label} tone={projStatus.tone} dark={dark} />
                        {proj.renderReady && proj.probe?.durationFormatted && (
                          <span className="font-mono">{proj.probe.durationFormatted}</span>
                        )}
                        <span className="hidden sm:inline">{dateLabel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                    {proj.isEligibleToUpload ? (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectHeroSlug?.(proj.slug);
                          handlePrimaryUploadClick(proj);
                        }}
                        className={`px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer ${btnPrimary}`}
                      >
                        <Upload className="w-3 h-3" />
                        <span className="hidden sm:inline">Upload</span>
                      </button>
                    ) : ytId ? (
                      <a
                        href={proj.metadata?.youtubeUrl || `https://youtu.be/${ytId}`}
                        target="_blank"
                        rel="noreferrer"
                        className={`px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1 ${btnSecondary}`}
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span className="hidden sm:inline">YouTube</span>
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => onOpenWorkspace(proj.slug)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${btnGhost}`}
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
