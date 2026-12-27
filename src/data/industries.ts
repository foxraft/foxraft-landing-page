import type { Industry } from '@/types'

/** One worked example for each industry, on one product. The organizations, records and numbers are all invented. */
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
        { id: 'reduce', name: 'Reduce it', then: 'Span shows which positions could close first, and tracks the total back under the limit.' },
        { id: 'accept', name: 'Accept it for now', then: 'The reason, the name and the review date stay attached to the group’s record.' },
      ],
    },
    others: { bearing: 'A suspicious payment held, with the case ready for an investigator.', den: 'Client files read by a model that never leaves the bank’s servers.' },
    care: 'Decisions on credit, cover and advice stay with your qualified people.',
  },
  {
    id: 'public-sector', name: 'Government & Public Institutions',
    headline: 'One operating picture when several agencies have to move',
    summary: 'Public bodies hold what they need in separate departments. In an emergency, the time goes on finding out who knows what.',
    example: {
      product: 'bearing', place: 'A regional emergency office', name: 'A river rising toward the only bridge',
      signals: [
        { source: 'River gauge', says: '2.6 m, rising 12 cm an hour' },
        { source: 'Roads', says: 'The bridge closes at 3.2 m' },
        { source: 'Care register', says: '46 residents need help to leave' },
        { source: 'Shelters', says: 'Two are open, with 180 places' },
      ],
      finding: 'The bridge closes in about five hours, and 46 people need transport before it does.',
      who: 'The duty officer',
      options: [
        { id: 'now', name: 'Move them now', then: 'Agents assign vehicles, tell the shelters who’s coming and give every agency the same list.' },
        { id: 'wait', name: 'Prepare and wait', then: 'Vehicles stand by. Bearing raises it again as soon as the river reaches 2.9 m.' },
      ],
    },
    others: { span: 'One record of a building, its permits, inspections and owners.', den: 'A record of who opened a restricted file, and why.' },
    care: 'Decisions that affect someone’s rights or safety stay with an accountable officer.',
  },
  {
    id: 'manufacturing', name: 'Manufacturing',
    headline: 'Trace any part, in both directions',
    summary: 'A plant’s history is split between suppliers, stock, production and shipping. When something goes wrong, the question crosses all four.',
    example: {
      product: 'span', place: 'A maker of vehicle parts', name: 'A supplier recalls one batch of steel',
      signals: [
        { source: 'Supplier notice', says: 'Batch 4471 may crack under load' },
        { source: 'Goods received', says: 'Three coils arrived on 2 June' },
        { source: 'Production', says: 'They became 612 brackets' },
        { source: 'Shipping', says: '380 went to two customers' },
      ],
      finding: '612 brackets are affected. 380 are with two customers, and 232 are still on site.',
      who: 'The quality manager',
      options: [
        { id: 'recall', name: 'Recall all 612', then: 'Span lists every order, pallet and contact, each with the record it came from.' },
        { id: 'test', name: 'Hold and test first', then: 'The 232 on site are marked as held, and the test results join the same record.' },
      ],
    },
    others: { bearing: 'A line stoppage, with three ways to protect the week’s orders.', den: 'Engineering drawings searched without sending them outside.' },
    care: 'Machine control and safety systems stay out of scope. We work with the information around them.',
  },
  {
    id: 'logistics', name: 'Logistics',
    headline: 'Replan the network while there’s still time',
    summary: 'Ports, carriers, depots and customers each see their own part of a journey. A disruption needs one plan that covers all of them.',
    example: {
      product: 'bearing', place: 'A freight forwarder', name: 'A port closes for two days',
      signals: [
        { source: 'Port notice', says: 'Closed until Thursday, high winds' },
        { source: 'Bookings', says: '31 containers due through it' },
        { source: 'Contracts', says: 'Six have penalties for lateness' },
        { source: 'Rail operator', says: 'Eight places free tonight' },
      ],
      finding: 'Six containers can’t wait, and all six fit on tonight’s train. The other 25 can.',
      who: 'The duty planner',
      options: [
        { id: 'rail', name: 'Send six by rail', then: 'Agents book the places, move the depot slots and give each customer a new arrival time.' },
        { id: 'hold', name: 'Hold everything', then: 'All 31 stay booked. Bearing shows the cost of the penalties before anyone confirms.' },
      ],
    },
    others: { span: 'Every shipment joined to its order, contract and carrier.', den: 'Agents that can book a carrier but can’t see your prices.' },
    care: 'Carrier and port systems differ. We’d agree which ones are covered before anything is connected.',
  },
  {
    id: 'healthcare', name: 'Healthcare',
    headline: 'Match beds, staff and patients hour by hour',
    summary: 'A hospital’s capacity changes all day, across wards, theaters and transport. Each team knows its own part of it.',
    example: {
      product: 'bearing', place: 'A city hospital', name: 'More patients than beds on a Friday evening',
      signals: [
        { source: 'Emergency', says: '14 patients need a bed tonight' },
        { source: 'Wards', says: 'Nine beds are free' },
        { source: 'Discharges', says: 'Five patients are cleared to leave' },
        { source: 'Transport', says: 'None of the five has a ride booked' },
      ],
      finding: 'The hospital is five beds short, and five patients are only waiting for a ride home.',
      who: 'The site manager',
      options: [
        { id: 'ride', name: 'Book the rides', then: 'Agents book transport, tell the wards and show each bed as it becomes free.' },
        { id: 'ward', name: 'Open another ward', then: 'Agents ask the staff on call, and the plan waits until enough of them say yes.' },
      ],
    },
    others: { span: 'Equipment joined to its location, service history and next booking.', den: 'Patient letters summarized inside the hospital’s own boundary.' },
    care: 'Diagnosis, treatment and discharge are always decided by clinicians. This is about the operation around them.',
  },
  {
    id: 'professional-services', name: 'Professional Services',
    headline: 'Use every file you’re allowed to, and none that you aren’t',
    summary: 'Law, audit and advisory firms hold knowledge their clients would never want mixed. A model has to respect the same walls as the people.',
    example: {
      product: 'den', place: 'A law firm', name: 'Two teams, on opposite sides of a merger',
      signals: [
        { source: 'Request', says: 'Summarize the merger file' },
        { source: 'Access rules', says: 'The file belongs to Team A' },
        { source: 'Conflict register', says: 'Team B acts for the other side' },
        { source: 'Models', says: 'One is cleared for client files' },
      ],
      finding: 'Team A gets its summary. The same request from Team B stops before a model sees anything.',
      who: 'The risk partner',
      options: [
        { id: 'keep', name: 'Keep the wall', then: 'Both requests are logged, with the rule that let one through and stopped the other.' },
        { id: 'grant', name: 'Allow one person', then: 'One named person gets access until a set date, and the exception is recorded.' },
      ],
    },
    others: { span: 'Clients, matters and companies linked, so a conflict shows up early.', bearing: 'A deal timetable that flags the step holding up the rest.' },
    care: 'Professional advice stays with your professionals. We’d agree where client data lives before the first file moves.',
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
        { id: 'move', name: 'Move it tonight', then: 'Agents reserve the space, send picking lists to the stores and correct both counts.' },
        { id: 'online', name: 'Sell it online only', then: 'Southern stores point customers to the website, and orders ship from the north.' },
      ],
    },
    others: { span: 'One true margin for each product, after returns, shipping and fees.', den: 'Customer data used by approved models only, and only for approved work.' },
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
        { id: 'evening', name: 'Add evening sessions', then: 'Span shows which staff, rooms and courses the change touches before it’s agreed.' },
        { id: 'later', name: 'Move lab work later', then: 'Span finds every course with the week-three rule, and who can approve an exception.' },
      ],
    },
    others: { bearing: 'A burst pipe in exam week, and a new room for every exam.', den: 'Research data kept with the group that’s allowed to use it.' },
    care: 'Admissions and grading decisions stay with staff. Records about minors would need extra safeguards.',
  },
  {
    id: 'recruitment', name: 'Recruitment',
    headline: 'Use AI in hiring, and be able to show how',
    summary: 'Hiring teams are under pressure to use AI, and to prove it was fair. That takes rules set before a model reads anything.',
    example: {
      product: 'den', place: 'A staffing group', name: '640 applications, and one set of rules',
      signals: [
        { source: 'Request', says: 'Compare 640 applications with the role' },
        { source: 'Data rules', says: 'Hide names, ages and photos' },
        { source: 'Hiring policy', says: 'No one is rejected by a model' },
        { source: 'Models', says: 'One is cleared for personal data' },
      ],
      finding: 'Every application is compared with the same written criteria, and the reasoning is kept.',
      who: 'The hiring manager',
      options: [
        { id: 'review', name: 'Review the comparison', then: 'The manager makes the shortlist, and can open the evidence behind each line.' },
        { id: 'stop', name: 'Pause the model', then: 'Requests stop at once. The record shows which applications it had already read.' },
      ],
    },
    others: { span: 'People, skills and past placements linked in one picture.', bearing: 'A large site to staff by Monday, with the gaps shown shift by shift.' },
    care: 'People make every hiring decision. Laws on AI in hiring differ, so we’d settle what’s allowed before starting.',
  },
]

export const industryById = (id: Industry['id']) => industries.find((industry) => industry.id === id)!
