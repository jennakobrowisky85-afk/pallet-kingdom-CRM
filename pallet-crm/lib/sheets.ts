import { google } from 'googleapis';

const SHEET_TAB = 'Leads';

// Column layout — must match the actual Google Sheet exactly.
// A: date  B: your-name  C: your-email  D: tel-475  E: your-subject
// F: your-message  G: gclid  H: utm_source  I: utm_medium  J: utm_campaign
// K: Stage  L: Stage Date  M: Notes  N: Notes Date
export const COLUMNS = {
  date: 0,
  name: 1,
  email: 2,
  phone: 3,
  interest: 4,
  message: 5,
  gclid: 6,
  utmSource: 7,
  utmMedium: 8,
  utmCampaign: 9,
  stage: 10,
  stageDate: 11,
  notes: 12,
  notesDate: 13,
};

export const STAGES = ['New Lead', 'Contacted', 'Quoted', 'Won', 'Lost'] as const;
export type Stage = (typeof STAGES)[number];

export interface Lead {
  row: number; // actual sheet row number, used as the unique id
  date: string;
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  stage: string;
  stageDate: string;
  notes: string;
  notesDate: string;
}

function getAuth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n');

  if (!email || !key) {
    throw new Error('Missing GOOGLE_SERVICE_ACCOUNT_EMAIL or GOOGLE_PRIVATE_KEY env vars');
  }

  return new google.auth.JWT({
    email,
    key,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
}

function getSheetId() {
  const id = process.env.GOOGLE_SHEET_ID;
  if (!id) throw new Error('Missing GOOGLE_SHEET_ID env var');
  return id;
}

export async function fetchLeads(): Promise<Lead[]> {
  const auth = getAuth();
  const sheets = google.sheets({ version: 'v4', auth });

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: getSheetId(),
    range: `${SHEET_TAB}!A2:N1000`,
  });

  const rows = res.data.values || [];

  return rows
    .map((r, i) => {
      const row = i + 2; // actual sheet row number (header is row 1)
      const name = r[COLUMNS.name] || '';
      if (!name) return null; // skip blank rows

      return {
        row,
        date: r[COLUMNS.date] || '',
        name,
        email: r[COLUMNS.email] || '',
        phone: r[COLUMNS.phone] || '',
        interest: r[COLUMNS.interest] || '',
        message: r[COLUMNS.message] || '',
        stage: r[COLUMNS.stage] || 'New Lead',
        stageDate: r[COLUMNS.stageDate] || '',
        notes: r[COLUMNS.notes] || '',
        notesDate: r[COLUMNS.notesDate] || '',
      };
    })
    .filter((l): l is Lead => l !== null);
}

export async function updateStage(row: number, stage: string): Promise<void> {
  const auth = getAuth();
  const sheets = google.sheets({ version: 'v4', auth });

  const today = new Date().toISOString().slice(0, 10);

  await sheets.spreadsheets.values.update({
    spreadsheetId: getSheetId(),
    range: `${SHEET_TAB}!K${row}:L${row}`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [[stage, today]] },
  });
}

export async function updateNotes(row: number, notes: string): Promise<void> {
  const auth = getAuth();
  const sheets = google.sheets({ version: 'v4', auth });

  const today = new Date().toISOString().slice(0, 10);

  await sheets.spreadsheets.values.update({
    spreadsheetId: getSheetId(),
    range: `${SHEET_TAB}!M${row}:N${row}`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [[notes, today]] },
  });
}
