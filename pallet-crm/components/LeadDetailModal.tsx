'use client';

import { useState, useEffect } from 'react';
import { Lead } from '@/lib/sheets';

export default function LeadDetailModal({
  lead,
  onClose,
  onNotesSaved,
}: {
  lead: Lead;
  onClose: () => void;
  onNotesSaved: (row: number, notes: string, notesDate: string) => void;
}) {
  const [notes, setNotes] = useState(lead.notes);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setNotes(lead.notes);
    setSaved(false);
  }, [lead]);

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch('/api/leads/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ row: lead.row, notes }),
      });
      if (!res.ok) throw new Error('Save failed');
      const today = new Date().toISOString().slice(0, 10);
      onNotesSaved(lead.row, notes, today);
      setSaved(true);
    } catch (e) {
      alert('Could not save notes — check your connection and try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-md w-full max-h-[85vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-[#e9e0d0] flex items-start justify-between">
          <div>
            <h2 className="font-display font-semibold text-lg text-ink">{lead.name}</h2>
            <span className="text-xs font-display uppercase tracking-wide text-oakdeep">
              {lead.stage}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-steel hover:text-ink text-xl leading-none px-1"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="p-5 space-y-4">
          <Field label="Email" value={lead.email} href={lead.email ? `mailto:${lead.email}` : undefined} />
          <Field label="Phone" value={lead.phone} href={lead.phone ? `tel:${lead.phone}` : undefined} />
          <Field label="Interested In" value={lead.interest} />
          <Field label="Message" value={lead.message} multiline />
          <Field label="Submitted" value={lead.date} />
          <Field label="Stage Since" value={lead.stageDate} />

          <div>
            <label className="block text-xs font-display font-semibold uppercase tracking-wide text-ink mb-1.5">
              Notes {lead.notesDate && <span className="text-steel font-normal normal-case">— last updated {lead.notesDate}</span>}
            </label>
            <textarea
              value={notes}
              onChange={(e) => { setNotes(e.target.value); setSaved(false); }}
              rows={4}
              className="w-full border border-[#e2d9c8] rounded-md p-2.5 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-amber"
              placeholder="Add a note about this lead..."
            />
            <button
              onClick={handleSave}
              disabled={saving}
              className="mt-2 bg-amber text-ink font-display font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-md hover:opacity-90 disabled:opacity-50"
            >
              {saving ? 'Saving…' : saved ? 'Saved ✓' : 'Save Note'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  href,
  multiline,
}: {
  label: string;
  value: string;
  href?: string;
  multiline?: boolean;
}) {
  if (!value) return null;
  return (
    <div>
      <div className="text-xs font-display font-semibold uppercase tracking-wide text-steel mb-0.5">
        {label}
      </div>
      {href ? (
        <a href={href} className="text-sm text-oakdeep underline">
          {value}
        </a>
      ) : (
        <div className={`text-sm text-ink ${multiline ? 'whitespace-pre-wrap' : ''}`}>{value}</div>
      )}
    </div>
  );
}
