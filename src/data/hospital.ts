/**
 * An invented city hospital on a Friday evening. The healthcare story and
 * the Industries page all read the facts from here.
 */
export const hospital = {
  name: 'A city hospital',
  now: 'Friday, 18:00',
  title: 'More patients than available beds on Friday',
  waiting: 14,
  free: 9,
  short: 5,
  cleared: 5,
  situation: '14 patients need a bed tonight and 9 are free. Five more patients are cleared to leave, but have no ride home.',
  decider: 'Charge nurse',
  note: 'Fictional hospital. Illustrative data.',
} as const

export type ResponseId = 'rides' | 'ward' | 'transfer'

export const responses: { id: ResponseId; name: string; beds: number; ready: string; needs: string; tradeoff: string; recommended?: true }[] = [
  { id: 'rides', name: 'Book five rides home', beds: 5, ready: '20:30', needs: 'Two transport crews, both free', tradeoff: 'No beds to spare', recommended: true },
  { id: 'ward', name: 'Open Ward 6', beds: 6, ready: '22:00', needs: 'Two more nurses on shift', tradeoff: 'Staff called in from rest' },
  { id: 'transfer', name: 'Transfer five patients', beds: 5, ready: '23:30', needs: 'A partner hospital to agree', tradeoff: 'Patients moved late at night' },
]

/** Where the facts live before anything is connected: one row from each system. */
export const scattered: { id: 'records' | 'sheet' | 'email' | 'sensors' | 'erp'; name: string; row: string; value?: string }[] = [
  { id: 'records', name: 'Patient records', row: 'Waiting for a bed', value: '14' },
  { id: 'sheet', name: 'Spreadsheet', row: 'Beds free', value: '9' },
  { id: 'email', name: 'Email', row: 'Five cleared to leave. No rides booked.' },
  { id: 'sensors', name: 'Building sensors', row: 'Ward 6 monitors', value: 'Ready' },
  { id: 'erp', name: 'ERP', row: 'Transport crews', value: '2 free' },
]

/** What the five add up to. */
export const answer = 'Five beds short. Five patients only need a ride home.'
