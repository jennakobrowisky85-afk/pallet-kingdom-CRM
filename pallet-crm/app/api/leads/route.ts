import { NextResponse } from 'next/server';
import { fetchLeads } from '@/lib/sheets';

export const dynamic = 'force-dynamic'; // never cache — always read live sheet data

export async function GET() {
  try {
    const leads = await fetchLeads();
    return NextResponse.json({ leads });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message || 'Failed to fetch leads' }, { status: 500 });
  }
}
