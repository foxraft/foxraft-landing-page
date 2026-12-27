'use client'

import clsx from 'clsx'
import { motion, useInView } from 'motion/react'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { Note } from '@/components/ui/note'
import { Reveal } from '@/components/ui/reveal'
import { Segmented } from '@/components/ui/segmented'
import { transformations, type TransformationId } from '@/data/landing'

type Side = 'before' | 'after'
const ease = [0.65, 0, 0.35, 1] as const
const smooth = { duration: 1, ease }

export function Results() {
  return (
    <section className="bg-paper" aria-labelledby="results-title">
      <div className="shell pb-24 pt-24 lg:pb-40 lg:pt-36">
        <Reveal><h2 id="results-title" className="max-w-[12ch] text-display">Measure what actually matters.</h2></Reveal>
        <p className="mt-7 max-w-[50ch] text-lead text-soft">Three fictional examples with illustrative demo data. We’re early, and we’ll publish real ones when we’ve earned them.</p>
        <div className="mt-20 space-y-24 lg:mt-28 lg:space-y-40">
          {transformations.map((entry, index) => <Transformation key={entry.id} entry={entry} flip={index % 2 === 1} />)}
        </div>
      </div>
    </section>
  )
}

function Transformation({ entry, flip }: { entry: (typeof transformations)[number]; flip: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.55 })
  const [picked, setPicked] = useState<Side | null>(null)
  // Starts as "before" and changes by itself once it's properly in view.
  const side = picked ?? (seen ? 'after' : 'before')
  const after = side === 'after'

  return (
    <article ref={ref} className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
      <div className={clsx('lg:col-span-7', flip && 'lg:order-2')}>
        <Drawing id={entry.id} after={after} />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="font-medium" aria-live="polite">{entry.unit[side]}</p>
          <Segmented<Side> label={`${entry.name}: show before or after`} value={side} onChange={setPicked} options={[{ value: 'before', label: 'Before' }, { value: 'after', label: 'After' }]} />
        </div>
      </div>
      <div className="lg:col-span-5">
        <p className="text-lead text-soft">{entry.name}</p>
        <h3 className="mt-2 max-w-[11ch] text-[clamp(2.2rem,1.4rem+2.6vw,4rem)] leading-[1] tracking-[-0.05em]">{entry.result}</h3>
        <div className="mt-7 space-y-4 text-[1.0625rem] leading-relaxed">
          {(['before', 'after'] as const).map((key) => (
            <p key={key} className={clsx('max-w-[44ch] border-l-2 pl-5 transition-colors duration-500', side === key ? (key === 'after' ? 'border-fox text-ink' : 'border-ink text-ink') : 'border-ink/15 text-soft')}>
              <span className="font-medium">{key === 'before' ? 'Before' : 'After'}.</span> {entry[key]}
            </p>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <Link href={`/solutions/${entry.solution}`} className="textlink">See the solution</Link>
          <Note>Illustrative demo data</Note>
        </div>
      </div>
    </article>
  )
}

function Drawing({ id, after }: { id: TransformationId; after: boolean }) {
  if (id === 'documents') return <Tally after={after} />
  if (id === 'support') return <Route after={after} />
  return <Scatter after={after} />
}

/** A hundred pages, counted by hand in fives. Fifteen still need a person. */
function Tally({ after }: { after: boolean }) {
  const kept = [2, 9, 16]
  return (
    <svg viewBox="0 0 700 380" className="w-full" fill="none" strokeWidth="6" strokeLinecap="round" aria-hidden="true">
      {Array.from({ length: 20 }, (_, group) => {
        const x = 16 + (group % 5) * 140
        const y = 14 + Math.floor(group / 5) * 96
        const stays = kept.includes(group)
        return Array.from({ length: 5 }, (_, mark) => {
          const lean = ((group * 7 + mark * 5) % 7) - 3
          const d = mark < 4 ? `M${x + 14 + mark * 22} ${y}l${lean} 64` : `M${x} ${y + 50}L${x + 98} ${y + 12}`
          return (
            <motion.path
              key={`${group}-${mark}`}
              d={d}
              initial={false}
              animate={after ? { stroke: stays ? '#f47735' : '#dededa', strokeWidth: stays ? 7 : 2 } : { stroke: '#171717', strokeWidth: 6 }}
              transition={{ duration: 0.35, delay: (after ? group : 19 - group) * 0.035 + mark * 0.012 }}
            />
          )
        })
      })}
    </svg>
  )
}

const tangle = 'M20 190C80 190 90 70 180 70C270 70 220 310 320 310C420 310 330 100 420 100C510 100 440 330 530 330C620 330 560 60 640 60C700 60 690 190 680 190'
const direct = 'M20 190C28 190 37 190 45 190C53 190 62 190 70 190C78 190 87 190 95 190C103 190 112 190 120 190C128 190 137 190 145 190C160 190 175 190 185 190'

/** A request passed from desk to desk, then the same request on one straight path a quarter of the length. */
function Route({ after }: { after: boolean }) {
  const desks = [[180, 70], [320, 310], [420, 100], [530, 330], [640, 60]] as const
  return (
    <svg viewBox="0 0 700 380" className="w-full" fill="none" aria-hidden="true">
      <path d="M20 190H680" stroke="#dededa" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((hour) => <path key={hour} d={`M${20 + hour * 165} 182v16`} stroke="#8d8d89" strokeWidth="2" />)}
      <path d={tangle} stroke="#dededa" strokeWidth="2" />
      <motion.path initial={false} animate={{ d: after ? direct : tangle, stroke: after ? '#f47735' : '#171717', strokeWidth: after ? 14 : 6 }} transition={smooth} strokeLinecap="round" />
      {desks.map(([x, y], index) => (
        <motion.circle key={x} r="15" stroke="#171717" strokeWidth="5" className="fill-paper" initial={false} animate={after ? { cx: 185, cy: 190, opacity: 0 } : { cx: x, cy: y, opacity: 1 }} transition={{ ...smooth, delay: index * 0.03 }} />
      ))}
      <motion.circle r="17" initial={false} animate={after ? { cx: 185, cy: 190, fill: '#f47735' } : { cx: 680, cy: 190, fill: '#171717' }} transition={smooth} />
      <g fontSize="19" strokeWidth="8" strokeLinejoin="round" style={{ paintOrder: 'stroke' }} className="fill-soft stroke-paper">
        <text x="20" y="232">Start</text>
        <text x="185" y="232" textAnchor="middle">2 h</text>
        <text x="350" y="232" textAnchor="middle">4 h</text>
        <text x="515" y="232" textAnchor="middle">6 h</text>
        <text x="680" y="232" textAnchor="end">8 h</text>
      </g>
    </svg>
  )
}

/** One block per cell of a loose 7 by 6 grid, in mixed-up order and off-centre. The same on every visit.
 * Whole numbers only: Math.sin can differ in its last digits between the server and the browser. */
const jitter = (index: number, salt: number) => {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453
  return value - Math.floor(value)
}
const looseAt = (index: number) => {
  const cell = (index * 17 + 5) % 42
  return { x: Math.round(14 + ((cell % 7) + jitter(index, 1) * 0.62) * 92), y: Math.round(12 + (Math.floor(cell / 7) + jitter(index, 2) * 0.6) * 56) }
}
const heights = [3, 4, 3, 5, 6, 5, 7, 9]

/** Loose figures from everywhere, gathered into one chart. */
function Scatter({ after }: { after: boolean }) {
  let index = 0
  return (
    <svg viewBox="0 0 700 380" className="w-full" aria-hidden="true">
      <motion.path d="M20 366H680" stroke="#171717" strokeWidth="3" initial={false} animate={{ pathLength: after ? 1 : 0, opacity: after ? 1 : 0 }} transition={smooth} />
      {heights.flatMap((height, col) =>
        Array.from({ length: height }, (_, level) => {
          const n = index++
          const loose = { ...looseAt(n), rotate: ((n * 67) % 90) - 45, width: 26 + ((n * 13) % 34), height: 20 + ((n * 7) % 14), fill: '#171717' }
          const set = { x: 32 + col * 81, y: 322 - level * 39, rotate: 0, width: 66, height: 32, fill: col === heights.length - 1 ? '#f47735' : '#171717' }
          return <motion.rect key={n} rx="3" initial={false} animate={after ? set : loose} transition={{ type: 'spring', bounce: 0.12, duration: 1.1, delay: col * 0.03 }} />
        }),
      )}
    </svg>
  )
}
