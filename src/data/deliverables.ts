import { phases } from './engagement'
import { agents, finding, northstar, plans, recommendation, sources, tasks, type SourceId } from './northstar'

/**
 * The two sample documents on the homepage. Both are about Northstar Industries, the invented pump maker, and every page
 * of them says so. Facts about the pump come from northstar.ts, and phases from engagement.ts. Everything else is made up.
 */

export type Block =
  | { kind: 'text'; text: string }
  | { kind: 'lead'; text: string }
  | { kind: 'facts'; rows: [label: string, value: string][] }
  /** `widths` are shares of the page. `pick` marks one row, `small` heads it with a line of its own. */
  | { kind: 'table'; head: string[]; rows: string[][]; widths?: number[]; pick?: number; small?: string }
  | { kind: 'columns'; lists: { title: string; items: string[] }[] }
  | { kind: 'bars'; label: string; ticks: { at: number; name: string }[]; rows: Bar[]; caption: string }
  | { kind: 'architecture'; caption: string }
  | { kind: 'signature'; role: string }

export interface Bar {
  name: string
  /** Shares of the width, from 0 to 1. Without `to` it's a moment. */
  from: number
  to?: number
  text: string
  /** Where the text goes when it doesn't fit inside. */
  beside?: 'before' | 'after'
  look: 'ink' | 'fox' | 'open'
}

export interface Part {
  title: string
  /** Uses the full width of the page, with its title above. */
  wide?: true
  blocks: Block[]
}

export interface Deliverable {
  id: 'decision' | 'blueprint'
  name: string
  /** What it's for, in one line. */
  purpose: string
  title: string
  number: string
  version: string
  meta: [label: string, value: string][]
  summary: string
  pages: Part[][]
}

const source = (id: SourceId) => sources.find((entry) => entry.id === id)!
const fact = (id: SourceId, label: string) => source(id).facts.find(([name]) => name === label)![1]
const phase = (id: string) => phases.find((entry) => entry.id === id)!
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

const repair = plans.find(({ id }) => id === 'repair')!

/* ---------- Decision record ---------- */

/** The timeline starts on Monday 9 March and shows 17 days. */
const march = (day: number, hour = 0) => (day - 9 + hour / 24) / 17

