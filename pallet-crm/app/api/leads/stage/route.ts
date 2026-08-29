import { NextResponse } from 'next/server';
import { updateStage } from '@/lib/sheets';
import { STAGES } from '@/lib/types';

export async function POST(req: Request) {
  try {
    const { row, stage } = await req.json();

    if (!row || typeof row !== 'number') {
      return NextResponse.json({ error: 'row is required' }, { status: 400 });
    }
    if (!STAGES.includes(stage)) {
      return NextResponse.json({ error: 'Invalid stage' }, { status: 400 });
    }

    await updateStage(row, stage);
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message || 'Failed to update stage' }, { status: 500 });
  }
}
