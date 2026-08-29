'use client';

import { Droppable } from '@hello-pangea/dnd';
import { Lead } from '@/lib/sheets';
import LeadCard from './LeadCard';

export default function Column({
  stage,
  leads,
  onOpen,
}: {
  stage: string;
  leads: Lead[];
  onOpen: (lead: Lead) => void;
}) {
  return (
    <div className="flex-1 min-w-[240px] max-w-[300px] flex flex-col bg-[#efe8d8] rounded-xl">
      <div className="px-3.5 py-3 flex items-center justify-between border-b border-[#e2d9c8]">
        <span className="font-display font-semibold uppercase text-xs tracking-wide text-oakdeep">
          {stage}
        </span>
        <span className="text-xs bg-white rounded-full px-2 py-0.5 text-steel font-medium">
          {leads.length}
        </span>
      </div>

      <Droppable droppableId={stage}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 p-2.5 min-h-[120px] transition-colors ${
              snapshot.isDraggingOver ? 'bg-amber/10' : ''
            }`}
          >
            {leads.map((lead, i) => (
              <LeadCard key={lead.row} lead={lead} index={i} onOpen={onOpen} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
