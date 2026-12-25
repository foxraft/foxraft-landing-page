'use client'

import clsx from 'clsx'
import { Pause, Play } from 'lucide-react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { actors } from '@/data/actors'
import type { FlowStep } from '@/types'

/** Follows one unit of work from arrival to a finished result. */
export function FlowPlayer({ flow, doneWhen }: { flow: FlowStep[]; doneWhen: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.5 })
  const still = useReducedMotion()
  const [at, setAt] = useState(0)
  const [mode, setMode] = useState<'waiting' | 'playing' | 'stopped'>('waiting')
  const end = flow.length
  const playing = !still && (mode === 'playing' || (mode === 'waiting' && seen))
  const finished = at === end

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => (at < end ? setAt(at + 1) : setMode('stopped')), at < end ? 1900 : 0)
    return () => clearTimeout(timer)
  }, [playing, at, end])

  const step = flow[at]
  const go = (index: number) => {
    setMode('stopped')
    setAt(index)
  }

  return (
    <div ref={ref} className="overflow-hidden rounded-lg border border-line bg-paper">
      <ol className="flex flex-col p-5 md:flex-row md:p-8">
        {[...flow, null].map((entry, index) => {
          const passed = index < at
          const current = index === at
          return (
            <li key={index} className={clsx('relative flex md:flex-col', index < end ? 'flex-1' : 'shrink-0')}>
              {index < end && (
                <span aria-hidden="true" className="absolute bg-ink/15 max-md:left-6 max-md:top-12 max-md:h-[calc(100%-3rem)] max-md:w-0.5 md:left-12 md:top-6 md:h-0.5 md:w-[calc(100%-3rem)]">
                  <span className={clsx('absolute inset-0 origin-top-left bg-ink transition-transform duration-500', passed ? 'scale-100' : 'max-md:scale-y-0 md:scale-x-0')} />
                </span>
              )}
              <button type="button" onClick={() => go(index)} aria-current={current ? 'step' : undefined} className="group flex items-center gap-4 text-left max-md:pb-6 md:flex-col md:items-start md:pr-4">
                <span
                  className={clsx(
                    'relative grid size-12 shrink-0 place-items-center rounded-md border transition-colors duration-300',
                    current ? 'border-fox bg-fox' : passed ? 'border-ink bg-ink text-white' : 'border-ink/20 bg-white group-hover:border-ink',
                  )}
                >
                  {entry ? <Icon name={actors[entry.by].icon} /> : <FoxHead className={clsx('h-5 w-auto', current ? 'fill-ink' : 'fill-fox')} />}
                </span>
                <span>
                  <span className="block font-display text-sub font-medium">{entry ? entry.label : 'Result'}</span>
                  <span className="text-[0.9375rem] text-soft">{entry ? actors[entry.by].name : 'Delivered'}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
      <div className={clsx('flex flex-col gap-6 border-t border-line p-5 transition-colors duration-300 md:flex-row md:items-center md:justify-between md:p-8', finished ? 'bg-fox' : 'bg-white')}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={at} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="min-h-[3.4rem] max-w-[44ch] font-display text-head font-medium">
            {step ? step.detail : `Done: ${doneWhen}.`}
          </motion.p>
        </AnimatePresence>
        <Button
          look={finished ? 'ink' : 'secondary'}
          className="shrink-0 self-start motion-reduce:hidden md:self-auto"
          onClick={() => {
            if (playing) return setMode('stopped')
            if (finished) setAt(0)
            setMode('playing')
          }}
        >
          {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          {playing ? 'Pause' : finished ? 'Run it again' : 'Run it'}
        </Button>
      </div>
    </div>
  )
}
