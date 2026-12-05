export const CATEGORY_OPTIONS = [
  { id: '27', label: 'Education' },
  { id: '28', label: 'Science & Technology' },
  { id: '26', label: 'Howto & Style' },
  { id: '1', label: 'Film & Animation' },
  { id: '22', label: 'People & Blogs' },
  { id: '25', label: 'News & Politics' }
];

export const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English (en)' },
  { code: 'en-US', label: 'English (United States)' },
  { code: 'en-GB', label: 'English (United Kingdom)' },
  { code: 'en-IN', label: 'English (India)' },
  { code: 'hi', label: 'Hindi (hi)' }
];

export function getLocalTimezone() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
    return tz === 'Asia/Calcutta' ? 'Asia/Kolkata' : tz;
  } catch (_) {
    return 'Asia/Kolkata';
  }
}

export const DEFAULT_LOCAL_TIMEZONE = getLocalTimezone();
export const DEFAULT_PUBLISH_TIME = '00:00'; // 12:00 AM Local Midnight

export const TIMEZONE_OPTIONS = [
  { id: 'Asia/Kolkata', label: 'India Standard Time (Asia/Kolkata · IST)' },
  { id: 'America/New_York', label: 'Eastern Time (America/New_York · US)' },
  { id: 'America/Chicago', label: 'Central Time (America/Chicago · US)' },
  { id: 'America/Denver', label: 'Mountain Time (America/Denver · US)' },
  { id: 'America/Los_Angeles', label: 'Pacific Time (America/Los_Angeles · US)' },
  { id: 'UTC', label: 'Coordinated Universal Time (UTC)' },
  { id: 'Europe/London', label: 'London (Europe/London)' },
  { id: 'Asia/Singapore', label: 'Singapore (Asia/Singapore)' },
  { id: 'Asia/Dubai', label: 'Dubai (Asia/Dubai)' }
];

export function getCategoryLabel(categoryId) {
  const found = CATEGORY_OPTIONS.find(c => String(c.id) === String(categoryId || '27'));
  return found ? found.label : `Category ${categoryId || '27'}`;
}

export function getLanguageLabel(langCode) {
  const found = LANGUAGE_OPTIONS.find(l => l.code === (langCode || 'en'));
  return found ? found.label : (langCode || 'en');
}

export function formatDurationCompact(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const total = Math.round(Number(seconds));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function formatBytesCompact(bytes) {
  if (!bytes || bytes <= 0) return '0 MB';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

export const DEFAULT_USA_TIMEZONE = DEFAULT_LOCAL_TIMEZONE;
export const DEFAULT_USA_PUBLISH_TIME = DEFAULT_PUBLISH_TIME;

/**
 * Converts a local wall-clock YYYY-MM-DD and HH:MM in an explicit IANA timezone
 * into a UTC ISO-8601 timestamp string using Intl.DateTimeFormat.
 */
export function zonedDateTimeToIso(dateStr, timeStr, timeZone = DEFAULT_LOCAL_TIMEZONE) {
  if (!dateStr || !timeStr) return null;
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, minute] = timeStr.split(':').map(Number);
  if ([year, month, day, hour, minute].some(n => Number.isNaN(n))) return null;

  // Initial UTC guess matching wall clock numbers
  const utcGuess = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));

  try {
    const dtf = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    const parts = dtf.formatToParts(utcGuess).reduce((acc, p) => {
      if (p.type !== 'literal') acc[p.type] = parseInt(p.value, 10);
      return acc;
    }, {});
    const tzHour = parts.hour === 24 ? 0 : parts.hour;
    const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, tzHour, parts.minute, parts.second);
    const offsetMs = asUtc - utcGuess.getTime();
    return new Date(utcGuess.getTime() - offsetMs).toISOString();
  } catch (_) {
    return new Date(`${dateStr}T${timeStr}:00`).toISOString();
  }
}

/**
 * Extracts { date: 'YYYY-MM-DD', time: 'HH:MM' } in an explicit IANA timezone
 * from an ISO timestamp string (used for populating date/time inputs cleanly).
 */
export function isoToZonedDateAndTime(isoStr, timeZone = DEFAULT_LOCAL_TIMEZONE) {
  if (!isoStr) return { date: '', time: DEFAULT_USA_PUBLISH_TIME };
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return { date: '', time: DEFAULT_USA_PUBLISH_TIME };
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).formatToParts(d).reduce((acc, p) => {
      if (p.type !== 'literal') acc[p.type] = p.value;
      return acc;
    }, {});
    const hour = parts.hour === '24' ? '00' : String(parts.hour).padStart(2, '0');
    return {
      date: `${parts.year}-${parts.month}-${parts.day}`,
      time: `${hour}:${String(parts.minute).padStart(2, '0')}`
    };
  } catch (_) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hour = String(d.getHours()).padStart(2, '0');
    const minute = String(d.getMinutes()).padStart(2, '0');
    return { date: `${year}-${month}-${day}`, time: `${hour}:${minute}` };
  }
}

/**
 * Generates the next N upcoming daily schedule slots at `targetTime` (default 12:00 AM / 00:00)
 * in `timeZone`, guaranteed at least 15 minutes in the future.
 */
