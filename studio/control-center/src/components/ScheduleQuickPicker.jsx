import React, { useMemo } from 'react';
import { Calendar, AlertCircle } from 'lucide-react';
import {
  TIMEZONE_OPTIONS,
  DEFAULT_USA_TIMEZONE,
  DEFAULT_USA_PUBLISH_TIME,
  zonedDateTimeToIso,
  isoToZonedDateAndTime,
  getUpcomingUsaPublishSlots,
  formatDateTimeInZone,
  formatRelativeCountdown
} from '../utils/studioHelpers.js';

/**
 * Shared schedule picker combining manual date/time/timezone selection
 * (defaulting to 12:00 AM Eastern Time) with quick 7-day 12:00 AM presets.
 */
export default function ScheduleQuickPicker({
  scheduledDate,
  scheduledTime,
  timezone = DEFAULT_USA_TIMEZONE,
  timezoneChoices = TIMEZONE_OPTIONS,
  showTimezoneSelect = true,
  compact = false,
  idPrefix = 'pub',
  onUpdate
}) {
  const effectiveTz = timezone || DEFAULT_USA_TIMEZONE;

  const upcomingSlots = useMemo(
    () => getUpcomingUsaPublishSlots(7, effectiveTz, DEFAULT_USA_PUBLISH_TIME),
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
    if (onUpdate) {
      onUpdate({
        scheduledDate,
        scheduledTime,
        timezone: effectiveTz,
        ...patch
      });
    }
  };

  return (
    <div style={{
      padding: compact ? 12 : 14,
      borderRadius: 8,
      background: 'var(--bg-panel)',
      border: '1px solid var(--accent-gold-border)',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }}>
      {/* Manual Date, Time (12:00 AM default), and optional Timezone */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: showTimezoneSelect ? '1fr 1fr 1.25fr' : '1fr 1fr',
        gap: 10
      }}>
        <div>
          <label
            htmlFor={`${idPrefix}-date-input`}
            style={{ display: 'block', fontSize: 11.5, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4 }}
          >
            Date
          </label>
          <input
            id={`${idPrefix}-date-input`}
            type="date"
            min={minDateInZone}
            value={scheduledDate}
            onChange={e => updateField({ scheduledDate: e.target.value })}
            className="anymyn-input"
          />
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            <label
              htmlFor={`${idPrefix}-time-input`}
              style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-secondary)' }}
            >
              Time
            </label>
            {scheduledTime !== DEFAULT_USA_PUBLISH_TIME && (
              <button
                type="button"
                onClick={() => updateField({ scheduledTime: DEFAULT_USA_PUBLISH_TIME })}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  fontSize: 10.5,
                  fontWeight: 600,
                  color: 'var(--accent-gold)',
                  cursor: 'pointer'
                }}
              >
                Reset 12:00 AM
              </button>
            )}
          </div>
          <input
            id={`${idPrefix}-time-input`}
            type="time"
            value={scheduledTime}
            onChange={e => updateField({ scheduledTime: e.target.value })}
            className="anymyn-input"
          />
        </div>

        {showTimezoneSelect && (
          <div>
            <label
              htmlFor={`${idPrefix}-tz-select`}
              style={{ display: 'block', fontSize: 11.5, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4 }}
            >
              Timezone
            </label>
            <select
              id={`${idPrefix}-tz-select`}
              value={effectiveTz}
              onChange={e => updateField({ timezone: e.target.value })}
              className="anymyn-select"
            >
              {timezoneChoices.map(tz => (
                <option key={tz.id} value={tz.id}>{tz.label}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Quick Pick: Next 7 Days at 12:00 AM */}
      <div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 6
        }}>
          <span style={{
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: 5
          }}>
            <Calendar size={12} color="var(--accent-gold)" />
            <span>Quick Pick · Next 7 Days at 12:00 AM ({effectiveTz})</span>
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
          gap: 6
        }}>
          {upcomingSlots.map((slot) => {
            const isSelected =
              scheduledDate === slot.scheduledDate &&
              scheduledTime === slot.scheduledTime;
            return (
              <button
                key={slot.scheduledDate}
                type="button"
                onClick={() => updateField({
                  scheduledDate: slot.scheduledDate,
                  scheduledTime: slot.scheduledTime,
                  timezone: effectiveTz
                })}
                title={`Schedule for ${formatDateTimeInZone(slot.isoString, effectiveTz)}`}
                style={{
                  padding: compact ? '6px 4px' : '7px 4px',
                  borderRadius: 6,
                  cursor: 'pointer',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1,
                  background: isSelected ? 'var(--accent-gold-light)' : 'var(--bg-surface)',
                  border: `1.5px solid ${isSelected ? 'var(--accent-gold)' : 'var(--border-delicate)'}`,
                  color: isSelected ? 'var(--accent-gold)' : 'var(--text-primary)',
                  transition: 'all 0.12s ease'
                }}
              >
                <span style={{ fontSize: 10, fontWeight: 600, opacity: isSelected ? 1 : 0.72 }}>
                  {slot.dayIndex === 0 ? 'Next' : slot.weekdayLabel}
                </span>
                <span style={{ fontSize: 11.5, fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {slot.dateLabel}
                </span>
                <span className="font-mono" style={{ fontSize: 9.5, opacity: 0.78 }}>
                  12 AM
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Preview / Validation */}
      {scheduledIso && (
        <div style={{
          padding: '8px 10px',
          borderRadius: 6,
          background: scheduledIsValid ? 'var(--bg-surface)' : 'var(--accent-crimson-light)',
          border: `1px solid ${scheduledIsValid ? 'var(--border-delicate)' : 'rgba(224, 83, 83, 0.35)'}`,
          fontSize: 11.5
        }}>
          {scheduledIsValid ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600, color: 'var(--accent-gold)' }}>
                Publishes {formatDateTimeInZone(scheduledIso, effectiveTz)}
              </span>
              <span className="font-mono" style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>
                {formatRelativeCountdown(scheduledIso)}
              </span>
            </div>
          ) : (
            <div style={{ color: 'var(--accent-crimson)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <AlertCircle size={13} />
              <span>Scheduled publication time must be in the future.</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
