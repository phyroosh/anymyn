import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  RefreshCw,
  Film,
  AlertCircle
} from 'lucide-react';
import {
  DEFAULT_LOCAL_TIMEZONE,
  DEFAULT_PUBLISH_TIME,
  zonedDateTimeToIso,
  isoToZonedDateAndTime,
  getNextUsaPublishSlot,
  formatDateTimeInZone,
  formatRelativeCountdown
} from '../utils/studioHelpers.js';
import {
  getStudioTokens,
  StatusBadge,
  Modal,
  ScheduleQuickPicker
} from './ui/StudioPrimitives.jsx';

export default function ScheduleView({
  projects = [],
  activeChannelKey = 'anymyn-finance',
  onSelectProject,
  onRefresh,
  onReschedule,
  onCancelSchedule,
  dark = true
}) {
  const [scheduleList, setScheduleList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [rescheduleModalItem, setRescheduleModalItem] = useState(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState(DEFAULT_PUBLISH_TIME);
  const [newTz, setNewTz] = useState(DEFAULT_LOCAL_TIMEZONE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalError, setModalError] = useState('');

  const [cancelModalItem, setCancelModalItem] = useState(null);
  const [isCancelling, setIsCancelling] = useState(false);

  const { surface, btnPrimary, btnSecondary } = getStudioTokens(dark);

  const fetchSchedule = async () => {
    setIsLoading(true);
    try {
      const url =
        activeChannelKey && activeChannelKey !== 'all'
          ? `/api/youtube/schedule?channelKey=${encodeURIComponent(activeChannelKey)}`
          : '/api/youtube/schedule';
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setScheduleList(data.schedule || []);
      }
    } catch (err) {
      console.error('Failed to fetch schedule:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedule();
  }, [projects, activeChannelKey]);

  // Merge DB schedule records and disk project metadata cleanly without duplicates
  const scheduledMap = new Map();
  for (const row of scheduleList) {
    const key = row.project_slug || row.youtube_video_id || row.id;
    scheduledMap.set(key, {
      id: key,
      slug: row.project_slug,
      title: row.youtube_title || row.title || row.project_slug,
      thumbnail: row.project_slug ? `/api/media/thumbnail/${row.project_slug}` : row.thumbnail_url,
      scheduledIso: row.scheduled_publish_time || row.publish_at,
      timezone: row.scheduling_timezone || DEFAULT_LOCAL_TIMEZONE,
      youtubeVideoId: row.youtube_video_id
    });
  }
  for (const p of projects) {
    const meta = p.metadata || {};
    const isSched =
      meta.privacyStatus === 'scheduled' ||
      meta.youtubeStatus === 'scheduled' ||
      (meta.scheduledPublishTime && new Date(meta.scheduledPublishTime) > new Date());
    if (isSched && !scheduledMap.has(p.slug)) {
      scheduledMap.set(p.slug, {
        id: p.slug,
        slug: p.slug,
        title: meta.youtubeTitle || p.title,
        thumbnail: p.thumbnail,
        scheduledIso: meta.scheduledPublishTime,
        timezone: meta.schedulingTimezone || DEFAULT_LOCAL_TIMEZONE,
        youtubeVideoId: meta.youtubeVideoId
      });
    }
  }

  const items = Array.from(scheduledMap.values()).sort((a, b) => {
    const ta = a.scheduledIso ? new Date(a.scheduledIso).getTime() : Number.MAX_SAFE_INTEGER;
    const tb = b.scheduledIso ? new Date(b.scheduledIso).getTime() : Number.MAX_SAFE_INTEGER;
    return ta - tb;
  });

  const handleRefreshAll = async () => {
    await fetchSchedule();
    if (onRefresh) await onRefresh();
  };

  const openReschedule = (item) => {
    setRescheduleModalItem(item);
    setModalError('');
    const targetTz = item.timezone || DEFAULT_LOCAL_TIMEZONE;
    setNewTz(targetTz);
    if (item.scheduledIso) {
      const parsed = isoToZonedDateAndTime(item.scheduledIso, targetTz);
      setNewDate(parsed.date);
      setNewTime(parsed.time);
    } else {
      const slot = getNextUsaPublishSlot(targetTz, DEFAULT_PUBLISH_TIME);
      setNewDate(slot.scheduledDate);
      setNewTime(slot.scheduledTime);
    }
  };

  const handleConfirmReschedule = async () => {
    if (!rescheduleModalItem?.slug || !onReschedule) return;
    const iso = zonedDateTimeToIso(newDate, newTime, newTz);
    if (!iso || new Date(iso).getTime() <= Date.now() + 60 * 1000) {
      setModalError('Scheduled release time must be in the future.');
      return;
    }
    setIsSubmitting(true);
    setModalError('');
    try {
      await onReschedule(rescheduleModalItem.slug, iso, newTz);
      setRescheduleModalItem(null);
      await fetchSchedule();
    } catch (err) {
      setModalError(err.message || 'Failed to reschedule');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmCancel = async () => {
    if (!cancelModalItem?.slug || !onCancelSchedule) return;
    setIsCancelling(true);
    try {
      await onCancelSchedule(cancelModalItem.slug);
      setCancelModalItem(null);
      await fetchSchedule();
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Publishing Schedule</h1>
          <p className="text-xs opacity-60 mt-0.5">
            Upcoming YouTube scheduled releases synced with local DB
          </p>
        </div>
        <button
          type="button"
          onClick={handleRefreshAll}
          disabled={isLoading}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-amber-500' : ''}`} />
          Refresh Schedule
        </button>
      </div>

      {items.length === 0 ? (
        <div className={`rounded-2xl p-12 text-center space-y-3 ${surface}`}>
          <Calendar className="w-8 h-8 mx-auto opacity-30" />
          <div className="text-sm font-medium">No scheduled releases in queue</div>
          <p className="text-xs opacity-55">
            Schedule any rendered master from Studio Home or Video Workspace.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 ${surface}`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-16 rounded-lg overflow-hidden bg-black shrink-0 flex items-center justify-center">
                  {item.thumbnail ? (
                    <img src={item.thumbnail} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <Film className="w-4 h-4 text-zinc-500" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold truncate">{item.title}</span>
                    <StatusBadge status="Scheduled" dark={dark} />
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs opacity-70 mt-1.5 font-mono">
                    <span className="inline-flex items-center gap-1 font-sans">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      {formatDateTimeInZone(item.scheduledIso, item.timezone)}
                    </span>
                    {item.scheduledIso && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-500 font-sans font-medium">
                        {formatRelativeCountdown(item.scheduledIso)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {item.slug && (
                  <>
                    <button
                      type="button"
                      onClick={() => onSelectProject?.(item.slug)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${btnSecondary}`}
                    >
                      Open in Workspace
                    </button>
                    <button
                      type="button"
                      onClick={() => openReschedule(item)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${btnPrimary}`}
                    >
                      Reschedule
                    </button>
                    <button
                      type="button"
                      onClick={() => setCancelModalItem(item)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 cursor-pointer"
                    >
                      Cancel Schedule
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reschedule Modal */}
      <Modal
        open={Boolean(rescheduleModalItem)}
        onClose={() => setRescheduleModalItem(null)}
        title="Reschedule Release"
        subtitle={rescheduleModalItem?.title}
        dark={dark}
      >
        <div className="space-y-4">
          {modalError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {modalError}
            </div>
          )}
          <ScheduleQuickPicker
            idPrefix="sched-view"
            scheduledDate={newDate}
            scheduledTime={newTime}
            timezone={newTz}
            dark={dark}
            onUpdate={({ scheduledDate, scheduledTime, timezone }) => {
              setNewDate(scheduledDate);
              setNewTime(scheduledTime);
              setNewTz(timezone);
            }}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setRescheduleModalItem(null)}
              disabled={isSubmitting}
              className={`px-4 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmReschedule}
              disabled={isSubmitting}
              className={`px-5 py-2 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
            >
              {isSubmitting ? 'Saving…' : 'Save Schedule'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Cancel Schedule Confirmation Modal */}
      <Modal
        open={Boolean(cancelModalItem)}
        onClose={() => setCancelModalItem(null)}
        title="Cancel Scheduled Release"
        subtitle="Choose whether to revert this video to Private on YouTube."
        dark={dark}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs opacity-75 leading-relaxed">
            Canceling the schedule for <strong>{cancelModalItem?.title}</strong> removes the
            automatic publication trigger on YouTube and returns the video to Private visibility.
          </p>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setCancelModalItem(null)}
              disabled={isCancelling}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer ${btnSecondary}`}
            >
              Keep Scheduled
            </button>
            <button
              type="button"
              onClick={handleConfirmCancel}
              disabled={isCancelling}
              className="px-3.5 py-2 rounded-xl text-xs font-medium bg-rose-600 hover:bg-rose-500 text-white cursor-pointer"
            >
              {isCancelling ? 'Cancelling…' : 'Revert to Private'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
