import type { ProductId } from '@/types'

/**
 * Three stories. The Industries page tells each in full. The homepage shows only its drawing, with an `overview`.
 * Every company, record, time and amount is invented, and both pages say so.
 * The facts agree with northstar.ts (the pump), industries.ts (the closed port) and hospital.ts (the beds).
 */
export type StoryId = 'manufacturing' | 'logistics' | 'healthcare'

export interface Story {
  id: StoryId
  name: string
  title: string
  /** The homepage’s version: what this looks like in the industry at large, with no example in it. */
  overview: { title: string; text: string }
  problem: string
  /** What each product does here, after “Span connects”, “Bearing decides” and “Den executes”. */
  roles: Record<ProductId, string>
  outcome: string
  note: string
}

/* ---------- Manufacturing: one repair, seen by the whole plant ---------- */

export const plant: Story = {
  id: 'manufacturing', name: 'Manufacturing',
  title: 'One repair, four teams to line up.',
  overview: { title: 'Keep the line running.', text: 'See trouble in one machine, and plan the repair around the work that depends on it.' },
  problem: 'A cooling pump on Line 2 is vibrating above its limit. If it stops, the line stops, and an order is due in eight days.',
  roles: {
    span: 'The reading, two past failures, the last kit in stock and the order that needs the line, in one picture.',
    bearing: 'The one gap in the schedule, put to the maintenance manager with what each choice would cost.',
    den: 'The work order, the kit, two technicians and the checks afterward, all under one approval.',
  },
  outcome: 'Line 2 stops once, for six hours, overnight. Order 5521 leaves on the day it’s due.',
  note: 'Fictional company. Illustrative data.',
}

export type LaneId = 'pump' | 'work' | 'kit' | 'line' | 'order'
export type MomentId = 'alarm' | 'booked' | 'repair' | 'restart' | 'ship'

export const lanes: { id: LaneId; name: string }[] = [
  { id: 'pump', name: 'Pump P-207' },
  { id: 'work', name: 'Technicians' },
  { id: 'kit', name: 'Bearing kit' },
  { id: 'line', name: 'Line 2' },
  { id: 'order', name: 'Order 5521' },
]

/** Five moments between 10 and 18 March. `is` holds the state of every lane; `news` marks the ones that have just changed. */
export const moments: { id: MomentId; day: string; time: string; when: string; name: string; text: string; is: Record<LaneId, string>; news: LaneId[] }[] = [
  {
    id: 'alarm', day: 'Tue 10', time: '09:00', when: 'Tuesday 10 March, 09:00', name: 'The pump is over its limit',
    text: 'Vibration reads 7.8 mm/s against a limit of 7.0. Similar pumps failed 9 to 16 days after crossing it.',
    is: { pump: '7.8 mm/s, limit 7.0', work: 'None assigned', kit: 'One in stock', line: 'Running', order: '14 of 24 finished' }, news: ['pump', 'work', 'kit', 'line', 'order'],
  },
  {
    id: 'booked', day: 'Tue 10', time: 'Noon', when: 'Tuesday 10 March, noon', name: 'The repair is approved',
    text: 'The maintenance manager approves it. The kit is set aside, two technicians are booked and Line 2 is held for the night.',
    is: { pump: '7.8 mm/s, limit 7.0', work: 'Two booked', kit: 'Reserved', line: 'Running', order: '14 of 24 finished' }, news: ['work', 'kit'],
  },
  {
    id: 'repair', day: 'Tue 10', time: '22:00', when: 'Tuesday 10 March, 22:00', name: 'Line 2 stops, on purpose',
    text: 'The shift ends and the kit is already at the pump. The work fits the six hours when the line has nothing to do.',
    is: { pump: 'Off for repair', work: 'On site, six hours', kit: 'Being fitted', line: 'Stopped until 04:00', order: 'Protected' }, news: ['pump', 'work', 'kit', 'line'],
  },
  {
    id: 'restart', day: 'Wed 11', time: '04:00', when: 'Wednesday 11 March, 04:00', name: 'The line restarts',
    text: 'Vibration is back under the limit. Checks are booked for 24 and 72 hours later, and a new kit is on order.',
    is: { pump: 'Under the limit', work: 'Two checks booked', kit: 'Another on order', line: 'Running again', order: 'On schedule' }, news: ['pump', 'work', 'kit', 'line'],
  },
  {
    id: 'ship', day: 'Wed 18', time: 'Due', when: 'Wednesday 18 March, the due date', name: 'The order leaves on time',
    text: 'All 24 pumps are tested and loading, on the first day the old bearing could have failed.',
    is: { pump: 'Under the limit', work: 'Both checks done', kit: 'Another on order', line: 'Running', order: '24 of 24, shipped' }, news: ['work', 'order'],
  },
]

