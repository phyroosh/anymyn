import React, { useState, useEffect } from 'react';
import { Upload } from 'lucide-react';
import { zonedDateTimeToIso, formatDateTimeInZone, DEFAULT_LOCAL_TIMEZONE } from '../utils/studioHelpers.js';
import { getStudioTokens, Modal } from './ui/StudioPrimitives.jsx';

export default function PublishConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  project,
  formData,
  dark = true
}) {
  const [checked, setChecked] = useState(false);
  const { btnPrimary, btnSecondary } = getStudioTokens(dark);

  useEffect(() => {
    if (isOpen) setChecked(false);
  }, [isOpen]);

  if (!isOpen || !project || !formData) return null;

  const isScheduled = formData.privacy === 'scheduled';
  const schedIso =
    formData.scheduledPublishTime ||
    (isScheduled && formData.scheduledDate && formData.scheduledTime
      ? zonedDateTimeToIso(
          formData.scheduledDate,
          formData.scheduledTime,
          formData.timezone || DEFAULT_LOCAL_TIMEZONE
        )
      : null);

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title={isScheduled ? 'Confirm Scheduled Release' : 'Confirm Public Release'}
      subtitle={project.slug}
      dark={dark}
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        <div
          className={`rounded-xl p-3.5 space-y-1.5 text-xs ${
            dark ? 'bg-white/[0.03] border border-white/10' : 'bg-zinc-50 border border-zinc-200'
          }`}
        >
          <div className="flex justify-between gap-2">
            <span className="opacity-55">Title</span>
            <span className="font-medium text-right truncate">{formData.title}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="opacity-55">Visibility</span>
            <span className="font-medium uppercase">{formData.privacy}</span>
          </div>
          {isScheduled && schedIso && (
            <div className="flex justify-between gap-2">
              <span className="opacity-55">Release Window</span>
              <span className="font-medium text-right">
                {formatDateTimeInZone(schedIso, formData.timezone || DEFAULT_LOCAL_TIMEZONE)}
              </span>
            </div>
          )}
        </div>

        <label
          className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs cursor-pointer ${
            dark ? 'bg-amber-500/10 border border-amber-500/25' : 'bg-amber-50 border border-amber-200'
          }`}
        >
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-0.5 accent-amber-500"
          />
          <span>
            I confirm that title, metadata, and release visibility are verified for YouTube upload.
          </span>
        </label>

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
            disabled={!checked}
            onClick={() => {
              onConfirm?.();
              onClose?.();
            }}
            className={`px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer ${
              !checked ? 'opacity-40 cursor-not-allowed bg-zinc-500 text-white' : btnPrimary
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            Confirm &amp; Upload
          </button>
        </div>
      </div>
    </Modal>
  );
}
