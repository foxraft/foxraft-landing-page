import type { Industry } from '@/types'
import { answer, hospital, responses, scattered } from './hospital'
import { finding, northstar, plans, sources, type SourceId } from './northstar'

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)
const recommends = 'Bearing recommends this one.'
const fromPump = (id: SourceId) => {
  const source = sources.find((entry) => entry.id === id)!
  return { source: source.name, says: source.finding }
}

/**
 * One worked example for each industry, on the product that would do the main part of it. The other two carry the same case on, in `others`.
 * Span finds and connects, Bearing sets out options and a person decides, Den carries out what was approved.
 * `then` is a few short sentences: the page sets each on its own line.
 * The organizations, records and numbers are all invented. Manufacturing and healthcare take theirs from northstar.ts and hospital.ts.
 */
export const industries: Industry[] = [
  {
    id: 'financial-services', name: 'Financial Services',
    headline: 'See the whole exposure, not one desk’s share of it',
    summary: 'Banks, insurers and asset managers hold the same client under many names, in systems that were never introduced. The risk is in what they add up to.',
    example: {
      product: 'span', place: 'A commercial bank', name: 'Four borrowers that are really one group',
      signals: [
        { source: 'Lending', says: '74 million across three companies' },
        { source: 'Trading', says: '44 million open with a fourth' },
        { source: 'Company register', says: 'All four have had one parent since May' },
        { source: 'Credit policy', says: 'The limit for one group is 100 million' },
      ],
      finding: 'One group, 118 million, and 18 million over the limit. No single system could show it.',
      who: 'The head of credit risk',
      options: [
        { id: 'reduce', name: 'Reduce it', then: 'Shows every position behind the 118 million. Lists the ones that could close first. Tracks the total back under the limit.' },
        { id: 'accept', name: 'Accept it for now', then: 'Keeps the reason with the group’s record. Adds the name and the review date. Raises it again if the total grows.' },
      ],
    },
    others: { bearing: 'Compares ways back under the limit, with the cost of each.', den: 'Carries out the reduction that’s approved, and records every step.' },
    care: 'Decisions on credit, cover and advice stay with your qualified people.',
  },
  {
    id: 'public-sector', name: 'Government & Public Institutions',
    headline: 'One approved plan when several agencies have to move',
    summary: 'Public bodies hold what they need in separate departments. In an emergency, the time goes on finding out who is doing what.',
    example: {
      product: 'den', place: 'A regional emergency office', name: 'A river rising toward the only bridge',
      signals: [
        { source: 'River gauge', says: '2.6 m, rising 12 cm an hour' },
        { source: 'Roads', says: 'The bridge closes at 3.2 m' },
        { source: 'Care register', says: '46 residents need help to leave' },
        { source: 'Shelters', says: 'Two are open, with 180 places' },
      ],
      finding: 'The bridge closes in about five hours, and 46 people need transport before it does.',
      who: 'The duty officer',
      options: [
        { id: 'now', name: 'Move them now', then: 'Gives each of the 46 residents a place in a vehicle. Sends both shelters the list of who’s coming. Records every step under the officer’s approval.' },
        { id: 'wait', name: 'Prepare and wait', then: 'Puts vehicles and drivers on standby. Watches the river gauge. Asks the officer again at 2.9 m, before anyone moves.' },
      ],
    },
    others: { span: 'Joins the gauge, the roads, the care register and the shelters.', bearing: 'Compares moving now with waiting, and the time each one leaves.' },
    care: 'Decisions that affect someone’s rights or safety stay with an accountable officer.',
  },
  {
    id: 'manufacturing', name: 'Manufacturing',
    headline: 'Protect the order, not only the machine',
    summary: 'A plant’s warnings are split between sensors, service history, stock and the production plan. One failing part can stop a line that an order depends on.',
    example: {
      product: 'bearing', place: northstar.name, name: 'A cooling pump that could stop a line',
      signals: (['sensors', 'maintenance', 'erp', 'schedule'] as const).map(fromPump),
      finding: `${finding.title}, the day ${northstar.order.id} is due.`,
      who: `The ${lower(northstar.approver)}`,
      options: plans.map((plan) => ({ id: plan.id, name: plan.name, then: `${plan.line} Cost: ${plan.cost}. ${plan.impact}.${plan.recommended ? ` ${recommends}` : ''}` })),
    },
    others: { span: 'Joins the six systems that each hold one piece of the warning.', den: 'Opens the work order, reserves the kit and books two technicians.' },
    care: 'Machine control and safety systems stay out of scope. We work with the information around them.',
  },
  {
    id: 'logistics', name: 'Logistics',
    headline: 'Reroute the cargo while there’s still time',
    summary: 'Ports, carriers, depots and customers each see their own part of a journey. When one part breaks, all of them need the same new plan.',
    example: {
      product: 'den', place: 'A freight forwarder', name: 'A port closes for two days',
      signals: [
        { source: 'Port notice', says: 'Closed until Thursday, high winds' },
        { source: 'Bookings', says: '31 containers due through it' },
        { source: 'Contracts', says: 'Six have penalties for lateness' },
        { source: 'Rail operator', says: 'Eight places free tonight' },
      ],
      finding: 'Six containers can’t wait, and all six fit on tonight’s train. The other 25 can stay booked.',
      who: 'The duty planner',
      options: [
        { id: 'rail', name: 'Send six by rail', then: 'Books six places on tonight’s train. Moves the depot slots to match. Sends each customer a new arrival time, and records it.' },
        { id: 'hold', name: 'Hold everything', then: 'Leaves all 31 bookings as they are. Tells the customers who will be late. Asks the planner again before the train is full.' },
      ],
    },
    others: { span: 'Joins each container to its contract, customer and carrier.', bearing: 'Compares rail, road and waiting, with the penalties each one risks.' },
    care: 'Carrier and port systems differ. We’d agree which ones are covered before anything is connected.',
  },
  {
    id: 'healthcare', name: 'Healthcare',
    headline: 'Match beds, staff and patients hour by hour',
    summary: 'A hospital’s capacity changes all day, across wards, theaters and transport. Each team knows its own part of it.',
    example: {
      product: 'bearing', place: hospital.name, name: hospital.title,
      signals: scattered.map(({ name, row, value }) => ({ source: name, says: value ? `${row}: ${lower(value)}` : row })),
      finding: answer,
      who: `The ${lower(hospital.decider)}`,
      options: responses.map(({ id, name, beds, ready, needs, tradeoff, recommended }) => ({ id, name, then: `${beds} beds, ready at ${ready}. Needs ${lower(needs)}. Trade-off: ${lower(tradeoff)}.${recommended ? ` ${recommends}` : ''}` })),
    },
    others: { span: 'Joins patient records, bed counts, ward email and transport.', den: 'Books the rides, tells the wards and shows each bed as it becomes free.' },
    care: 'Diagnosis, treatment and discharge are always decided by clinicians. This is about the operation around them.',
  },
  {
    id: 'professional-services', name: 'Professional Services',
    headline: 'Find the conflict before the work begins',
    summary: 'Law, audit and advisory firms have to know who they already act for. The links that matter are spread across client lists, open matters and company registers.',
    example: {
      product: 'span', place: 'A law firm', name: 'A new request against a current client',
      signals: [
        { source: 'New request', says: 'Advise a buyer on taking over a supplier' },
        { source: 'Client list', says: 'The supplier has never been a client' },
        { source: 'Company register', says: 'It has had a new parent since April' },
        { source: 'Open matters', says: 'That parent is a client, in two matters' },
      ],
      finding: 'The seller is already a client. A search for the supplier’s name would have missed it.',
      who: 'The risk partner',
      options: [
        { id: 'decline', name: 'Decline the work', then: 'Keeps the finding and its sources with the request. Links the supplier to its parent from now on. Gives the next partner who asks the same answer.' },
        { id: 'consent', name: 'Ask both for consent', then: 'Lists the two matters and the people on them. Shows the records behind the link. Keeps each reply with the request.' },
      ],
    },
    others: { bearing: 'Compares declining, asking for consent and separating the teams.', den: 'Sets up the separation that’s approved, and records who opens which file.' },
    care: 'Judging a conflict, like all professional advice, stays with your professionals. We’d agree where client data lives before the first file moves.',
  },
  {
    id: 'retail-ecommerce', name: 'Retail & E‑commerce',
    headline: 'Put stock where the demand is about to be',
    summary: 'Stores, warehouses, suppliers and online channels each count their own stock. The gaps appear between them.',
    example: {
      product: 'bearing', place: 'A chain of 60 stores', name: 'A bestseller in the wrong half of the country',
      signals: [
        { source: 'Southern stores', says: 'One day of stock left' },
        { source: 'Northern stores', says: 'Three weeks of stock' },
        { source: 'Supplier', says: 'Next delivery in six days' },
        { source: 'Fleet', says: 'A half-empty truck goes south tonight' },
      ],
      finding: 'The south will be empty for five days, while a truck with room leaves the north tonight.',
      who: 'The stock manager',
      options: [
        { id: 'move', name: 'Move it tonight', then: `On southern shelves tomorrow. Needs space on a truck that’s already going. Trade-off: the north drops to about two weeks of stock. ${recommends}` },
        { id: 'online', name: 'Sell it online only', then: 'Orders ship from the north. Needs a notice in every southern store. Trade-off: each sale carries a delivery cost.' },
        { id: 'wait', name: 'Wait for the supplier', then: 'Back on southern shelves in six days. Needs nothing from anyone. Trade-off: five days with nothing to sell there.' },
      ],
    },
    others: { span: 'Joins the counts from 60 stores, the supplier and the fleet.', den: 'Books the space, sends the picking lists and corrects both counts.' },
    care: 'Prices, promises to customers and spending above a limit you set always go to a person.',
  },
  {
    id: 'education', name: 'Education',
    headline: 'Plan the year on facts that agree',
    summary: 'Universities plan courses, rooms and staff in separate systems, months apart. The conflicts appear when students arrive.',
    example: {
      product: 'span', place: 'A university', name: 'A laboratory that won’t be ready in September',
      signals: [
        { source: 'Admissions', says: '288 students need lab time' },
        { source: 'Timetable', says: 'Three labs, 96 students each' },
        { source: 'Building works', says: 'Lab 2 is closed until November' },
        { source: 'Course rules', says: 'Lab work must start in week three' },
      ],
      finding: '96 students have a timetable that can’t happen, and it’s only June.',
      who: 'The dean',
      options: [
        { id: 'evening', name: 'Add evening sessions', then: 'Shows the staff, rooms and courses the change touches. Finds the clashes before it’s agreed. Cites the record behind each one.' },
        { id: 'later', name: 'Move lab work later', then: 'Finds every course with the week-three rule. Shows who can approve an exception. Links it to the 96 students it covers.' },
      ],
    },
    others: { bearing: 'Compares evening sessions, other rooms and a later start.', den: 'Updates the timetable that’s approved, and tells students and staff.' },
    care: 'Admissions and grading decisions stay with staff. Records about minors would need extra safeguards.',
  },
  {
    id: 'recruitment', name: 'Recruitment',
    headline: 'Fill the site, and be able to show how',
    summary: 'Staffing a site takes dozens of small steps against a deadline: replies, documents, briefings, changes. Someone will ask later whether each one was done.',
    example: {
      product: 'den', place: 'A staffing group', name: 'Forty people on site by Monday',
      signals: [
        { source: 'Client order', says: '40 people, Monday at 06:00' },
        { source: 'Replies', says: '52 people said yes' },
        { source: 'Documents', says: '31 have everything in order' },
        { source: 'Site rules', says: 'Nobody starts without a safety briefing' },
      ],
      finding: '31 people are ready. Nine places are open, and 21 people only need their documents finished.',
      who: 'The staffing manager',
      options: [
        { id: 'finish', name: 'Confirm 31, finish the rest', then: 'Confirms the 31 and books their briefings. Asks the other 21 for what’s missing. Leaves the last nine places for the manager to fill.' },
        { id: 'tell', name: 'Confirm 31, tell the client', then: 'Confirms the 31 and books their briefings. Drafts a note to the client about the other nine. Waits for the manager to read it before it goes.' },
      ],
    },
    others: { span: 'Joins people, skills, documents and past placements.', bearing: 'Compares finishing nine checks, borrowing from another site and asking for time.' },
    care: 'People make every hiring decision. Laws on AI in hiring differ, so we’d settle what’s allowed before starting.',
  },
]

export const industryById = (id: Industry['id']) => industries.find((industry) => industry.id === id)!
