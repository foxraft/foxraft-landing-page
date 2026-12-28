'use client'

import { useCallback, useEffect, useState } from 'react'
import { finding } from '@/data/northstar'
import { STILL, useMedia } from '@/lib/use-media'
import { FOUND, retrieved } from './span-model'
import { useNorthstar } from './state'

const total = finding.evidence.length

/** "Find the risk": reads the evidence one source at a time, `step` milliseconds each. With reduced motion it's all there at once. */
export function useSearch(step: number) {
  const { events, log } = useNorthstar()
  const still = useMedia(STILL)
  // How many pieces of evidence have been read. A search that finished earlier stays finished.
  const [read, setRead] = useState(() => (events.some(({ text }) => text === FOUND) ? total : 0))
  const [running, setRunning] = useState(false)

  const finish = useCallback(() => {
    log('span', FOUND)
    setRunning(false)
    setRead(total)
  }, [log])

  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      log('span', retrieved[finding.evidence[read]!])
      if (read + 1 < total) setRead(read + 1)
      else finish()
    }, step)
    return () => clearTimeout(timer)
  }, [running, read, step, log, finish])

  const start = () => {
    if (still) {
      finding.evidence.forEach((id) => log('span', retrieved[id]))
      finish()
    } else {
      setRead(0)
      setRunning(true)
    }
  }

  return { read, running, done: read === total, start }
}
