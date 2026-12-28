'use client'

import { createContext, use, useCallback, useMemo, useReducer, type ReactNode } from 'react'
import type { PlanId, SourceId, StageId } from '@/data/northstar'

/** One line in the event feed. Times are simulated: they count up from 09:00 with each event. */
export interface FeedEvent { key: number; stage: StageId; time: string; text: string }

interface State {
  stage: StageId
  source: SourceId | null
  /** The plan chosen in Bearing. Null until someone chooses. */
  plan: PlanId | null
  run: 'idle' | 'running' | 'done'
  events: FeedEvent[]
}

type Action =
  | { type: 'stage'; stage: StageId }
  | { type: 'source'; source: SourceId | null }
  | { type: 'plan'; plan: PlanId }
  | { type: 'run'; run: State['run'] }
  | { type: 'log'; stage: StageId; text: string }
  | { type: 'reset' }

const clock = (n: number) => `${String(9 + Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`
const first: State = { stage: 'span', source: null, plan: null, run: 'idle', events: [{ key: 0, stage: 'span', time: clock(0), text: 'Sensor anomaly detected on P-207' }] }

function reduce(state: State, action: Action): State {
  switch (action.type) {
    case 'stage': return { ...state, stage: action.stage }
    case 'source': return { ...state, source: action.source }
    // Another plan means another run.
    case 'plan': return { ...state, plan: action.plan, run: 'idle' }
    case 'run': return { ...state, run: action.run }
    case 'log': {
      const last = state.events.at(-1)
      if (last?.text === action.text) return state
      const key = (last?.key ?? -1) + 1
      return { ...state, events: [...state.events, { key, stage: action.stage, time: clock(key), text: action.text }].slice(-40) }
    }
    case 'reset': return { ...first, stage: state.stage }
  }
}

interface Northstar extends State {
  setStage: (stage: StageId) => void
  setSource: (source: SourceId | null) => void
  setPlan: (plan: PlanId) => void
  setRun: (run: State['run']) => void
  /** Adds a line to the feed. The same line twice in a row counts once. */
  log: (stage: StageId, text: string) => void
  reset: () => void
}

const Context = createContext<Northstar | null>(null)

/** Holds the one Northstar story, so a choice made in one product carries into the next. */
export function NorthstarProvider({ stage = 'span', children }: { stage?: StageId; children: ReactNode }) {
  const [state, dispatch] = useReducer(reduce, { ...first, stage })
  const setStage = useCallback((next: StageId) => dispatch({ type: 'stage', stage: next }), [])
  const setSource = useCallback((source: SourceId | null) => dispatch({ type: 'source', source }), [])
  const setPlan = useCallback((plan: PlanId) => dispatch({ type: 'plan', plan }), [])
  const setRun = useCallback((run: State['run']) => dispatch({ type: 'run', run }), [])
  const log = useCallback((from: StageId, text: string) => dispatch({ type: 'log', stage: from, text }), [])
  const reset = useCallback(() => dispatch({ type: 'reset' }), [])
  const value = useMemo(() => ({ ...state, setStage, setSource, setPlan, setRun, log, reset }), [state, setStage, setSource, setPlan, setRun, log, reset])
  return <Context value={value}>{children}</Context>
}

export function useNorthstar() {
  const value = use(Context)
  if (!value) throw new Error('useNorthstar needs a NorthstarProvider above it')
  return value
}
