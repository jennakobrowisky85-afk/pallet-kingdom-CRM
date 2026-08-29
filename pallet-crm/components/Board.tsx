'use client';

import { useState } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { Lead, STAGES } from '@/lib/sheets';
import Column from './Column';
import LeadDetailModal from './LeadDetailModal';

export default function Board({
  initialLeads,
  onRefresh,
}: {
  initialLeads: Lead[];
  onRefresh: () => void;
}) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [activeLead, setActiveLead] = useState<Lead | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleDragEnd(result: DropResult) {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const row = Number(draggableId);
    const newStage = destination.droppableId;
    const today = new Date().toISOString().slice(0, 10);

    // optimistic update
    setLeads((prev) =>
      prev.map((l) => (l.row === row ? { ...l, stage: newStage, stageDate: today } : l))
    );

    try {
      const res = await fetch('/api/leads/stage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ row, stage: newStage }),
      });
      if (!res.ok) throw new Error('Update failed');
    } catch (e) {
      setError('Could not save that move — reverting. Check your connection and try again.');
      onRefresh(); // pull fresh truth from the sheet on failure
    }
  }

  function handleNotesSaved(row: number, notes: string, notesDate: string) {
    setLeads((prev) => prev.map((l) => (l.row === row ? { ...l, notes, notesDate } : l)));
    setActiveLead((prev) => (prev && prev.row === row ? { ...prev, notes, notesDate } : prev));
  }

  return (
    <>
      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-2 rounded-md mb-3 flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="font-semibold px-2">×</button>
        </div>
      )}

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-3 overflow-x-auto pb-4">
          {STAGES.map((stage) => (
            <Column
              key={stage}
              stage={stage}
              leads={leads.filter((l) => l.stage === stage)}
              onOpen={setActiveLead}
            />
          ))}
        </div>
      </DragDropContext>

      {activeLead && (
        <LeadDetailModal
          lead={activeLead}
          onClose={() => setActiveLead(null)}
          onNotesSaved={handleNotesSaved}
        />
      )}
    </>
  );
}
