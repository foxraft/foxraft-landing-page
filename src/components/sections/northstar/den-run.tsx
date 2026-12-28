'use client'

import { useEffect } from 'react'
import { plans } from '@/data/northstar'
import { STILL, useMedia } from '@/lib/use-media'
import { flows, START, type BeatId } from './den-flow'
import { useNorthstar } from './state'

/**
 * The run, read back from the event feed: each beat of the simulation is one line there, so the count of lines says how
 * far it has got. Nothing is kept here, so a run waits when its tab is closed and carries on when someone comes back.
 */
export function useRun({ gated = false }: { /** Waits at the approval for as long as it takes, and gets there at once. */ gated?: boolean } = {}) {
  const { plan: picked, run, setRun, events, log } = useNorthstar()
  const still = useMedia(STILL)
  const plan = plans.find(({ id, recommended }) => (picked ? id === picked : recommended))!
  const { steps, beats, outcome } = flows[plan.id]

  const from = events.findLastIndex(({ text }) => text === START)
  const lines = run === 'idle' || from < 0 ? [] : events.slice(from).filter(({ stage }) => stage === 'den')
  const passed = run === 'done' ? beats.length : lines.length

  /** Goes on to the next beat, or straight through to the last one. */
  const advance = (to = passed + 1) => {
    for (const { text } of beats.slice(passed, to)) log('den', text)
    setRun(to >= beats.length ? 'done' : 'running')
  }

  useEffect(() => {
    const next = run === 'running' ? beats[passed] : undefined
    if (!next || (gated && next.id === 'approve')) return
    const timer = setTimeout(() => {
      log('den', next.text)
      if (passed === beats.length - 1) setRun('done')
    }, still ? 0 : next.wait)
    return () => clearTimeout(timer)
  }, [run, beats, passed, still, gated, log, setRun])

  const at = (id: BeatId) => beats.findIndex((beat) => beat.id === id)
  return {
    plan, steps, outcome, still, run,
    /** Whether the plan was chosen by the visitor, not only recommended. */
    chosen: picked !== null,
    progress: passed / beats.length,
    has: (id: BeatId) => at(id) < passed,
    time: (id: BeatId) => lines[at(id)]?.time,
    start: () => {
      setRun('running')
      for (const { text } of still ? beats : beats.slice(0, gated ? 2 : 1)) log('den', text)
      if (still) setRun('done')
    },
    approve: () => advance(),
    skip: () => advance(beats.length),
    clear: () => setRun('idle'),
  }
}

export type Run = ReturnType<typeof useRun>
