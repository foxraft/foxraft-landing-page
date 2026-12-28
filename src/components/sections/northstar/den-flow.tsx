import { tasks, type AgentId, type PlanId } from '@/data/northstar'

/** One agent's part in a run: where it sits in the graph, what it waits for, and how long the simulation gives it. */
export interface Step {
  agent: AgentId
  task: string
  result: string
  /** How far into the graph it is drawn, in columns. */
  depth: number
  /** The step that has to finish first. Null means it can start on approval. */
  after: number | null
  takes: number
  /** Work that keeps going while the others finish, drawn as a longer bar. */
  standing?: true
}

export type BeatId = 'start' | 'ask' | 'approve' | 'go' | AgentId | 'end'

/** One moment in the simulation. Each writes one line to the feed, `wait` milliseconds after the one before. */
export interface Beat { id: BeatId; text: string; wait: number }

export interface Flow {
  steps: Step[]
  beats: Beat[]
  /** What the summary says at the end. */
  outcome: { title: string; text: string }
}

/** The line that opens every run. A run is read back from the feed, starting at the last one of these. */
export const START = 'Workflow initialized'
/** How long the approval waits for the visitor before the simulated manager gives it. */
export const PATIENCE = 4000

/** In the same order as `tasks`, and finishing in that order. */
const shapes: Record<PlanId, Pick<Step, 'depth' | 'after' | 'takes' | 'standing'>[]> = {
  repair: [
    { depth: 0, after: null, takes: 1300 },
    { depth: 1, after: 0, takes: 1300 },
    { depth: 1, after: 0, takes: 2000 },
    { depth: 2, after: 2, takes: 1300 },
    { depth: 2, after: 2, takes: 2000 },
  ],
  replace: [
    { depth: 0, after: null, takes: 1300 },
    { depth: 1, after: 0, takes: 1300 },
    { depth: 1, after: 0, takes: 2000 },
    { depth: 2, after: 2, takes: 1300 },
    { depth: 0, after: null, takes: 5300, standing: true },
  ],
  monitor: [
    { depth: 0, after: null, takes: 1300 },
    { depth: 1, after: 0, takes: 1300 },
    { depth: 1, after: 0, takes: 2000 },
    { depth: 2, after: 2, takes: 1300 },
    { depth: 1, after: 0, takes: 4000, standing: true },
  ],
}

const outcomes: Record<PlanId, Flow['outcome']> = {
  repair: { title: 'Repair set for tonight, 22:00.', text: 'Kit reserved, crew booked, Order 5521 on time.' },
  replace: { title: 'Pump swap set for 21 March.', text: 'Hourly checks until then. Order 5521 still at risk.' },
  monitor: { title: 'P-207 is watched every hour.', text: 'Alert set above 8.5 mm/s, and a repair is ready.' },
}

function build(plan: PlanId): Flow {
  const steps = tasks[plan].map((task, i) => ({ ...task, ...shapes[plan][i]! }))
  const ends: number[] = []
  for (const { after, takes } of steps) ends.push((after === null ? 0 : ends[after]!) + takes)
  const work = steps.map(({ agent, result }, i) => ({ id: agent, text: result, end: ends[i]! })).sort((a, b) => a.end - b.end)
  return {
    steps,
    outcome: outcomes[plan],
    beats: [
      { id: 'start', text: START, wait: 0 },
      { id: 'ask', text: 'Approval requested', wait: 1100 },
      { id: 'approve', text: 'Approval received', wait: PATIENCE },
      { id: 'go', text: 'Execution initiated', wait: 800 },
      ...work.map(({ id, text, end }, i) => ({ id, text, wait: end - (work[i - 1]?.end ?? 0) })),
      { id: 'end', text: 'All five tasks done', wait: 800 },
    ],
  }
}

export const flows: Record<PlanId, Flow> = { repair: build('repair'), replace: build('replace'), monitor: build('monitor') }
