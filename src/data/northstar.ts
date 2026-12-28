import type { ProductId } from '@/types'

/**
 * Northstar Industries, the invented pump maker used in every product demonstration. One pump, one week, one decision.
 * Every part of the site that shows it reads the facts from here, so no two screens can disagree.
 * All names, records, dates and amounts are made up, and the pages say so.
 */
export const northstar = {
  name: 'Northstar Industries',
  what: 'A fictional maker of industrial pumps',
  site: 'North Plant',
  line: 'Line 2',
  pump: 'Pump P-207',
  pumpJob: 'Cools the machining on Line 2',
  now: 'Tuesday 10 March, 09:00',
  situation: 'A cooling pump on Line 2 is vibrating above its limit. If it stops, the line stops.',
  /** The homepage's one line about it. */
  order: { id: 'Order 5521', what: '24 pumps for Harbor Mills', due: 'Wednesday 18 March' },
  approver: 'Plant maintenance manager',
  note: 'Fictional company. Illustrative data.',
} as const

export type StageId = ProductId

export const stages: { id: StageId; name: string; verb: string; headline: string }[] = [
  { id: 'span', name: 'Span', verb: 'Connect', headline: 'See the risk before it becomes a problem.' },
  { id: 'bearing', name: 'Bearing', verb: 'Decide', headline: 'Understand the options before making the decision.' },
  { id: 'den', name: 'Den', verb: 'Execute', headline: 'Turn the decision into coordinated action.' },
]

/* ---------- Span: the sources and what they know ---------- */

export type SourceId = 'sensors' | 'maintenance' | 'erp' | 'procurement' | 'email' | 'schedule'

export interface Source {
  id: SourceId
  name: string
  type: string
  /** The one line that matters for this pump. */
  finding: string
  facts: [label: string, value: string][]
  synced: string
  related: SourceId[]
  /** Whether it adds to the risk, or only to the context. */
  signal: boolean
}

export const sources: Source[] = [
  { id: 'sensors', name: 'Equipment sensors', type: 'Telemetry stream', finding: 'Vibration is 7.8 mm/s. The limit is 7.0.', facts: [['Vibration', '7.8 mm/s, limit 7.0'], ['Six weeks ago', '4.2 mm/s'], ['Bearing temperature', '81 °C, up from 68 °C'], ['Crossed the limit', 'Monday 9 March']], synced: 'Streaming', related: ['maintenance', 'schedule'], signal: true },
  { id: 'maintenance', name: 'Maintenance history', type: 'Work-order system', finding: 'Two similar pumps failed 9 to 16 days after crossing the limit.', facts: [['Last service', '12 January'], ['Same bearing replaced', '14 months ago'], ['Similar failures', '2, after 9 and 16 days']], synced: 'Every 15 minutes', related: ['sensors', 'erp'], signal: true },
  { id: 'erp', name: 'ERP inventory', type: 'Stock records', finding: 'One bearing kit is in stock. No spare pump is.', facts: [['Bearing kit BK-44', '1 in Central Stores'], ['Complete pump', 'None in stock'], ['Kit value', '$1,150']], synced: 'Every hour', related: ['maintenance', 'procurement'], signal: false },
  { id: 'procurement', name: 'Procurement records', type: 'Purchasing system', finding: 'A new pump takes nine days to arrive.', facts: [['Supplier', 'Calder Parts'], ['Complete pump', '$18,400'], ['Lead time', '9 days, arriving 19 March']], synced: 'Every hour', related: ['erp'], signal: false },
  { id: 'email', name: 'Operational email', type: 'Shared mailbox', finding: '“P-207 has been louder since Monday.”', facts: [['From', 'Line 2 shift lead'], ['Received', 'Tuesday, 06:42'], ['Linked to', 'Pump P-207']], synced: 'As it arrives', related: ['sensors', 'schedule'], signal: true },
  { id: 'schedule', name: 'Production schedule', type: 'Planning system', finding: 'Order 5521 needs Line 2 until 18 March.', facts: [['Order 5521', '24 pumps, 14 finished'], ['Due', 'Wednesday 18 March'], ['Next gap on Line 2', 'Tonight, 22:00 to 04:00']], synced: 'Every 15 minutes', related: ['sensors', 'email'], signal: true },
]

/** The digital twin: places, and the equipment in them. `feeds` lists what depends on it. */
export const facilities: { id: string; name: string; what: string; equipment: { id: string; name: string; state: 'risk' | 'fine'; feeds: string[]; sources: SourceId[] }[] }[] = [
  { id: 'plant', name: 'North Plant', what: 'Three machining lines', equipment: [
    { id: 'p207', name: 'Pump P-207', state: 'risk', feeds: ['Line 2', 'Order 5521'], sources: ['sensors', 'maintenance', 'email'] },
    { id: 'line2', name: 'Line 2', state: 'risk', feeds: ['Order 5521'], sources: ['schedule', 'sensors'] },
    { id: 'line1', name: 'Line 1', state: 'fine', feeds: ['Other orders'], sources: ['schedule'] },
  ] },
  { id: 'stores', name: 'Central Stores', what: 'Parts and spares', equipment: [
    { id: 'bk44', name: 'Bearing kit BK-44', state: 'fine', feeds: ['Pump P-207'], sources: ['erp', 'procurement'] },
  ] },
  { id: 'test', name: 'Test Center', what: 'Final checks before shipping', equipment: [
    { id: 'rig', name: 'Test rig 3', state: 'fine', feeds: ['Order 5521'], sources: ['schedule'] },
  ] },
]

