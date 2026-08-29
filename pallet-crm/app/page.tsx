'use client';

import { useEffect, useState, useCallback } from 'react';
import { Lead } from '@/lib/sheets';
import Board from '@/components/Board';

export default function Home() {
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadLeads = useCallback(async () => {
    try {
      const res = await fetch('/api/leads', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load leads');
      const data = await res.json();
      setLeads(data.leads);
      setLoadError(null);
      setRefreshKey((k) => k + 1); // forces Board to remount with fresh data
    } catch (e) {
      setLoadError('Could not load leads. Check the connection and try refreshing.');
    }
  }, []);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  return (
    <main className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-5">
        <h1 className="font-display font-bold text-xl text-ink uppercase tracking-wide">
          Pallet &amp; Crate Kingdom — Leads
        </h1>
        <button
          onClick={loadLeads}
          className="text-sm font-display font-semibold uppercase tracking-wide text-oakdeep border border-oak rounded-md px-3 py-1.5 hover:bg-oak/10"
        >
          Refresh
        </button>
      </div>

      {loadError && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-2 rounded-md mb-4">{loadError}</div>
      )}

      {leads === null && !loadError && (
        <div className="text-steel text-sm">Loading leads…</div>
      )}

      {leads && <Board key={refreshKey} initialLeads={leads} onRefresh={loadLeads} />}
    </main>
  );
}
