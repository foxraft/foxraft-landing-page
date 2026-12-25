'use client'

import clsx from 'clsx'
import { Pause, Play } from 'lucide-react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { FOX_HEAD_PATH, FOX_LEGS_PATH, FoxHead } from '@/components/brand/logo'
import { Icon } from '@/components/ui/icon'
import { actors } from '@/data/actors'
import { heroProblems } from '@/data/home'
import { count as formatCount, money } from '@/lib/format'
import type { Actor } from '@/types'

const order: Actor[] = ['ai', 'automation', 'product', 'person']
/** Where each input starts, and where it drops between the fox's ears. */
const lanes = [
  { from: 70, to: 256 },
  { from: 210, to: 272 },
  { from: 350, to: 288 },
  { from: 490, to: 304 },
]
const START = 3
const ROWS = 4

export function HeroConsole() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.15 })
  const still = useReducedMotion()
  const [active, setActive] = useState(0)
  const [done, setDone] = useState(START)
  const [tick, setTick] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [touched, setTouched] = useState(false)
  const running = playing && inView && !still
  const item = heroProblems[active]!

  const choose = (index: number) => {
    setActive(index)
    setDone(START)
    setTick(0)
  }

  // One cycle: the inputs fall in, a result drops out, and the ledger gains a row.
  useEffect(() => {
    if (!running) return
    const land = setTimeout(() => setDone((now) => now + 1), 1650)
    const next = setTimeout(() => {
      if (!touched && done >= START + 6) {
        setActive((now) => (now + 1) % heroProblems.length)
        setDone(START)
        setTick(0)
      } else setTick((now) => now + 1)
    }, 2300)
    return () => {
      clearTimeout(land)
      clearTimeout(next)
    }
    // `done` changes mid-cycle and must not restart the timers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, tick, active, touched])

  const rows = Array.from({ length: Math.min(ROWS, done) }, (_, i) => done - i)

  return (
    <div ref={ref} className="mt-12 overflow-hidden rounded-lg border border-line bg-paper lg:mt-14 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)_19rem]">
      <div className="flex flex-col p-5 lg:p-6">
        <h2 className="text-sub">What’s the problem?</h2>
        <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
          {heroProblems.map((problem, index) => (
            <button
              key={problem.id}
              type="button"
              aria-pressed={index === active}
              onClick={() => {
                setTouched(true)
                choose(index)
              }}
              className={clsx(
                'min-h-12 rounded-md px-4 py-3 text-left text-[0.9375rem] font-medium leading-tight transition-colors lg:text-base',
                index === active ? 'bg-ink text-white' : 'bg-white ring-1 ring-inset ring-ink/12 hover:ring-ink/50',
              )}
            >
              {problem.problem}
            </button>
          ))}
        </div>
        <Link href={`/solutions/${item.solution}`} className="textlink mt-5 self-start lg:mt-auto">See how we’d solve it</Link>
      </div>

      <div className="relative overflow-hidden border-line max-lg:border-t lg:border-l">
        <div className="mx-auto max-w-[36rem] px-2 pt-5 lg:pt-6">
          <ul className="grid grid-cols-4">
            {order.map((actor) => (
              <li key={actor} className="px-1 text-center">
                <span className="mx-auto grid size-11 place-items-center rounded-md border border-ink bg-white">
                  <Icon name={actors[actor].icon} />
                </span>
                <span className="mt-2 block text-[0.8125rem] font-medium leading-tight sm:text-[0.9375rem]">{actors[actor].name}</span>
                <span className="mt-0.5 hidden text-[0.8125rem] leading-tight text-soft sm:block">{item.inputs[actor]}</span>
              </li>
            ))}
          </ul>

          <svg viewBox="0 0 560 330" className="mt-2 block w-full overflow-visible" role="img" aria-label="AI, automation, products and people feed into Foxraft. One finished result comes out.">
            <g fill="none" stroke="#171717" strokeOpacity="0.28" strokeWidth="1.5">
              {lanes.map((lane) => (
                <path key={lane.from} d={`M${lane.from} 4V26L${lane.to} 82V140`} />
              ))}
              <path className="hidden lg:block" d="M280 250V316H1100" />
              <path className="lg:hidden" d="M280 250V340" />
            </g>

            {running &&
              lanes.map((lane, index) => (
                <motion.rect
                  key={`${active}-${tick}-${lane.from}`}
                  width="11"
                  height="11"
                  rx="2"
                  className="fill-ink"
                  initial={{ x: lane.from - 5.5, y: -4, opacity: 0 }}
                  animate={{ x: [lane.from, lane.from, lane.to, lane.to].map((x) => x - 5.5), y: [-4, 20, 76, 132], opacity: [0, 1, 1, 1] }}
                  transition={{ duration: 0.95, delay: index * 0.07, times: [0, 0.12, 0.72, 1], ease: 'easeIn' }}
                />
              ))}

            <motion.g
              key={`fox-${active}-${tick}`}
              style={{ transformBox: 'fill-box', transformOrigin: '50% 60%' }}
              animate={running ? { scale: [1, 1.05, 1] } : { scale: 1 }}
              transition={{ duration: 0.4, delay: 0.98 }}
            >
              <g transform="translate(180 84) scale(2)">
                <path d={FOX_LEGS_PATH} className="fill-ink" />
                <path d={FOX_HEAD_PATH} className="fill-fox" />
              </g>
            </motion.g>

            {running && (
              <>
                <Result key={`wide-${active}-${tick}`} className="hidden lg:block" x={[280, 280, 640]} y={[244, 316, 316]} />
                <Result key={`tall-${active}-${tick}`} className="lg:hidden" x={[280, 280, 280]} y={[244, 316, 352]} />
              </>
            )}
          </svg>
        </div>
      </div>

      <div className="flex flex-col border-line bg-white p-5 max-lg:border-t lg:border-l lg:p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-sub">What you pay for</h2>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? 'Pause the animation' : 'Play the animation'}
            className="-mr-2 -mt-2 grid size-11 place-items-center rounded-md text-soft hover:text-ink motion-reduce:hidden"
          >
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
        </div>
        <p className="mt-3 flex items-baseline gap-2.5">
          <span className="font-display text-[4rem] font-medium leading-none tracking-tighter tabular-nums">{formatCount(done)}</span>
          <span className="text-soft">{item.counter}</span>
        </p>
        <ul className="relative mt-5 h-46 overflow-hidden">
          <AnimatePresence initial={false} mode="popLayout">
            {rows.map((row) => (
              <motion.li
                key={`${item.id}-${row}`}
                layout
                initial={{ opacity: 0, y: -24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                className="flex h-11.5 items-center gap-3 border-t border-line text-[0.9375rem]"
              >
                <FoxHead className="h-3.5 w-auto fill-fox" />
                <span className="truncate">{item.results[(row - 1) % item.results.length]}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <div className="mt-auto border-t border-ink pt-4">
          <p className="flex items-baseline justify-between gap-3 tabular-nums">
            <span className="text-[0.9375rem] text-soft">
              {done} × {money(item.rate)}
            </span>
            <span className="font-display text-head font-medium">{money(done * item.rate)}</span>
          </p>
          <p className="mt-1 text-sm text-soft">Illustrative example and price</p>
        </div>
      </div>
    </div>
  )
}

function Result({ x, y, className }: { x: number[]; y: number[]; className: string }) {
  return (
    <g className={className}>
      <motion.g initial={{ x: x[0], y: y[0], opacity: 0 }} animate={{ x, y, opacity: [0, 1, 1] }} transition={{ duration: 0.75, delay: 1.1, times: [0, 0.3, 1], ease: 'linear' }}>
        <g transform="translate(-13 -11) scale(0.26)">
          <path d={FOX_HEAD_PATH} className="fill-fox" stroke="#fafaf8" strokeWidth="14" paintOrder="stroke" />
        </g>
      </motion.g>
    </g>
  )
}
