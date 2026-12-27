import type { StatusId } from './status'

/** Everything written on the homepage. The platform is a concept: keep the notes that say so. */

export type CapabilityId = 'data' | 'models' | 'knowledge' | 'agents' | 'execution' | 'governance'

/* ---------- Architecture ---------- */

export interface Part { id: string; name: string; trace: string[]; text: string }
export interface Layer { id: string; name: string; parts: Part[] }

export const layers: Layer[] = [
  {
    id: 'inputs',
    name: 'Organizational inputs',
    parts: [
      { id: 'apps', name: 'Enterprise applications', trace: ['integration', 'agents', 'workflows', 'operational', 'faster', 'joined'], text: 'Agents read from and write back to the applications people already use, so work finishes where it started.' },
      { id: 'databases', name: 'Databases', trace: ['integration', 'graphs', 'serving', 'decisions', 'better'], text: 'Records stay in your databases. Integration maps them to one model of the organization that decisions can draw on.' },
      { id: 'documents', name: 'Documents', trace: ['integration', 'graphs', 'serving', 'decisions', 'better'], text: 'Contracts, forms and reports become linked facts, each one traceable to the page it came from.' },
      { id: 'know-how', name: 'Internal knowledge', trace: ['graphs', 'serving', 'orchestration', 'agents', 'workflows', 'decisions', 'faster', 'better'], text: 'Policies and know-how join the graph, so agents work to the same rules your people do.' },
      { id: 'existing', name: 'Existing systems', trace: ['integration', 'operational', 'joined', 'improving'], text: 'Older systems keep running. They connect once, through the platform, instead of to each other.' },
    ],
  },
  {
    id: 'foundation',
    name: 'Intelligence foundation',
    parts: [
      { id: 'integration', name: 'Data integration', trace: ['apps', 'databases', 'documents', 'existing', 'operational', 'joined', 'improving'], text: 'One mapped, governed way in, in place of a separate connection for every pair of systems.' },
      { id: 'graphs', name: 'Knowledge graphs', trace: ['documents', 'know-how', 'decisions', 'better'], text: 'People, assets, contracts and rules, held as connected facts instead of files in folders.' },
      { id: 'serving', name: 'Model serving', trace: ['graphs', 'documents', 'know-how', 'decisions', 'better'], text: 'Private and open-source models, served from infrastructure your organization chooses.' },
      { id: 'orchestration', name: 'Model orchestration', trace: ['serving', 'automation', 'faster'], text: 'Each task goes to the model that suits it, weighed by sensitivity, difficulty and cost.' },
      { id: 'agents', name: 'AI agents', trace: ['apps', 'orchestration', 'workflows', 'automation', 'operational', 'faster', 'joined'], text: 'Agents carry out steps with the tools they’ve been granted, and stop where a person has to decide.' },
    ],
  },
  {
    id: 'execution',
    name: 'Execution layer',
    parts: [
      { id: 'workflows', name: 'Business workflows', trace: ['apps', 'agents', 'faster', 'joined'], text: 'Work that crosses departments runs as one process, with a named owner at each step.' },
      { id: 'decisions', name: 'Decision support', trace: ['documents', 'know-how', 'graphs', 'serving', 'better', 'improving'], text: 'Options arrive with their evidence attached. The person decides, and the reason is kept.' },
      { id: 'automation', name: 'Process automation', trace: ['orchestration', 'agents', 'apps', 'faster'], text: 'Routine cases complete by themselves. Unusual ones go to someone with the context to judge them.' },
      { id: 'operational', name: 'Operational applications', trace: ['apps', 'databases', 'existing', 'integration', 'agents', 'joined', 'improving'], text: 'Screens built around a job, showing what that team needs from every system behind it.' },
    ],
  },
  {
    id: 'outcomes',
    name: 'Outcomes',
    parts: [
      { id: 'faster', name: 'Faster operations', trace: ['apps', 'agents', 'orchestration', 'workflows', 'automation'], text: 'Less waiting between steps, because the next one no longer depends on someone noticing.' },
      { id: 'better', name: 'Better decisions', trace: ['documents', 'know-how', 'graphs', 'serving', 'decisions'], text: 'Decisions made on the whole picture, with sources anyone can check later.' },
      { id: 'joined', name: 'Reduced fragmentation', trace: ['apps', 'existing', 'databases', 'integration', 'agents', 'workflows', 'operational'], text: 'One place to ask, and one answer, whichever system the facts happen to live in.' },
      { id: 'improving', name: 'Continuous improvement', trace: ['documents', 'existing', 'integration', 'graphs', 'decisions', 'operational'], text: 'Results feed back into the platform, so each cycle starts from what the last one learned.' },
    ],
  },
]

