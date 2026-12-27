'use client'

import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import Link from 'next/link'
import { useRef } from 'react'
import { FOX_HEAD_PATH } from '@/components/brand/logo'
import { Reveal } from '@/components/ui/reveal'
import { stages } from '@/data/landing'

const knot = 'M0 180C70 180 110 70 200 84S262 262 176 272S92 146 214 128S366 236 304 292S196 236 292 148S430 108 404 214S452 180 512 180'
const strands = [
  'M512 180C590 180 590 40 670 40S760 230 820 230S880 180 928 180',
  'M512 180C580 180 590 120 660 120S750 60 810 60S880 180 928 180',
  'M512 180C580 180 600 240 670 240S750 130 810 130S880 180 928 180',
  'M512 180C590 180 590 320 670 320S750 290 810 290S880 180 928 180',
]
/** The same story for a tall, narrow space: tangle, strands, one straight line. */
const narrow = [
  ['M40 0C40 40 6 40 10 90S74 120 66 170S4 150 14 220S76 210 60 270S40 280 40 320'],
  ['M40 0C40 60 4 60 4 120S70 200 70 240S40 280 40 320', 'M40 0C40 50 28 70 28 120S10 200 10 230S40 280 40 320', 'M40 0C40 50 54 70 54 120S30 200 30 240S40 280 40 320', 'M40 0C40 60 76 60 76 120S52 200 52 240S40 280 40 320'],
  ['M40 0V320'],
]

export function HowItRuns() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.7'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26 })
  const first = useTransform(progress, [0, 0.42], [0, 1])
  const second = useTransform(progress, [0.42, 0.72], [0, 1])
  const third = useTransform(progress, [0.72, 0.97], [0, 1])
  const head = useTransform(progress, [0.95, 1], [0, 1])

  return (
    <section className="overflow-x-clip pb-24 pt-24 lg:pb-36 lg:pt-36" aria-labelledby="run-title">
      <div className="shell">
        <Reveal><h2 id="run-title" className="max-w-[14ch] text-display">From your challenge to a measurable result.</h2></Reveal>
      </div>

      <div ref={ref} className="mt-14 lg:mt-16">
        <svg viewBox="0 0 1440 360" className="hidden w-full lg:block" fill="none" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
          <Stroke d={knot} drawn={first} className="stroke-ink" />
          {strands.map((d) => <Stroke key={d} d={d} drawn={second} className="stroke-ink" />)}
          <Stroke d="M928 180H1330" drawn={third} className="stroke-fox" strokeWidth={9} />
          <g transform="translate(1300 142) scale(0.9)"><motion.path d={FOX_HEAD_PATH} className="fill-fox" style={{ scale: head }} /></g>
        </svg>

        <ol className="shell relative lg:mt-4 lg:grid lg:grid-cols-3">
          {stages.map((stage, index) => (
            <li key={stage.name} className="relative pb-16 pl-28 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-14">
              <Strand index={index} progress={progress} />
              <p className="text-head font-medium tabular-nums text-mute">{stage.number}</p>
              <h3 className="text-title">{stage.name}</h3>
              <p className="mt-4 text-lead">{stage.line}</p>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-soft">{stage.text}</p>
            </li>
          ))}
        </ol>
        <div className="shell mt-12 max-lg:pl-33 lg:mt-14"><Link href="/how-we-work" className="textlink">See the full method</Link></div>
      </div>
    </section>
  )
}

/** Round caps leave a dot at zero length, so it stays hidden until there's a line. */
function Stroke({ d, drawn, className, strokeWidth }: { d: string; drawn: MotionValue<number>; className: string; strokeWidth?: number }) {
  const opacity = useTransform(drawn, [0, 0.01], [0, 1])
  return <motion.path d={d} className={className} strokeWidth={strokeWidth} style={{ pathLength: drawn, opacity }} />
}

/** One stage of the line on small screens, revealed downwards as you scroll. */
function Strand({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const clipPath = useTransform(progress, [index / 3, (index + 1) / 3], ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'])
  const last = index === narrow.length - 1
  return (
    <motion.svg viewBox="0 0 80 320" preserveAspectRatio="none" className="absolute inset-y-0 left-5 h-full w-16 lg:hidden" fill="none" aria-hidden="true" style={{ clipPath }}>
      {narrow[index]!.map((d) => <path key={d} d={d} vectorEffect="non-scaling-stroke" strokeWidth={last ? 6 : 3} className={last ? 'stroke-fox' : 'stroke-ink'} />)}
    </motion.svg>
  )
}
