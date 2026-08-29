import { NextResponse } from 'next/server';
import { updateNotes } from '@/lib/sheets';

export async function POST(req: Request) {
  try {
    const { row, notes } = await req.json();

    if (!row || typeof row !== 'number') {
      return NextResponse.json({ error: 'row is required' }, { status: 400 });
    }

    await updateNotes(row, typeof notes === 'string' ? notes : '');
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message || 'Failed to update notes' }, { status: 500 });
  }
}
