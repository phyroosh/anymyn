import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Calendar,
  AlertCircle,
  X,
  Film
} from 'lucide-react';
import {
  TIMEZONE_OPTIONS,
  DEFAULT_LOCAL_TIMEZONE,
  DEFAULT_PUBLISH_TIME,
  zonedDateTimeToIso,
  isoToZonedDateAndTime,
  getUpcomingUsaPublishSlots,
  formatDateTimeInZone,
  formatRelativeCountdown,
  formatDurationCompact
} from '../../utils/studioHelpers.js';

/**
 * Shared minimal obsidian/alabaster surface & control class tokens
 * matching the anymyn-GEMINI-2 design system.
 */
export function getStudioTokens(dark) {
  return {
    surface: dark
      ? 'bg-[#111114] border border-white/[0.08]'
      : 'bg-white border border-zinc-200/90 shadow-sm',
    surfaceSubtle: dark
      ? 'bg-white/[0.03] border border-white/[0.06]'
      : 'bg-zinc-50 border border-zinc-200/70',
    btnPrimary: dark
      ? 'bg-zinc-100 text-zinc-950 hover:bg-white font-medium'
      : 'bg-zinc-900 text-white hover:bg-zinc-800 font-medium',
    btnSecondary: dark
      ? 'bg-white/[0.06] text-zinc-200 hover:bg-white/[0.11] border border-white/[0.08]'
      : 'bg-white text-zinc-800 hover:bg-zinc-50 border border-zinc-200 shadow-xs',
    btnGhost: dark
      ? 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06]'
      : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100',
    inputCls: dark
      ? 'bg-zinc-900/90 border border-white/10 text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/60 focus:outline-none rounded-lg px-3 py-2 text-sm'
      : 'bg-white border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none rounded-lg px-3 py-2 text-sm'
  };
}

/**
 * Copy text safely with fallback for restricted localhost/iframe contexts.
 */
export function copyTextSafe(text, onSuccess) {
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => onSuccess && onSuccess())
      .catch(() => fallbackCopy(text, onSuccess));
  } else {
    fallbackCopy(text, onSuccess);
  }
}

function fallbackCopy(text, onSuccess) {
  const el = document.createElement('textarea');
  el.value = text;
  el.style.position = 'fixed';
  el.style.opacity = '0';
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand('copy');
    if (onSuccess) onSuccess();
  } catch (_) {}
  document.body.removeChild(el);
}

/**
 * Unified minimal status pill.
 */