/* ---------- Logistics: a port closes for two days ---------- */

export const port: Story = {
  id: 'logistics', name: 'Logistics',
  title: 'The port is shut until Thursday. Six containers can’t wait.',
  overview: { title: 'Replan while there’s still time.', text: 'When one route closes, see what it holds up and which way is still open.' },
  problem: 'A freight forwarder has 31 containers due through a port that has just closed for two days. Six carry penalties if they arrive late.',
  roles: {
    span: 'The port notice, 31 bookings, six contracts and tonight’s free rail places, in one picture.',
    bearing: 'Each route with its arrival time and its risk, for the duty planner to choose from.',
    den: 'The train, the depot slots and the message to each customer, once the planner approves.',
  },
  outcome: 'Six containers leave tonight and arrive with seven hours to spare. The other 25 wait, and lose nothing by it.',
  note: 'Fictional company and geography. Illustrative data.',
}

export type RouteId = 'planned' | 'rail' | 'north'

/** Times are hours after Tuesday 18:00. */
export const clock = { span: 60, reopens: 36, deadline: 24, days: [{ at: 0, name: 'Tuesday' }, { at: 6, name: 'Wednesday' }, { at: 30, name: 'Thursday' }, { at: 54, name: 'Friday' }] } as const

export interface Route {
  id: RouteId
  name: string
  arrives: string
  margin: string
  risk: 'Low' | 'Medium' | 'High'
  why: string
  needs: string
  response: string
  /** When the six travel, and when the other 25 do. */
  six: readonly [from: number, to: number]
  rest: readonly [from: number, to: number]
}

export const routes: Route[] = [
  { id: 'planned', name: 'Planned route, by sea', arrives: 'Friday 02:00', margin: '32 hours late', risk: 'High', why: 'All six miss their date.', needs: 'The port to reopen on Thursday', response: 'All 31 stay booked, and each customer hears that they’ll be late.', six: [40, 56], rest: [40, 56] },
  { id: 'rail', name: 'Six by rail tonight', arrives: 'Wednesday 11:00', margin: '7 hours early', risk: 'Low', why: 'Only the 25 without a penalty wait.', needs: 'Six of tonight’s eight free places', response: 'Six places are booked, the depot slots move, and each customer gets a new arrival time.', six: [3.67, 17], rest: [40, 56] },
  { id: 'north', name: 'All 31 by the north port', arrives: 'Wednesday 17:00', margin: '1 hour early', risk: 'Medium', why: 'One delay on the road and all six are late.', needs: '31 trucks tonight, and the 05:00 sailing', response: '31 trucks and a sailing are booked, and each customer gets a new arrival time.', six: [2, 23], rest: [2, 23] },
]

/* ---------- Healthcare: beds, hour by hour ---------- */

export const beds: Story = {
  id: 'healthcare', name: 'Healthcare',
  title: 'The bed is there. The ride home isn’t.',
  overview: { title: 'Match beds, staff and patients.', text: 'See where there’s room tonight, and what would free up more.' },
  problem: 'It’s Friday evening. 14 patients need a bed, and nine are free. Five more patients are cleared to leave, with no way to get home.',
  roles: {
    span: 'Patient records, the bed sheet, ward email and the transport rota, in one count.',
    bearing: 'Three responses, hour by hour, for the charge nurse to choose from.',
    den: 'The rides booked, the wards told, and each bed marked as it’s ready.',
  },
  outcome: 'All 14 patients have a bed by 20:30, and nobody is called in from rest.',
  note: 'Fictional hospital. Illustrative data.',
}

/**
 * The wards as they stand at 18:00, one letter a bed: taken, free, cleared to leave (needs a ride), or well enough to move
 * to a partner hospital. Ward 6 is closed. Nine beds are free and five patients are cleared, as in hospital.ts.
 */
export type Bed = 'taken' | 'free' | 'cleared' | 'movable' | 'closed'
const letters: Record<string, Bed> = { o: 'taken', f: 'free', c: 'cleared', m: 'movable', x: 'closed' }
const ward = (name: string, plan: string) => ({ name, beds: [...plan].map((letter) => letters[letter]!) })
export const wards = [ward('Ward 2', 'ofoomoofocof'), ward('Ward 3', 'oocoomfoooco'), ward('Ward 4', 'ocofoooomofc'), ward('Ward 5', 'fomoofoomofo'), ward('Ward 6', 'xxxxxx')]

/** When each extra bed is ready, by response. The last one matches `ready` in hospital.ts. */
export const readyAt = { rides: [19, 19.5, 19.5, 20, 20.5], ward: [22, 22, 22, 22, 22, 22], transfer: [22, 22.5, 22.5, 23, 23.5] } as const
export const evening = { from: 18, to: 24, step: 0.5, start: 20.5 } as const
