/** Building blocks for the "definition of done" exercise on How we work. Invented examples, one for each kind of finished work. */
export interface DoneExample {
  id: string
  label: string
  /** The start of the sentence. The chosen clauses carry on from “it”. */
  opening: string
  /** The time limit: its unit, the longest it can be, and where the slider starts. */
  time: { unit: 'hour' | 'working day'; max: number; start: number }
  checks: { id: string; label: string; clause: string }[]
}

export const doneExamples: DoneExample[] = [
  { id: 'pump', label: 'Pump repair', opening: 'A pump is repaired when it', time: { unit: 'hour', max: 12, start: 6 }, checks: [
    { id: 'limit', label: 'Its vibration is back under the limit', clause: 'runs under its vibration limit' },
    { id: 'line', label: 'It’s working on its line again', clause: 'is back at work on its line' },
    { id: 'parts', label: 'The parts are booked out of stock', clause: 'has its parts booked out of stock' },
    { id: 'steps', label: 'Every step is on record', clause: 'carries a record of every step' },
  ] },
  { id: 'bed', label: 'Hospital bed', opening: 'A bed is free when it', time: { unit: 'hour', max: 12, start: 3 }, checks: [
    { id: 'cleaned', label: 'It’s been cleaned and checked', clause: 'has been cleaned and checked' },
    { id: 'shown', label: 'Every ward’s list shows it as free', clause: 'shows as free on every ward’s list' },
    { id: 'released', label: 'A named person released it', clause: 'was released by a named person' },
    { id: 'ready', label: 'Its equipment is on and working', clause: 'has its equipment on and working' },
  ] },
  { id: 'shipment', label: 'Shipment', opening: 'A shipment is rerouted when it', time: { unit: 'working day', max: 10, start: 1 }, checks: [
    { id: 'place', label: 'Its new place is confirmed', clause: 'has a confirmed place on the new route' },
    { id: 'told', label: 'The customer has the new arrival time', clause: 'has a new arrival time the customer knows' },
    { id: 'contract', label: 'The contract still holds', clause: 'still meets its contract' },
    { id: 'cost', label: 'The cost is within the limit', clause: 'stays within its cost limit' },
  ] },
]