/** What Span concludes, with the evidence behind it. */
export const finding = {
  title: 'P-207 could fail as early as 18 March',
  text: 'Similar pumps failed 9 to 16 days after crossing the limit. That window opens on the day Order 5521 is due.',
  /** Both halves in one sentence, for the homepage. */
  sentence: 'P-207 could fail as early as 18 March, the day Order 5521 is due.',
  evidence: ['sensors', 'maintenance', 'email', 'schedule'] as SourceId[],
}

/* ---------- Bearing: the three responses ---------- */

export type PlanId = 'repair' | 'replace' | 'monitor'
export type Risk = 'Low' | 'Medium' | 'High'

export interface Plan {
  id: PlanId
  name: string
  line: string
  when: string
  impact: string
  downtime: string
  /** Planned hours, for drawing. */
  hours: number
  stock: string
  cost: string
  amount: number
  risk: Risk
  gain: string
  tradeoff: string
  recommended?: true
}

export const plans: Plan[] = [
  { id: 'repair', name: 'Immediate maintenance', line: 'Replace the bearing tonight, between shifts.', when: 'Tonight, 22:00', impact: 'Order 5521 stays on time', downtime: '6 hours, planned', hours: 6, stock: 'Uses the one bearing kit in stock', cost: '$3,200', amount: 3200, risk: 'Low', gain: 'Removes the fault eight days before the order is due.', tradeoff: 'Leaves no spare kit until a new one arrives.', recommended: true },
  { id: 'replace', name: 'Planned replacement', line: 'Order a new pump and fit it on Saturday 21 March.', when: 'Saturday 21 March', impact: 'Order 5521 is at risk', downtime: '10 hours, planned', hours: 10, stock: 'No pump in stock, nine days to arrive', cost: '$21,900', amount: 21900, risk: 'Medium', gain: 'A new pump, and no repeat of this fault for years.', tradeoff: 'Eleven more days running above the limit.' },
  { id: 'monitor', name: 'Continue monitoring', line: 'Keep running and check the reading every hour.', when: 'From now', impact: 'Order 5521 could miss its date', downtime: 'None now, about 64 hours if it fails', hours: 64, stock: 'Keeps the kit on the shelf', cost: '$0 now, about $96,000 if it fails', amount: 96000, risk: 'High', gain: 'No interruption today.', tradeoff: 'The likely failure window opens on 18 March.' },
]

export const recommendation = 'The kit is in stock and Line 2 has a gap tonight, so the repair costs least and protects the order.'

/* ---------- Den: agents and their work ---------- */

export type AgentId = 'maintenance' | 'procurement' | 'scheduling' | 'notification' | 'followup'

export const agents: { id: AgentId; name: string; job: string }[] = [
  { id: 'maintenance', name: 'Maintenance agent', job: 'Opens and tracks the work order' },
  { id: 'procurement', name: 'Procurement agent', job: 'Reserves and orders parts' },
  { id: 'scheduling', name: 'Scheduling agent', job: 'Moves people, lines and time slots' },
  { id: 'notification', name: 'Notification agent', job: 'Tells the people affected' },
  { id: 'followup', name: 'Follow-up agent', job: 'Checks that it worked' },
]

/** What each agent does under each plan. The order is the order of work. `result` is the line in the summary. */
export const tasks: Record<PlanId, { agent: AgentId; task: string; result: string }[]> = {
  repair: [
    { agent: 'maintenance', task: 'Open work order 731 for tonight, 22:00', result: 'Work order 731 is open' },
    { agent: 'procurement', task: 'Reserve kit BK-44 and order another', result: 'Kit reserved, replacement on order' },
    { agent: 'scheduling', task: 'Assign two technicians and hold Line 2 until 04:00', result: 'Two technicians booked for six hours' },
    { agent: 'notification', task: 'Tell the shift lead, planning and sales', result: 'Three teams told' },
    { agent: 'followup', task: 'Check the vibration after 24 and 72 hours', result: 'Two checks booked' },
  ],
  replace: [
    { agent: 'procurement', task: 'Order a complete pump from Calder Parts', result: 'Pump ordered, due 19 March' },
    { agent: 'maintenance', task: 'Open work order 731 for Saturday 21 March', result: 'Work order 731 is open' },
    { agent: 'scheduling', task: 'Move part of Order 5521 to Line 1', result: 'Four pumps moved to Line 1' },
    { agent: 'notification', task: 'Warn sales that Order 5521 is at risk', result: 'Sales and planning told' },
    { agent: 'followup', task: 'Check the vibration every hour until the swap', result: 'Hourly checks running' },
  ],
  monitor: [
    { agent: 'followup', task: 'Check the vibration every hour', result: 'Hourly checks running' },
    { agent: 'maintenance', task: 'Prepare work order 731, ready to open', result: 'Work order 731 is ready' },
    { agent: 'procurement', task: 'Hold kit BK-44 for P-207', result: 'Kit held' },
    { agent: 'scheduling', task: 'Keep two technicians on call', result: 'Two technicians on call' },
    { agent: 'notification', task: 'Alert the manager above 8.5 mm/s', result: 'Alert set' },
  ],
}