/** Wires between neighbouring layers. */
export const wires: [from: string, to: string][] = [
  ['apps', 'integration'], ['apps', 'agents'], ['databases', 'integration'], ['documents', 'integration'], ['documents', 'graphs'], ['know-how', 'graphs'], ['existing', 'integration'],
  ['integration', 'operational'], ['graphs', 'decisions'], ['serving', 'decisions'], ['orchestration', 'automation'], ['agents', 'workflows'], ['agents', 'automation'], ['agents', 'operational'],
  ['workflows', 'faster'], ['workflows', 'joined'], ['decisions', 'better'], ['decisions', 'improving'], ['automation', 'faster'], ['operational', 'joined'], ['operational', 'improving'],
]

/* ---------- Problem ---------- */

export const fragments = [
  { name: 'Data silos', now: 'Every department keeps its own version of the same customer.', then: 'One governed record, mapped from every source.' },
  { name: 'Disconnected applications', now: 'People copy between screens that were never introduced.', then: 'Applications read and write through one layer.' },
  { name: 'Fragmented knowledge', now: 'The answer exists, in a folder or in somebody’s head.', then: 'Facts, rules and sources linked in one graph.' },
  { name: 'Isolated models', now: 'Each pilot has its own model, data and login.', then: 'Models served and governed in one place.' },
  { name: 'Manual processes', now: 'Work moves when someone remembers to forward it.', then: 'Agents move work along. People make the calls.' },
]

/* ---------- Capabilities ---------- */

/** `short` and `summary` are the overview after the hero; `text` and `role` sit beside the working models. Set `status` to what's true now. */
export const capabilities: { id: CapabilityId; name: string; short: string; summary: string; status: StatusId; text: string; role: string }[] = [
  { id: 'data', name: 'Data Infrastructure', short: 'Data Infrastructure', summary: 'Enterprise data sources, connectors and pipelines.', status: 'engagement', text: 'Connects databases, applications and documents, and maps their different names for the same thing onto one shared model.', role: 'The ground floor. Every other part reads from here, so it’s where quality, lineage and access begin.' },
  { id: 'models', name: 'Model Infrastructure', short: 'Model Infrastructure', summary: 'Private model serving and configurable model infrastructure.', status: 'direction', text: 'Serves private and open-source models side by side, and sends each request to the one that fits its sensitivity and difficulty.', role: 'Keeps the choice of model open. One can be replaced without rebuilding what depends on it.' },
  { id: 'knowledge', name: 'Organizational Intelligence', short: 'Organizational Intelligence', summary: 'Knowledge systems, context and organizational intelligence.', status: 'direction', text: 'Links people, contracts, sites and rules into a graph of how the organization works, with a source behind each fact.', role: 'Gives models and people the same context, so an answer is about your organization and not about the internet.' },
  { id: 'agents', name: 'Agent Orchestration', short: 'Agent Orchestration', summary: 'Coordinated agents and workflow execution.', status: 'direction', text: 'Plans multi-step work, hands each step to an agent with limited tools, and pauses wherever a person has to approve.', role: 'Turns understanding into action, with a visible plan and a stopping point.' },
  { id: 'execution', name: 'Operational Execution', short: 'Operational Execution', summary: 'Connecting intelligence to real operational systems.', status: 'engagement', text: 'Completes routine cases in your own systems and routes the uncertain ones to the right person. You set where that line falls.', role: 'Where outcomes happen. Anything decided upstream ends here as finished work.' },
  { id: 'governance', name: 'Security and Governance', short: 'Governance', summary: 'Security, access control and operational oversight.', status: 'engagement', text: 'Applies one set of access rules to people, agents and models alike, and records each request with the answer it received.', role: 'Runs through every layer. No part of the platform sits outside the rules.' },
]

