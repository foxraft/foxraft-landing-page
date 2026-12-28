import { facilities, finding, northstar, sources, type Source, type SourceId } from '@/data/northstar'

/**
 * What the Span stage knows about Northstar: the shared facts from src/data/northstar.ts, joined into one graph.
 * Values are read from the sources, never retyped, so the picture can't disagree with the other two products.
 */
export type ItemId = 'p207' | 'line2' | 'line1' | 'bk44' | 'rig' | 'order'
export type PlaceId = 'plant' | 'stores' | 'test'
export type ThingId = ItemId | PlaceId
export type NodeId = SourceId | ThingId

export interface Fact { label: string; value: string; source: SourceId }
export interface Item { id: ItemId; name: string; what: string; state: string; signal: boolean; place?: PlaceId; feeds: ItemId[]; sources: SourceId[]; facts: Fact[] }
export interface Place { id: PlaceId; name: string; what: string; items: ItemId[]; sources: SourceId[] }

export const sourceById = (id: SourceId): Source => sources.find((source) => source.id === id)!

const cite = (source: SourceId, name: string, label = name): Fact => ({ label, source, value: sourceById(source).facts.find(([key]) => key === name)![1] })

/** What the shared data doesn't say about each item: a line of text, the facts to show, and where each one came from. */
const about: Record<ItemId, Pick<Item, 'what' | 'state' | 'facts'>> = {
  p207: {
    what: `${northstar.pumpJob}.`, state: 'Carries a failure signal',
    facts: [cite('sensors', 'Vibration'), cite('maintenance', 'Last service'), { label: 'Shift lead, this morning', value: sourceById('email').finding, source: 'email' }],
  },
  line2: { what: 'Machines the pumps for Order 5521.', state: 'At risk through P-207', facts: [cite('schedule', 'Next gap on Line 2', 'Next gap'), cite('schedule', 'Order 5521', 'Working on Order 5521'), cite('sensors', 'Vibration', 'Vibration on P-207')] },
  line1: { what: 'Runs other orders. It doesn’t rely on P-207.', state: 'No failure signal', facts: [{ label: 'Working on', value: 'Other orders', source: 'schedule' }] },
  bk44: { what: 'The part a repair would need.', state: 'No failure signal', facts: [cite('erp', 'Bearing kit BK-44', 'In stock'), cite('erp', 'Kit value'), cite('procurement', 'Supplier')] },
  rig: { what: 'Checks finished pumps before they ship.', state: 'No failure signal', facts: [{ label: 'Checking', value: northstar.order.id, source: 'schedule' }] },
  order: { what: `${northstar.order.what}.`, state: 'At risk if Line 2 stops', facts: [cite('schedule', 'Order 5521', 'Progress'), cite('schedule', 'Due'), { label: 'Made on', value: northstar.line, source: 'schedule' }] },
}

const equipment = facilities.flatMap((place) => place.equipment.map((entry) => ({ ...entry, place: place.id as PlaceId })))
const names: Record<string, ItemId> = { ...Object.fromEntries(equipment.map(({ id, name }) => [name, id as ItemId])), [northstar.order.id]: 'order' }

export const items: Item[] = [
  ...equipment.map(({ id, name, state, feeds, sources: from, place }) => ({
    id: id as ItemId, name, place, signal: state === 'risk', sources: from, ...about[id as ItemId], feeds: feeds.flatMap((feed) => names[feed] ?? []),
  })),
  { id: 'order', name: northstar.order.id, signal: false, feeds: [], sources: ['schedule'], ...about.order },
]
/** A name short enough for a label in the drawing. */
export const label = (item: Item) => (item.id === 'bk44' ? 'Kit BK-44' : item.name)
export const itemById = (id: ItemId) => items.find((item) => item.id === id)!

export const places: Place[] = facilities.map(({ id, name, what, equipment: inside }) => ({
  id: id as PlaceId, name, what, items: inside.map((entry) => entry.id as ItemId), sources: [...new Set(inside.flatMap((entry) => entry.sources))],
}))

export const isSource = (id: NodeId): id is SourceId => sources.some((source) => source.id === id)
export const placeOf = (id: NodeId) => places.find((place) => place.id === id)
export const nameOf = (id: NodeId) => (isSource(id) ? sourceById(id).name : (placeOf(id) ?? itemById(id as ItemId)).name)

/** Items that `id` feeds, however many steps away, and the items that feed it. */
export const dependents = (id: ItemId) => itemById(id).feeds
export const suppliers = (id: ItemId) => items.filter((item) => item.feeds.includes(id)).map((item) => item.id)
export const describedBy = (id: SourceId) => items.filter((item) => item.sources.includes(id)).map((item) => item.id)

/** Everything that belongs to a selection, for lighting the drawing. */
export interface Trace { at: NodeId; sources: SourceId[]; items: ItemId[]; /** The items whose cables light. */ ends: ItemId[]; /** Whether the physical routes between items light too. */ routes: boolean }

export function trace(at: NodeId, found: boolean): Trace {
  if (isSource(at)) return { at, sources: [at], items: describedBy(at), ends: describedBy(at), routes: false }
  const place = placeOf(at)
  if (place) return { at, sources: place.sources, items: place.items, ends: place.items, routes: true }
  const id = at as ItemId
  // With the risk found, the pump's picture includes the schedule: the date is half of the finding.
  const whole = found && id === 'p207'
  return { at, sources: whole ? finding.evidence : itemById(id).sources, items: [...suppliers(id), id, ...dependents(id)], ends: whole ? [id, 'order'] : [id], routes: true }
}

/* ---------- Find the risk ---------- */

/** The feed line for each source, once it has been read. */
export const retrieved: Record<SourceId, string> = {
  sensors: 'Sensor readings retrieved',
  maintenance: 'Maintenance history retrieved',
  erp: 'ERP inventory checked',
  procurement: 'Procurement records checked',
  email: 'Shift lead’s email matched to the pump',
  schedule: 'Production schedule checked',
}
export const FOUND = 'Failure risk found, from 18 March'

/** The evidence in order of time. `from` and `to` are days in March, on the axis below. */
export const axis = { from: 9, to: 25, now: 10, opens: 18 }
export const evidence: Record<'sensors' | 'email' | 'schedule' | 'maintenance', { key: string; day: string }> = {
  sensors: { key: 'Above 7.0 since 9 March', day: '9 March' },
  email: { key: '“Louder since Monday”', day: '10 March' },
  schedule: { key: 'Due 18 March', day: '18 March' },
  maintenance: { key: 'In 9 to 16 days', day: '18 to 25 March' },
}
export type EvidenceId = keyof typeof evidence
