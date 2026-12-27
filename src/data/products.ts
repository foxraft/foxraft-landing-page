import type { Product, ProductId } from '@/types'

/**
 * The three products. All of them are in development: their screens are concepts and every record in them is invented.
 * When one is real, change its label on the pages and in status.ts.
 */
export const products: Product[] = [
  {
    id: 'span', name: 'Span', short: 'One live picture of the organization',
    line: 'Every system you run, joined into one picture.',
    summary: 'Span maps the records in your systems to the things they describe, such as customers, orders, machines and contracts, and keeps the links between them.',
    parts: ['data', 'knowledge'],
    users: 'analysts, managers and anyone who needs a straight answer', connects: 'the systems and documents you already have',
    screen: { title: 'Follow one thing to everything it touches', hint: 'Select anything in the picture to put it at the center, or select a question.' },
    does: [
      { title: 'Maps', text: 'Matches the different names each system uses for the same customer, order or machine.' },
      { title: 'Links', text: 'Connects each record to the others it depends on, so a question can cross departments.' },
      { title: 'Cites', text: 'Shows which system or document every value came from.' },
      { title: 'Answers', text: 'Takes a plain question and answers from the linked records, with its sources.' },
    ],
    cases: [
      { name: 'Exposure and dependency', text: 'What a customer, supplier or part is connected to, and what else moves if it fails.', examples: { 'financial-services': 'Every loan, trade and guarantee behind one corporate group.', manufacturing: 'Which orders depend on a supplier that has just gone quiet.', logistics: 'Every shipment and contract that relies on one port.' } },
      { name: 'Trace and recall', text: 'Follow one item backward to its source, or forward to everyone it reached.', examples: { manufacturing: 'A batch of steel, from the delivery to the finished parts.', 'retail-ecommerce': 'A faulty charger, and every store and customer that has one.', healthcare: 'A recalled infusion pump, and the wards it’s in today.' } },
      { name: 'One agreed picture', text: 'Departments that plan from the same facts, with the source behind each one.', examples: { 'public-sector': 'A building’s permits, inspections and owners in one record.', education: 'Courses, rooms and staff checked against each other before the year starts.', 'professional-services': 'Clients, companies and matters linked, so a conflict shows up early.' } },
    ],
  },
  {
    id: 'bearing', name: 'Bearing', short: 'See, decide and act in one place',
    line: 'Where your teams see it, decide it and set it moving.',
    summary: 'Bearing brings each situation to the person responsible, with the facts, the options and what each one costs. Once they decide, agents carry out the steps.',
    parts: ['agents', 'execution'],
    users: 'planners, case officers and shift leads', connects: 'the tools your teams already work in',
    screen: { title: 'Take a decision, and watch it carried out', hint: 'Select a situation, compare the plans, then approve one.' },
    does: [
      { title: 'Notices', text: 'Raises a situation when something drifts from the plan, before anyone has to ask.' },
      { title: 'Compares', text: 'Lays out the options side by side, with time, cost and risk for each.' },
      { title: 'Waits', text: 'Does nothing that matters until a named person approves it.' },
      { title: 'Carries out', text: 'Hands the approved steps to agents, and shows each one as it finishes.' },
    ],
    cases: [
      { name: 'Disruption response', text: 'Something breaks the plan. The person on duty sees the options, picks one, and it’s set in motion.', examples: { logistics: 'A closed port, and which containers can’t wait.', manufacturing: 'A stopped line, and three ways to protect the week’s orders.', education: 'A burst pipe in exam week, and a new room for every exam.' } },
      { name: 'Capacity and flow', text: 'Beds, trucks, staff and stock matched to where they’re needed, hour by hour.', examples: { healthcare: 'More patients than beds on a Friday evening.', 'retail-ecommerce': 'A bestseller moved to the stores about to run out.', recruitment: 'A large site to staff by Monday, shift by shift.' } },
      { name: 'Response across agencies', text: 'Several teams working from one plan, with each action assigned and visible.', examples: { 'public-sector': 'A flood warning that involves roads, shelters and care teams.', logistics: 'A border closure that affects carriers, customs and customers.' } },
      { name: 'Investigations', text: 'An alert turned into a case, with the evidence gathered before a person decides.', examples: { 'financial-services': 'A suspicious payment held while an investigator reviews it.', 'public-sector': 'A grant claim that doesn’t match the company’s records.' } },
    ],
  },
  {
    id: 'den', name: 'Den', short: 'Private models, under your rules',
    line: 'Your models, behind your own door.',
    summary: 'Den is designed to run models inside an environment you agree to, decide who can use which data with them, and keep a record of every request.',
    parts: ['models', 'governance'],
    users: 'IT, security and data teams', connects: 'your sign-in, your data and the models you choose',
    screen: { title: 'Send a request, and see what lets it through', hint: 'Select who’s asking and what they need, then send it. Try pausing a model too.' },
    does: [
      { title: 'Runs', text: 'Serves private and open-source models side by side, from agreed infrastructure.' },
      { title: 'Checks', text: 'Tests each request against who’s asking and what the data is, before any model sees it.' },
      { title: 'Chooses', text: 'Sends it to a model that’s cleared for that data, and to no other.' },
      { title: 'Records', text: 'Writes down the person, the data, the model and the result.' },
    ],
    cases: [
      { name: 'Models on sensitive data', text: 'Useful work on files that aren’t allowed to leave the building.', examples: { healthcare: 'Patient letters summarized inside the hospital’s own boundary.', manufacturing: 'Engineering drawings searched without sending them outside.', 'financial-services': 'Client files read by a model on the bank’s own servers.' } },
      { name: 'Walls between teams', text: 'The same model for everyone, with each person limited to what they’re cleared to see.', examples: { 'professional-services': 'Two teams on opposite sides of a merger.', education: 'Research data kept with the group that’s allowed to use it.', logistics: 'Agents that can book a carrier but can’t see your prices.' } },
      { name: 'Oversight of every model', text: 'One place to see which models run, who uses them and for what.', examples: { 'public-sector': 'An answer to who opened a restricted file, and why.', recruitment: 'Proof of the rules a model followed when it read an application.', 'financial-services': 'A record of which model informed which decision.' } },
    ],
  },
]

export const productById = (id: ProductId) => products.find((product) => product.id === id)!