const decision: Deliverable = {
  id: 'decision',
  name: 'Decision record',
  purpose: 'What was decided, on what evidence, and who answers for it.',
  title: 'Pump P-207: repair, replace or keep monitoring',
  number: 'NI-DR-001',
  version: '1.0',
  meta: [['Prepared for', northstar.name], ['Decision owner', northstar.approver], ['Date', 'Tuesday 10 March'], ['Status', 'For approval']],
  summary: `Recommended: ${lower(repair.name)}, tonight at 22:00.`,
  pages: [
    [
      { title: 'Business problem', blocks: [
        { kind: 'text', text: northstar.situation },
        { kind: 'text', text: `Line 2 is making ${northstar.order.id}: ${northstar.order.what}, due on ${northstar.order.due}. The question is when to take the pump out of service, and how.` },
      ] },
      { title: 'Situation summary', blocks: [
        { kind: 'text', text: `${source('sensors').finding} Six weeks ago it was ${fact('sensors', 'Six weeks ago')}. ${finding.text}` },
        { kind: 'bars', label: 'Timeline from 9 to 25 March', ticks: [9, 12, 15, 18, 21].map((day) => ({ at: march(day), name: `${day} March` })), rows: [
          { name: 'Order 5521', from: march(9), to: march(18), text: 'In production', look: 'open' },
          { name: 'Likely failure', from: march(18), to: march(26), text: '18 to 25 March', look: 'fox' },
          { name: 'Repair', from: march(10, 22), text: 'Tonight, 22:00 to 04:00', beside: 'after', look: 'ink' },
          { name: 'New pump', from: march(21), text: 'Saturday 21 March', beside: 'before', look: 'ink' },
        ], caption: 'A repair fits before the window opens. A replacement doesn’t.' },
        { kind: 'facts', rows: [['If it fails', 'About 64 hours stopped, and about $96,000'], ['If it’s repaired', `${repair.downtime}, and ${repair.cost}`]] },
      ] },
    ],
    [
      { title: 'Evidence', blocks: [
        { kind: 'table', head: ['Source', 'What it shows', 'Supporting detail'], widths: [24, 38, 38], rows: [
          [source('sensors').name, source('sensors').finding, `Bearing temperature is ${fact('sensors', 'Bearing temperature')}. The limit was crossed on ${fact('sensors', 'Crossed the limit')}.`],
          [source('maintenance').name, source('maintenance').finding, `The same bearing was replaced ${fact('maintenance', 'Same bearing replaced')}. Last service: ${fact('maintenance', 'Last service')}.`],
          [source('email').name, source('email').finding, `From the ${fact('email', 'From')}. Received ${fact('email', 'Received')}.`],
          [source('schedule').name, source('schedule').finding, `${fact('schedule', 'Order 5521')}.`],
        ] },
        { kind: 'text', text: 'Two past failures are a small sample. We read them as a window, not a date.' },
      ] },
      { title: 'Connected information sources', blocks: [
        { kind: 'table', head: ['System', 'Type', 'Updated', 'Used as'], widths: [30, 28, 24, 18], rows: sources.map(({ name, type, synced, signal }) => [name, type, synced, signal ? 'Evidence' : 'Context']) },
      ] },
      { title: 'Constraints', blocks: [
        { kind: 'facts', rows: [
          ['Parts', 'One BK-44 kit in Central Stores. No complete pump.'],
          ['Supplier', `${fact('procurement', 'Supplier')} needs 9 days, so 19 March at the earliest.`],
          ['Line time', 'The next gap on Line 2 is tonight, 22:00 to 04:00.'],
          ['Authority', 'Only the plant maintenance manager can stop Line 2.'],
        ] },
      ] },
    ],
    [
      { title: 'Alternatives considered', wide: true, blocks: [
        { kind: 'table', head: ['Response', 'When', 'Effect', 'Downtime', 'Cost', 'Risk'], widths: [17, 15, 20, 19, 20, 9], pick: plans.findIndex((entry) => entry.recommended), rows: plans.map((entry) => [entry.name, entry.when, entry.impact, entry.downtime, entry.cost, entry.risk]) },
        { kind: 'table', head: ['Response', 'What it gives', 'What it asks for'], widths: [17, 41, 42], rows: plans.map((entry) => [entry.name, entry.gain, entry.tradeoff]) },
      ] },
      { title: 'Recommended decision', blocks: [
        { kind: 'lead', text: repair.line },
        { kind: 'text', text: `${recommendation} It takes ${lower(repair.downtime)}, and costs ${repair.cost}.` },
      ] },
      { title: 'Risk considerations', blocks: [
        { kind: 'table', head: ['Risk', 'Effect', 'Response'], widths: [29, 28, 43], rows: [
          ['The repair runs past 04:00', 'Line 2 starts late', 'Two technicians are assigned. The order has eight days left.'],
          ['Vibration stays high', 'The bearing wasn’t the fault', 'Check after 24 and 72 hours. Above 7.0 mm/s, this decision is reopened.'],
          ['Another pump needs the kit', 'No spare kit until a new one arrives', 'Another BK-44 is ordered once the repair is approved.'],
        ] },
      ] },
    ],
    [
      { title: 'Approval and ownership', blocks: [
        { kind: 'facts', rows: [
          ['Decides', northstar.approver],
          ['Carries it out', 'Two technicians, with work order 731'],
          ['Is told', 'Shift lead, planning and sales'],
        ] },
        { kind: 'signature', role: northstar.approver },
        { kind: 'table', small: 'Once approved', head: ['Carried out by', 'Action', 'Recorded as'], widths: [27, 42, 31], rows: tasks.repair.map(({ agent, task, result }) => [agents.find(({ id }) => id === agent)!.name, task, result]) },
      ] },
      { title: 'Expected operational outcome', blocks: [
        { kind: 'lead', text: `${repair.impact}, with one planned stop.` },
        { kind: 'table', head: ['Measure', 'Now', 'Expected', 'Checked'], widths: [22, 22, 30, 26], rows: [
          ['Vibration', '7.8 mm/s', 'Below 7.0 mm/s', 'After 24 and 72 hours'],
          ['Order 5521', '14 of 24 finished', 'All 24, on time', northstar.order.due],
          ['Downtime', 'None yet', repair.downtime, 'Wednesday, 04:00'],
          ['Cost', 'None yet', `${repair.cost}, against about $96,000 if it fails`, 'When the work order closes'],
        ] },
      ] },
    ],
  ],
}