export function StatusBadge({ status, tone, dark }) {
  const label = String(status || 'Draft');
  const norm = label.toLowerCase();

  let resolvedTone = tone;
  if (!resolvedTone) {
    if (
      norm.includes('public') && !norm.includes('unlisted') ||
      norm === 'pass' ||
      norm === 'passed' ||
      norm === 'ready' ||
      norm === 'ready to upload' ||
      norm === 'active' ||
      norm === 'published' ||
      norm === 'connected' ||
      norm === 'complete' ||
      norm === 'verified'
    ) {
      resolvedTone = 'emerald';
    } else if (
      norm.includes('schedul') ||
      norm.includes('upload') ||
      norm.includes('progress') ||
      norm === 'paused' ||
      norm.includes('unlisted') ||
      norm.includes('override')
    ) {
      resolvedTone = 'amber';
    } else if (
      norm.includes('fail') ||
      norm.includes('error') ||
      norm.includes('missing') ||
      norm.includes('required')
    ) {
      resolvedTone = 'crimson';
    } else {
      resolvedTone = 'muted';
    }
  }

  const clsMap = {
    emerald: dark
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: dark
      ? 'bg-amber-500/15 text-amber-300 border-amber-500/25'
      : 'bg-amber-50 text-amber-700 border-amber-200',
    gold: dark
      ? 'bg-amber-500/15 text-amber-300 border-amber-500/25'
      : 'bg-amber-50 text-amber-700 border-amber-200',
    crimson: dark
      ? 'bg-rose-500/15 text-rose-300 border-rose-500/25'
      : 'bg-rose-50 text-rose-700 border-rose-200',
    muted: dark
      ? 'bg-white/[0.06] text-zinc-300 border-white/10'
      : 'bg-zinc-100 text-zinc-700 border-zinc-200'
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap ${
        clsMap[resolvedTone] || clsMap.muted
      }`}
    >
      {label}
    </span>
  );
}

/**
 * Minimal accessible modal wrapper with Escape & backdrop close.
 */
export function Modal({
  open,
  onClose,
  title,
  subtitle,
  headerActions,
  children,
  dark,
  maxWidth = 'max-w-2xl',
  disableBackdropClose = false
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape' && !disableBackdropClose) onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, disableBackdropClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={() => {
        if (!disableBackdropClose) onClose?.();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`w-full ${maxWidth} max-h-[90vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl ${
          dark
            ? 'bg-[#121216] border border-white/10 text-zinc-100'
            : 'bg-white border border-zinc-200 text-zinc-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`px-6 py-4 flex items-center justify-between gap-4 border-b ${
            dark ? 'border-white/[0.08]' : 'border-zinc-200/80'
          }`}
        >
          <div className="min-w-0">
            <h2 className="text-base font-semibold tracking-tight truncate">{title}</h2>
            {subtitle && (
              <p className="text-xs opacity-60 truncate mt-0.5">{subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {headerActions}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className={`p-1.5 rounded-lg transition-colors ${
                dark ? 'hover:bg-white/10 text-zinc-400' : 'hover:bg-zinc-100 text-zinc-500'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="p-6 overflow-y-auto space-y-5">{children}</div>
      </div>
    </div>
  );
}

/**
 * Real HTML5 Video Player matching the anymyn-GEMINI-2 frame & controls.
 * Supports external seeking (e.g. clicking a storyboard scene or script beat).
 */
export function StudioVideoPlayer({
  videoSrc,
  poster,
  width = 1080,
  height = 1920,
  initialDuration = 0,
  externalSeekSec = null,
  onClearExternalSeek,
  playbackRate = 1,
  compact = false,
  dark = true
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialDuration || 0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isLandscape = width > height;

  useEffect(() => {
    setPlaying(false);
    setCurrentTime(0);
    setDuration(initialDuration || 0);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [videoSrc, initialDuration]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  useEffect(() => {
    if (externalSeekSec !== null && externalSeekSec !== undefined && videoRef.current) {
      const target = Math.max(0, Math.min(duration || 9999, Number(externalSeekSec)));
      videoRef.current.currentTime = target;
      setCurrentTime(target);
      videoRef.current.play().then(() => setPlaying(true)).catch(() => {});
      onClearExternalSeek?.();
    }
  }, [externalSeekSec, duration, onClearExternalSeek]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const toggleFullscreen = () => {
    const target = containerRef.current || videoRef.current;
    if (!target) return;
    if (!document.fullscreenElement) {
      target.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleSeek = (e) => {
    const val = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
    }
    setCurrentTime(val);
  };

  const effectiveDuration = duration || initialDuration || 60;

  return (
    <div
      ref={containerRef}
      className={`relative rounded-2xl overflow-hidden select-none mx-auto flex flex-col justify-between ${
        isLandscape ? 'w-full aspect-video' : compact ? 'w-full max-w-[260px] aspect-[9/16]' : 'w-full max-w-[300px] aspect-[9/16]'
      } ${dark ? 'bg-[#09090B] border border-white/10' : 'bg-zinc-950 border border-zinc-200 shadow-lg'}`}
    >
      {videoSrc ? (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={poster || undefined}
          playsInline
          preload="metadata"
          onClick={togglePlay}
          onTimeUpdate={() => {
            if (videoRef.current) {
              setCurrentTime(videoRef.current.currentTime);
              if (videoRef.current.duration) setDuration(videoRef.current.duration);
            }
          }}
          onLoadedMetadata={() => {
            if (videoRef.current?.duration) setDuration(videoRef.current.duration);
          }}
          onEnded={() => setPlaying(false)}
          className="absolute inset-0 w-full h-full object-cover cursor-pointer bg-black"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-500 p-6 text-center">
          <Film className="w-8 h-8 mb-2 opacity-60" />
          <span className="text-xs">Rendered MP4 unavailable</span>
        </div>
      )}

      {/* Center Play Overlay (only visible when paused or hovered) */}
      {videoSrc && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause video' : 'Play video'}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/55 hover:bg-black/75 border border-white/25 backdrop-blur-md flex items-center justify-center text-white transition-opacity ${
            playing ? 'opacity-0 hover:opacity-100' : 'opacity-100'
          }`}
        >
          {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </button>
      )}

      {/* Top Aspect Badge */}
      <div className="relative z-10 p-3 flex items-center justify-between pointer-events-none">
        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-black/60 text-zinc-200 border border-white/15">
          {isLandscape ? '16:9' : '9:16'}
        </span>
      </div>

      {/* Bottom Scrubber Controls */}
      {videoSrc && (
        <div className="relative z-10 p-3 pt-8 bg-gradient-to-t from-black/90 via-black/45 to-transparent space-y-2">
          <input
            type="range"
            min={0}
            max={effectiveDuration}
            step={0.1}
            value={Math.min(currentTime, effectiveDuration)}
            onChange={handleSeek}
            aria-label="Seek video"
            className="w-full h-1 bg-white/25 rounded-lg appearance-none cursor-pointer accent-amber-400"
          />
          <div className="flex items-center justify-between text-white text-xs">
            <div className="flex items-center gap-2">
              <button type="button" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'} className="p-1 hover:text-amber-300">
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button type="button" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} className="p-1 hover:text-amber-300">
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <span className="font-mono text-[11px] text-zinc-300 tabular-nums">
                {formatDurationCompact(currentTime)} / {formatDurationCompact(effectiveDuration)}
              </span>
            </div>
            <button type="button" onClick={toggleFullscreen} aria-label="Toggle fullscreen" className="p-1 hover:text-amber-300">
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Shared Schedule Quick Picker (12:00 AM local clock default + 7-day quick pills).
 */
export function ScheduleQuickPicker({
  scheduledDate,
  scheduledTime,
  timezone = DEFAULT_LOCAL_TIMEZONE,
  timezoneChoices = TIMEZONE_OPTIONS,
  showTimezoneSelect = true,
  compact = false,
  idPrefix = 'pub',
  dark = true,
  onUpdate
}) {
  const effectiveTz = timezone || DEFAULT_LOCAL_TIMEZONE;
  const { inputCls, btnSecondary } = getStudioTokens(dark);

  const resolvedTzChoices = useMemo(() => {
    const exists = timezoneChoices.some((t) => t.id === effectiveTz);
    return exists
      ? timezoneChoices
      : [{ id: effectiveTz, label: `Local (${effectiveTz})` }, ...timezoneChoices];
  }, [timezoneChoices, effectiveTz]);

  const upcomingSlots = useMemo(
    () => getUpcomingUsaPublishSlots(7, effectiveTz, DEFAULT_PUBLISH_TIME),
    [effectiveTz]
  );

  const minDateInZone = useMemo(
    () => isoToZonedDateAndTime(new Date().toISOString(), effectiveTz).date || undefined,
    [effectiveTz]
  );

  const scheduledIso = zonedDateTimeToIso(scheduledDate, scheduledTime, effectiveTz);
  const scheduledIsValid = Boolean(
    scheduledIso && new Date(scheduledIso).getTime() > Date.now() + 60 * 1000
  );

  const updateField = (patch) => {
    onUpdate?.({
      scheduledDate,
      scheduledTime,
      timezone: effectiveTz,
      ...patch
    });
  };

  return (
    <div
      className={`rounded-xl ${compact ? 'p-3' : 'p-4'} space-y-3 border ${
        dark ? 'bg-white/[0.03] border-white/10' : 'bg-zinc-50 border-zinc-200'
      }`}
    >
      <div className={`grid grid-cols-1 ${showTimezoneSelect ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-3`}>
        <div>
          <label htmlFor={`${idPrefix}-date-input`} className="block text-[11px] font-medium opacity-65 mb-1">
            Date
          </label>
          <input
            id={`${idPrefix}-date-input`}
            type="date"
            min={minDateInZone}
            value={scheduledDate}
            onChange={(e) => updateField({ scheduledDate: e.target.value })}
            className={`w-full ${inputCls}`}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor={`${idPrefix}-time-input`} className="text-[11px] font-medium opacity-65">
              Time
            </label>
            {scheduledTime !== DEFAULT_PUBLISH_TIME && (
              <button
                type="button"
                onClick={() => updateField({ scheduledTime: DEFAULT_PUBLISH_TIME })}
                className="text-[10.5px] font-medium text-amber-500 hover:underline"
              >
                Reset 12:00 AM
              </button>
            )}
          </div>
          <input
            id={`${idPrefix}-time-input`}
            type="time"
            value={scheduledTime}
            onChange={(e) => updateField({ scheduledTime: e.target.value })}
            className={`w-full ${inputCls}`}
          />
        </div>

        {showTimezoneSelect && (
          <div>
            <label htmlFor={`${idPrefix}-tz-select`} className="block text-[11px] font-medium opacity-65 mb-1">
              Timezone
            </label>
            <select
              id={`${idPrefix}-tz-select`}
              value={effectiveTz}
              onChange={(e) => updateField({ timezone: e.target.value })}
              className={`w-full ${inputCls}`}
            >
              {resolvedTzChoices.map((tz) => (
                <option key={tz.id} value={tz.id}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Next 7 Days 12:00 AM quick pickers */}
      <div>
        <div className="flex items-center justify-between text-[11px] opacity-60 mb-1.5">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            Next 7 Days (12:00 AM slot)
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {upcomingSlots.map((slot) => {
            const isSelected =
              scheduledDate === slot.scheduledDate && scheduledTime === slot.scheduledTime;
            return (
              <button
                key={slot.scheduledDate}
                type="button"
                onClick={() =>
                  updateField({
                    scheduledDate: slot.scheduledDate,
                    scheduledTime: slot.scheduledTime
                  })
                }
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
                  isSelected
                    ? 'bg-amber-500 text-zinc-950 font-semibold'
                    : btnSecondary
                }`}
              >
                {slot.weekdayLabel} · {slot.dateLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Preview / Future Warning */}
      {scheduledIso && (
        <div className="pt-2 border-t border-current/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          {scheduledIsValid ? (
            <>
              <span className="opacity-70">
                Releases: <strong>{formatDateTimeInZone(scheduledIso, effectiveTz)}</strong>
              </span>
              <span className="text-amber-500 font-mono text-[11px]">
                {formatRelativeCountdown(scheduledIso)}
              </span>
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-rose-400">
              <AlertCircle className="w-3.5 h-3.5" />
              Scheduled time must be in the future.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
