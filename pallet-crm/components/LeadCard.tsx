'use client';

import { Draggable } from '@hello-pangea/dnd';
import { Lead } from '@/lib/sheets';

function daysSince(dateStr: string): number | null {
  if (!dateStr) return null;
  const then = new Date(dateStr);
  if (isNaN(then.getTime())) return null;
  const now = new Date();
  return Math.floor((now.getTime() - then.getTime()) / (1000 * 60 * 60 * 24));
}

export default function LeadCard({
  lead,
  index,
  onOpen,
}: {
  lead: Lead;
  index: number;
  onOpen: (lead: Lead) => void;
}) {
  const days = daysSince(lead.stageDate);
  const isClosed = lead.stage === 'Won' || lead.stage === 'Lost';
  const isStuck = !isClosed && days !== null && days >= 3;

  return (
    <Draggable draggableId={String(lead.row)} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onOpen(lead)}
          className={`bg-white rounded-lg border border-[#e9e0d0] p-3.5 mb-2.5 cursor-pointer transition-shadow hover:shadow-md ${
            snapshot.isDragging ? 'shadow-lg ring-2 ring-amber' : ''
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <span className="font-display font-semibold text-ink text-sm">{lead.name || 'Unnamed'}</span>
            {isStuck && (
              <span className="text-[10px] font-display font-semibold uppercase tracking-wide bg-amber/20 text-oakdeep px-1.5 py-0.5 rounded whitespace-nowrap">
                {days}d
              </span>
            )}
          </div>
          {lead.interest && <div className="text-xs text-steel mt-1">{lead.interest}</div>}
          {lead.phone && <div className="text-xs text-steel">{lead.phone}</div>}
        </div>
      )}
    </Draggable>
  );
}
