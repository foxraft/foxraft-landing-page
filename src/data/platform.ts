import type { ProductId } from '@/types'
import { finding, northstar, sources } from './northstar'
import type { StatusId } from './status'

/** The platform's layers and the deployment options. The platform is a concept: keep the notes that say so. */

export type CapabilityId = 'data' | 'models' | 'knowledge' | 'agents' | 'execution' | 'governance'

/* ---------- Capabilities ---------- */

export interface Capability {
  id: CapabilityId
  /** The full name, for running text. Drawings and lists use `partNames`. */
  short: string
  /** Continues the layer’s name: “Data” joins the systems you already run. */
  does: string
  text: string
  /** What it does in the Northstar pump story. Keep the facts the same as in northstar.ts. */
  example: string
  /** What that adds to the result. */
  outcome: string
  products: ProductId[]
  status: StatusId
}

const sensors = sources.find(({ id }) => id === 'sensors')!
const history = sources.find(({ id }) => id === 'maintenance')!
/** Keeps a number on the same line as the word it belongs to, and P-207 in one piece. */
const tied = (text: string) => text.replace(/(Order|Line|order) (?=\d)/g, '$1\u00a0').replace(/(\d) (?=mm|March)/g, '$1\u00a0').replace(/P-(?=\d)/g, 'P-\u2060')

/** The six layers, from the top of the stack to the base. Every drawing and list uses this order. Set `status` to what's true now. */
export const capabilities: Capability[] = [
  {
    id: 'data', short: 'Data Infrastructure',
    does: 'joins the systems you already run.',
    text: 'It reads from your databases, documents, equipment and inboxes without replacing them. Every record keeps its source and the time it was read.',
    example: tied(`Six systems each hold one piece of the story. In the first, ${northstar.pump} shows a problem. ${sensors.finding}`),
    outcome: 'The warning is seen while there is still time to act.',
    products: ['span'], status: 'engagement',
  },
  {
    id: 'models', short: 'Model Infrastructure',
    does: 'read, predict and compare.',
    text: 'This layer runs the models each job needs, private or open-source, in an environment you agree to.',
    example: tied(`A model sets the reading against past repairs. ${history.finding}`),
    outcome: tied(`A number becomes a date. ${finding.title}.`),
    products: ['bearing'], status: 'direction',
  },
  {
    id: 'knowledge', short: 'Organizational Intelligence',
    does: 'shows what depends on what.',
    text: 'It links each record to the thing it describes, and to everything that relies on it.',
    example: tied(`P-207 cools ${northstar.line}. ${northstar.line} is making ${northstar.order.id}: ${northstar.order.what}, due ${northstar.order.due}.`),
    outcome: 'A noisy pump is understood as a customer’s order at risk.',
    products: ['span', 'bearing'], status: 'direction',
  },
  {
    id: 'agents', short: 'Agent Orchestration',
    does: 'split approved work into jobs.',
    text: 'They turn a decision into tasks, and each task goes to an agent with a narrow job and its own limits.',
    example: 'Once the repair is approved, five agents take one job each, from the work order to the check that it worked.',
    outcome: 'The plan starts at once, and nobody has to chase it.',
    products: ['den'], status: 'direction',
  },
  {
    id: 'execution', short: 'Operational Execution',
    does: 'does the work in your systems.',
    text: 'It writes each step into the tools your teams already use, and reads back what happened as new data.',
    example: 'Work order 731 is open for tonight at 22:00. The bearing kit is reserved, and two technicians are booked.',
    outcome: tied(`The bearing is replaced between shifts, and ${northstar.order.id} stays on time.`),
    products: ['den'], status: 'engagement',
  },
  {
    id: 'governance', short: 'Governance',
    does: 'sets who can do what, and records it.',
    text: 'It’s the base the other five stand on, and it holds your access rules, your approvals and a record of every step.',
    example: tied(`Nothing starts until the ${northstar.approver.toLowerCase()} approves the plan. The approval, the reason and every step after it are kept.`),
    outcome: 'A named person made the decision, and anyone reviewing it can see why.',
    products: ['den'], status: 'engagement',
  },
]

/** The six capabilities where there's only room for a word. */
export const partNames: Record<CapabilityId, string> = { data: 'Data', models: 'Models', knowledge: 'Knowledge', agents: 'Agents', execution: 'Execution', governance: 'Governance' }

/* ---------- Deployment ---------- */

/** Where a part can stand: in the organization's own building, or in the cloud. */
export type Site = 'premises' | 'cloud'
/** The parts that move with the setup. Applications stay where they are today. */
export type Part = 'data' | 'models' | 'agents'

export interface Place {
  id: 'cloud' | 'private' | 'premises' | 'hybrid'
  name: string
  /** The cloud site, as the plan names it. Empty when the setup has none. */
  box: string
  /** Whether the organization owns the cloud site. */
  owned: boolean
  at: Record<Part, Site>
  line: string
}

const places: Place[] = [
  {
    id: 'cloud', name: 'Cloud', box: 'A space kept for you', owned: false,
    at: { data: 'cloud', models: 'cloud', agents: 'cloud' },
    line: 'It runs in a cloud space kept for you alone, and Foxraft looks after it.',
  },
  {
    id: 'private', name: 'Private cloud', box: 'Your cloud account', owned: true,
    at: { data: 'cloud', models: 'cloud', agents: 'cloud' },
    line: 'It runs in a cloud account you own, and we work there when you let us in.',
  },
  {
    id: 'premises', name: 'On-premises', box: '', owned: false,
    at: { data: 'premises', models: 'premises', agents: 'premises' },
    line: 'It runs on your own servers, in your own building.',
  },
  {
    id: 'hybrid', name: 'Hybrid', box: 'Your cloud account', owned: true,
    at: { data: 'premises', models: 'premises', agents: 'cloud' },
    line: 'Your data and models stay in your building, and the agents run in your cloud account.',
  },
]

/** Design aims. What's really agreed is set in each engagement, and the section says so. */
export const deployment = {
  place: places,
  models: [
    { id: 'own', name: 'Fine-tuned for you', plan: 'Fine-tuned for you', line: 'The models are adapted to your organization.' },
    { id: 'open', name: 'Open-source', plan: 'Open-source', line: 'The models are open-source, so you can inspect them.' },
    { id: 'both', name: 'Both', plan: 'Yours and open-\u2060source', line: 'The models are a mix of your own and open-source.' },
  ],
  boundary: [
    { id: 'closed', name: 'Closed', line: 'No data leaves the boundary' },
    { id: 'gated', name: 'Approved exits only', line: 'Data leaves only through exits you’ve approved, each one recorded' },
  ],
  policy: [
    { id: 'review', name: 'You approve each one', plan: 'You approve every update', line: 'every update waits for your approval' },
    { id: 'window', name: 'In a set window', plan: 'Updates in a window you set', line: 'updates arrive in a window you set' },
  ],
} as const

/* ---------- Shared components ---------- */

export const components = ['Connectors', 'Knowledge graph', 'Model serving', 'Agents', 'Workflows', 'Policies']
