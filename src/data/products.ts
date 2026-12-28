import type { Product, ProductId } from '@/types'

/**
 * The three products: Span connects, Bearing decides, Den executes. Running models privately and the rules about who may
 * use which data belong to the platform underneath and to the deployment, not to one product.
 * All three are in development: their screens are simulations and every record in them is invented.
 * When one is real, change its label on the pages and in status.ts.
 */
export const products: Product[] = [
  {
    id: 'span', name: 'Span', short: 'Connects your systems into one picture',
    line: 'Every system you run, joined into one picture.',
    summary: 'Span connects the systems and documents you already have. It matches the records that describe the same customer, order or machine, and shows what depends on what.',
    parts: ['data', 'knowledge'],
    users: 'analysts, managers and anyone who needs a straight answer', connects: 'the systems and documents you already have',
    screen: { title: 'Six systems, and the risk they add up to' },
    does: [
      { title: 'Connects', text: 'Reads from the systems and documents you already run, without asking you to replace them.' },
      { title: 'Matches', text: 'Recognizes the same customer, order or machine under the different names each system uses.' },
      { title: 'Links', text: 'Follows what each record depends on, so a question can cross departments.' },
      { title: 'Cites', text: 'Shows which system or document every value came from.' },
    ],
    cases: [
      { name: 'Exposure and dependency', text: 'What a customer, supplier or part is connected to, and what else moves if it fails.', examples: { 'financial-services': 'Every loan, trade and guarantee behind one corporate group.', manufacturing: 'Which orders depend on a supplier that has just gone quiet.', logistics: 'Every shipment and contract that relies on one port.' } },
      { name: 'Trace and recall', text: 'Follow one item backward to its source, or forward to everyone it reached.', examples: { manufacturing: 'A batch of steel, from the delivery to the finished parts.', 'retail-ecommerce': 'A faulty charger, and every store and customer that has one.', healthcare: 'A recalled infusion pump, and the wards it’s in today.' } },
      { name: 'One agreed picture', text: 'Departments that plan from the same facts, with the source behind each one.', examples: { 'public-sector': 'A building’s permits, inspections and owners in one record.', education: 'Courses, rooms and staff checked against each other before the year starts.', 'professional-services': 'Clients, companies and matters linked, so a conflict shows up early.' } },
    ],
  },
  {
    id: 'bearing', name: 'Bearing', short: 'Sets out the options before you decide',
    line: 'The options, side\u00a0by\u00a0side, before you decide.',
    summary: 'Bearing turns a situation into realistic options, with the cost, time and risk of each. It recommends one and says why. The person responsible makes the decision.',
    parts: ['models', 'knowledge'],
    users: 'planners, shift leads and the managers who sign off', connects: 'the facts in your systems and the rules you decide by',
    screen: { title: 'Three responses, and what each would cost' },
    does: [
      { title: 'Frames', text: 'States what’s at stake, by when, and which facts that rests on.' },
      { title: 'Compares', text: 'Sets the options side by side, with the time, cost and risk of each.' },
      { title: 'Recommends', text: 'Suggests one, and gives its reasons in plain words.' },
      { title: 'Waits', text: 'Leaves the decision to a named person, and keeps the reason they gave.' },
    ],
    cases: [
      { name: 'Disruption response', text: 'Something breaks the plan. The person on duty sees the realistic responses, and what each one puts at risk.', examples: { manufacturing: 'A failing pump, and three ways to protect an order.', logistics: 'A border closure, and what each way around it costs.', education: 'A burst pipe in exam week, and where each exam could move.' } },
      { name: 'Capacity and flow', text: 'Beds, trucks, staff and stock weighed against where they’re needed, hour by hour.', examples: { healthcare: 'Five beds short on a Friday, and three ways to find them.', 'retail-ecommerce': 'A bestseller about to run out in half the stores.', recruitment: 'Two sites to staff from one pool of people.' } },
      { name: 'Investigations', text: 'An alert turned into a case, with the evidence set out before a person judges it.', examples: { 'financial-services': 'A suspicious payment, next to everything known about it.', 'public-sector': 'A grant claim that doesn’t match the company’s records.', 'professional-services': 'An audit finding, and what else could explain it.' } },
    ],
  },
  {
    id: 'den', name: 'Den', short: 'Carries out the plan you approve',
    line: 'Approved work, carried out and on the record.',
    summary: 'Den turns an approved plan into finished work. Agents take the steps in the tools your teams already use, each within the permissions you set, and every step is recorded.',
    parts: ['agents', 'execution', 'governance'],
    users: 'operations teams, and the people who answer for what was done', connects: 'the tools your teams already work in, such as work orders and purchasing',
    screen: { title: 'One approval, then five agents at work' },
    does: [
      { title: 'Assigns', text: 'Breaks the approved plan into steps, and gives each one to an agent with a single job.' },
      { title: 'Checks', text: 'Holds every agent to the systems, actions and amounts you’ve allowed.' },
      { title: 'Asks', text: 'Stops for a person when a step goes beyond what was approved.' },
      { title: 'Records', text: 'Writes down who approved it, what was done, when, and in which system.' },
    ],
    cases: [
      { name: 'Coordinated response', text: 'Several teams working from one approved plan, with each step assigned and visible.', examples: { 'public-sector': 'An evacuation, with vehicles, shelters and care teams on one list.', logistics: 'Six containers rerouted, and the depot and customers told.', healthcare: 'Rides booked, wards told, and each bed shown as it becomes free.' } },
      { name: 'Routine work, within limits', text: 'Everyday steps handled by agents that can only do what they’ve been cleared for.', examples: { manufacturing: 'Work orders, parts and technicians arranged for a planned repair.', 'retail-ecommerce': 'Stock moved between stores, and both counts corrected.', recruitment: 'A site staffed by Monday, with every document checked.' } },
      { name: 'Work that has to be proven', text: 'Actions someone will ask about later, with the approval and the reason attached.', examples: { 'financial-services': 'A payment released only after two named people approve it.', 'professional-services': 'Access to a client file, opened for one person until a set date.', education: 'A timetable change, with who agreed to it and when.' } },
    ],
  },
]

export const productById = (id: ProductId) => products.find((product) => product.id === id)!