/** The six capabilities where there's only room for a word. */
export const partNames: Record<CapabilityId, string> = { data: 'Data', models: 'Models', knowledge: 'Knowledge', agents: 'Agents', execution: 'Execution', governance: 'Governance' }

/* ---------- Deployment ---------- */

export const deployment = {
  place: [
    { id: 'premises', name: 'On your premises', box: 'Your data center', line: 'It runs on servers in your own building' },
    { id: 'cloud', name: 'Private cloud', box: 'Your cloud account', line: 'It runs in a cloud account you own' },
    { id: 'dedicated', name: 'Dedicated environment', box: 'Dedicated environment', line: 'It runs in an environment kept for you alone, joined to your network by a private link' },
  ],
  models: [
    { id: 'own', name: 'Organization-specific', parts: ['Your fine-tuned model'], line: 'on models adapted to your organization' },
    { id: 'open', name: 'Open-source', parts: ['Open-source model'], line: 'on open-source models you can inspect' },
    { id: 'both', name: 'Both kinds', parts: ['Your fine-tuned model', 'Open-source model'], line: 'on a mix of your own and open-source models' },
  ],
  boundary: [
    { id: 'closed', name: 'Closed', line: 'No data crosses the boundary.' },
    { id: 'gated', name: 'Approved exits only', line: 'Data leaves only through exits you’ve approved, and each one is recorded.' },
  ],
  policy: [
    { id: 'review', name: 'You approve updates', line: 'Every update waits for your approval.' },
    { id: 'window', name: 'Scheduled window', line: 'Updates arrive in a window you set.' },
  ],
} as const

/* ---------- Delivery ---------- */

export const lifecycle = [
  { name: 'Understand', text: 'We map how your organization works: its systems, its decisions, its limits and the outcomes that matter.' },
  { name: 'Engineer', text: 'We assemble reusable components from a shared foundation, so little has to start from a blank page.' },
  { name: 'Deploy', text: 'We connect your systems and build the pieces only you need, inside your own boundary.' },
  { name: 'Operate', text: 'The platform goes to work, and we measure it against the outcomes agreed at the start.' },
  { name: 'Expand', text: 'When a component improves, every deployment that uses it can improve too. The design keeps each organization’s data apart.' },
]

export const components = ['Connectors', 'Knowledge graph', 'Model serving', 'Agents', 'Workflows', 'Policies']

/* ---------- Industries ---------- */

export const applications: { name: string; who: string; challenge: string; use: string; parts: CapabilityId[] }[] = [
  { name: 'Financial services', who: 'A regional lender', challenge: 'Loan files sit across four systems, and each review starts by gathering them again.', use: 'Assemble the file, check it against policy and give the reviewer a cited summary.', parts: ['data', 'models', 'knowledge', 'governance'] },
  { name: 'Government and public institutions', who: 'A city permits office', challenge: 'Applications wait weeks because the rules live in documents few people know well.', use: 'Check each application against the rules and show officers what’s missing on day one.', parts: ['knowledge', 'agents', 'execution', 'governance'] },
  { name: 'Manufacturing', who: 'A maker of industrial pumps', challenge: 'Machine logs, repair notes and parts stock never appear in the same place.', use: 'Link faults to past repairs and raise the work order with the right part reserved.', parts: ['data', 'knowledge', 'agents', 'execution'] },
  { name: 'Logistics', who: 'A freight operator', challenge: 'Planners learn about a delay by phone, then rebuild the day by hand.', use: 'Spot the delay, propose a new plan and update carriers once a planner agrees.', parts: ['data', 'models', 'agents', 'execution'] },
  { name: 'Healthcare', who: 'A group of clinics', challenge: 'Referrals arrive as scans and faxes, and staff retype them before anyone is booked.', use: 'Read the referral inside the clinic’s own boundary and prepare the booking for staff to confirm.', parts: ['data', 'models', 'execution', 'governance'] },
  { name: 'Large enterprises', who: 'A company grown by acquisition', challenge: 'Eleven business units define “customer” and “margin” in eleven ways.', use: 'Map each unit to shared definitions while every unit keeps the systems it runs on.', parts: ['data', 'models', 'knowledge', 'agents', 'execution', 'governance'] },
]
