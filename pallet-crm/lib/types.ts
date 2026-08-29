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