/* ---------- Phase-one blueprint ---------- */

/** The outline shows ten weeks of work and two weeks of what follows. */
const week = (from: number, to: number) => ({ from: (from - 1) / 12, to: to / 12 })
const needs: [string, string, string, string][] = [
  ['sensors', 'Vibration and temperature, by pump', '12 months', 'Reliability engineer'],
  ['maintenance', 'Services, repairs and past failures', '3 years', 'Maintenance planner'],
  ['erp', 'Bearing kits and complete pumps', 'Current', 'Stores lead'],
  ['procurement', 'Suppliers, prices and lead times', '12 months', 'Purchasing'],
  ['email', 'Messages that name a pump', 'New only', 'Shift leads'],
  ['schedule', 'Orders, due dates and gaps by line', 'Current', 'Production planning'],
]
const writes: Record<SourceId, string> = {
  sensors: 'Nothing', maintenance: 'Open a work order', erp: 'Reserve a part', procurement: 'Place an order', email: 'Send a notice', schedule: 'Hold a time slot',
}

const blueprint: Deliverable = {
  id: 'blueprint',
  name: 'Phase-one blueprint',
  purpose: 'What we build first, and how you’ll know it works.',
  title: 'Early warning for the pumps that keep North Plant running',
  number: 'NI-PB-001',
  version: '1.2',
  meta: [['Prepared for', northstar.name], ['Outcome owner', northstar.approver], ['Date', 'Friday 7 November'], ['Status', 'For review']],
  summary: 'First version: six systems connected, one decision supported, and no action without approval.',
  pages: [
    [
      { title: 'Problem statement', blocks: [
        { kind: 'text', text: 'When a cooling pump fails at North Plant, its line stops for about 64 hours. Two similar pumps have failed that way, 9 and 16 days after their vibration crossed the limit.' },
        { kind: 'text', text: 'The warning was there both times. It sat in one system, while the repair history, the stock and the schedule sat in others.' },
        { kind: 'lead', text: 'Target: when a pump crosses its limit, the manager has the evidence, the options and their cost in one place, within one working day.' },
      ] },
      { title: 'Scope', blocks: [
        { kind: 'columns', lists: [
          { title: 'In', items: ['Cooling pumps on all three lines', 'Six systems, connected one at a time', 'One decision: repair, replace or monitor', 'Work orders, parts and time slots, after approval'] },
          { title: 'Out', items: ['Machines other than pumps', 'Equipment controls and safety systems', 'Replacing the ERP or maintenance system', 'Other plants'] },
        ] },
      ] },
    ],
    [
      { title: 'Current-state assessment', blocks: [
        { kind: 'table', head: ['Step', 'How it happens today', 'What gets lost'], widths: [16, 48, 36], rows: [
          ['Notice', 'Someone on the line hears a change and emails the shared mailbox', 'The days since the limit was crossed'],
          ['Check', 'Repair history is looked up by hand, one pump at a time', 'The pattern across similar pumps'],
          ['Compare', 'Stock, lead times and the schedule are checked by phone', 'The cost of waiting'],
          ['Decide', 'The manager weighs it up from memory and a spreadsheet', 'Why it was decided'],
          ['Act', 'Work orders, parts and people are arranged separately', 'Whether it worked'],
        ] },
      ] },
      { title: 'Proposed architecture', wide: true, blocks: [
        { kind: 'architecture', caption: 'Every connection starts read-only. Write access comes later, one system at a time, and only for steps that follow an approval.' },
      ] },
    ],
    [
      { title: 'Data dependencies', blocks: [
        { kind: 'table', head: ['Source', 'What’s needed', 'History', 'Owner'], widths: [27, 35, 16, 22], rows: needs.map(([id, ...rest]) => [source(id as SourceId).name, ...rest]) },
      ] },
      { title: 'Integration requirements', blocks: [
        { kind: 'table', head: ['System', 'Updated', 'Writes, once approved'], widths: [36, 30, 34], rows: sources.map(({ id, name, synced }) => [name, synced, writes[id]]) },
        { kind: 'text', text: 'Each connection has its own access rules, and its own plan for stopping or undoing it.' },
      ] },
    ],
    [
      { title: 'Implementation outline', wide: true, blocks: [
        { kind: 'bars', label: 'Ten weeks of work, then operation', ticks: [1, 3, 5, 7, 9, 11].map((at) => ({ at: (at - 1) / 12, name: `Week ${at}` })), rows: [
          { name: 'Engineer', ...week(1, 6), text: 'Connect, then replay both failures', look: 'ink' },
          { name: 'Deploy', ...week(7, 10), text: 'Into Northstar’s environment', look: 'ink' },
          { name: 'Operate', ...week(11, 12), text: 'Ongoing', look: 'fox' },
        ], caption: `Illustrative durations, inside our indicative ranges: ${phase('engineer').length} for Engineer, ${phase('deploy').length} for Deploy.` },
      ] },
      { title: 'Deliverables', wide: true, blocks: [
        { kind: 'columns', lists: ['engineer', 'deploy', 'operate'].map((id) => ({ title: phase(id).name, items: phase(id).youGet })) },
      ] },
      { title: 'Acceptance criteria', blocks: [
        { kind: 'table', head: ['It’s accepted when', 'How we test it'], widths: [54, 46], rows: [
          ['Both past failures are flagged before the day they happened', 'Replay of the two recorded failures'],
          ['Every finding opens the records behind it', '20 sample cases, checked by the maintenance planner'],
          ['Each option shows cost, downtime, stock and the effect on open orders', 'The same 20 cases'],
          ['Nothing is booked, ordered or sent without a named approval', 'Unapproved requests are refused and recorded'],
          ['One connection can be switched off without stopping the others', 'Each one switched off in turn'],
        ] },
      ] },
    ],
    [
      { title: 'Risks and dependencies', blocks: [
        { kind: 'table', head: ['Risk', 'Response'], widths: [42, 58], rows: [
          ['Two past failures are too few to learn from', 'Start with limits and ranges. Show the evidence, never a single date.'],
          ['The shared mailbox holds private messages', 'Read only messages that name a pump, under rules agreed with security.'],
          ['Stock records can be an hour old', 'Check the shelf again before a work order opens.'],
        ] },
        { kind: 'table', head: ['Before', 'What we depend on'], widths: [42, 58], rows: ['engineer', 'deploy', 'operate'].map((id) => [phase(id).name, phase(id).weNeed]) },
        { kind: 'text', text: 'If one of these slips, the outline moves with it.' },
      ] },
      { title: 'Next decision', blocks: [
        { kind: 'lead', text: phase('engineer').gate },
        { kind: 'text', text: 'That’s the question at the end of Engineer. The acceptance criteria in section 9 are how we answer it, and Northstar decides whether to go on.' },
        { kind: 'signature', role: northstar.approver },
      ] },
    ],
  ],
}

export const deliverables = [decision, blueprint]