export function getUpcomingUsaPublishSlots(
  days = 7,
  timeZone = DEFAULT_LOCAL_TIMEZONE,
  targetTime = DEFAULT_PUBLISH_TIME,
  nowDate = new Date()
) {
  let nyParts;
  try {
    nyParts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(nowDate).reduce((acc, p) => {
      if (p.type !== 'literal') acc[p.type] = parseInt(p.value, 10);
      return acc;
    }, {});
  } catch (_) {
    nyParts = {
      year: nowDate.getUTCFullYear(),
      month: nowDate.getUTCMonth() + 1,
      day: nowDate.getUTCDate()
    };
  }

  const labelFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  const slots = [];
  for (let dayOffset = 1; dayOffset <= days + 4 && slots.length < days; dayOffset += 1) {
    const candidate = new Date(Date.UTC(nyParts.year, nyParts.month - 1, nyParts.day + dayOffset));
    const yyyy = candidate.getUTCFullYear();
    const mm = String(candidate.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(candidate.getUTCDate()).padStart(2, '0');
    const scheduledDate = `${yyyy}-${mm}-${dd}`;
    const isoString = zonedDateTimeToIso(scheduledDate, targetTime, timeZone);
    if (!isoString || new Date(isoString).getTime() - nowDate.getTime() < 15 * 60 * 1000) {
      continue;
    }

    const parts = labelFormatter.formatToParts(new Date(isoString)).reduce((acc, p) => {
      if (p.type !== 'literal') acc[p.type] = p.value;
      return acc;
    }, {});

    slots.push({
      dayIndex: slots.length,
      scheduledDate,
      scheduledTime: targetTime,
      timezone: timeZone,
      isoString,
      weekdayLabel: parts.weekday || '',
      dateLabel: `${parts.month || ''} ${parts.day || ''}`.trim()
    });
  }

  return slots;
}

/**
 * Returns the next upcoming target wall-clock time (default 12:00 AM / 00:00)
 * in the target USA timezone, guaranteed at least 15 minutes in the future.
 */
export function getNextUsaPublishSlot(
  timeZone = DEFAULT_LOCAL_TIMEZONE,
  targetTime = DEFAULT_PUBLISH_TIME,
  nowDate = new Date()
) {
  return getUpcomingUsaPublishSlots(1, timeZone, targetTime, nowDate)[0];
}

export function formatDateTimeInZone(isoStr, timeZone = DEFAULT_LOCAL_TIMEZONE) {
  if (!isoStr) return '—';
  try {
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return isoStr;
    return d.toLocaleString('en-US', {
      timeZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZoneName: 'short'
    });
  } catch (_) {
    return new Date(isoStr).toLocaleString();
  }
}

export function formatRelativeCountdown(isoStr) {
  if (!isoStr) return '';
  const diff = new Date(isoStr).getTime() - Date.now();
  if (isNaN(diff) || diff <= 0) return 'Release window reached';
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  if (days > 0) return `in ${days}d ${hours}h`;
  if (hours > 0) return `in ${hours}h ${mins}m`;
  return `in ${mins}m`;
}

export function getPublishStatusMeta(project, activeUpload = null) {
  if (activeUpload?.status === 'uploading') {
    return { key: 'uploading', label: 'Uploading', tone: 'gold' };
  }
  if (activeUpload?.status === 'failed' || activeUpload?.status === 'error') {
    return { key: 'upload_failed', label: 'Upload failed', tone: 'crimson' };
  }

  const key = project?.publishStatus;
  switch (key) {
    case 'ready_to_upload':
      return { key, label: 'Ready to upload', tone: 'emerald' };
    case 'uploading':
      return { key, label: 'Uploading', tone: 'gold' };
    case 'uploaded_private':
      return { key, label: 'Uploaded privately', tone: 'muted' };
    case 'uploaded_unlisted':
      return { key, label: 'Uploaded unlisted', tone: 'gold' };
    case 'scheduled':
      return { key, label: 'Scheduled', tone: 'gold' };
    case 'published':
      return { key, label: 'Published', tone: 'emerald' };
    case 'upload_failed':
      return { key, label: 'Upload failed', tone: 'crimson' };
    case 'qc_required':
      return { key, label: 'QC required', tone: 'crimson' };
    case 'metadata_required':
      return { key, label: 'Metadata required', tone: 'gold' };
    case 'in_production':
    default:
      return { key: 'in_production', label: 'In production', tone: 'muted' };
  }
}

export function compareRecency(a, b) {
  const timeA = a.renderModified ? new Date(a.renderModified).getTime() : 0;
  const timeB = b.renderModified ? new Date(b.renderModified).getTime() : 0;
  if (timeA && !timeB) return -1;
  if (!timeA && timeB) return 1;
  if (timeB !== timeA) return timeB - timeA;
  return (a.slug || '').localeCompare(b.slug || '');
}

export function selectLatestStudioProject(projects = []) {
  if (!Array.isArray(projects) || projects.length === 0) return null;
  const tier1 = projects.filter(p => p.isEligibleToUpload).sort(compareRecency);
  if (tier1.length > 0) return tier1[0];
  const tier2 = projects.filter(p => p.renderReady && p.productionComplete && !p.metadata?.youtubeVideoId).sort(compareRecency);
  if (tier2.length > 0) return tier2[0];
  const tier3 = projects.filter(p => p.renderReady && p.productionComplete && p.qcPassed && !!p.metadata?.youtubeVideoId).sort(compareRecency);
  if (tier3.length > 0) return tier3[0];
  const tier4 = projects.filter(p => p.renderReady).sort(compareRecency);
  if (tier4.length > 0) return tier4[0];
  return null;
}
