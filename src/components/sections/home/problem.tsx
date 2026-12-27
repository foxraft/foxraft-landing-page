'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from '@/components/ui/reveal'
import { fragments } from '@/data/platform'
import { STILL, useMedia } from '@/lib/use-media'
import { project, shift } from '@/components/drawing/iso'
import { Beam, beams, Plank, seat } from '@/components/drawing/raft'

/** How far each plank has drifted, in drawing units, and how far it has turned. */
const drift = [[-190, -80, -9], [-230, 118, 6], [70, -130, -5], [60, 126, 8], [250, -30, -7]] as const

/** Five separate systems drift together as you scroll, and two beams lock them into one platform. */
export function Problem() {
  const ref = useRef<HTMLDivElement>(null)
  const still = useMedia(STILL)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'center 0.52'] })
  const joined = useTransform(scrollYProgress, (value) => (still ? 1 : Math.min(1, Math.max(0, (value - 0.15) / 0.6))))
  const beam = useTransform(scrollYProgress, (value) => (still ? 1 : Math.min(1, Math.max(0, (value - 0.72) / 0.28))))

  return (
    <section id="problem" className="overflow-clip border-t border-line" aria-labelledby="problem-title">
      <div className="shell pt-20 lg:pt-28">
        <Reveal>
          <h2 id="problem-title" className="max-w-[24ch] text-plate">
            <span className="text-soft">Your organization runs on disconnected systems.</span> Your intelligence shouldn’t.
          </h2>
        </Reveal>
      </div>

      {/* Small screens keep the drawing large and let its edges run off the page. */}
      <div ref={ref} className="mx-auto mt-4 h-[21rem] max-w-[90rem] sm:h-[28rem] lg:h-[min(41rem,45vw)]">
        <svg viewBox="-650 -290 1300 580" preserveAspectRatio="xMidYMid slice" className="iso size-full" aria-hidden="true">
          {fragments.map((fragment, i) => <Drifting key={fragment.name} index={i} joined={joined} />)}
          {beams.map((y, i) => (
            <Sliding key={y} progress={beam} from={i === 0 ? -1 : 1}><Beam y={y} /></Sliding>
          ))}
        </svg>
      </div>

      <div className="shell pb-24 pt-10 lg:pb-32 lg:pt-12">
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
          {fragments.map((fragment) => (
            <li key={fragment.name} className="border-t border-line py-5 sm:row-span-3 sm:grid sm:grid-rows-subgrid sm:gap-y-0 lg:pb-0">
              <h3 className="text-sub">{fragment.name}</h3>
              <p className="mt-3 max-w-[40ch] text-soft">{fragment.now}</p>
              <p className="mt-4 max-w-[40ch] border-l-2 border-fox pl-3.5">{fragment.then}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Drifting({ index, joined }: { index: number; joined: MotionValue<number> }) {
  const [dx, dy, turn] = drift[index]!
  const x = useTransform(joined, [0, 1], [dx, 0])
  const y = useTransform(joined, [0, 1], [dy, 0])
  const rotate = useTransform(joined, [0, 1], [turn, 0])
  const end = project([-1.3, 6])
  return (
    <g transform={shift(seat(index))}>
      <motion.g style={{ x, y }}>
        <motion.g style={{ rotate }}><Plank kind={index} /></motion.g>
        <text x={end.x - 4} y={end.y + 34} textAnchor="end" className="fill-ink stroke-night stroke-[7px] text-[18px] font-medium [paint-order:stroke] max-lg:text-[22px] max-sm:hidden">{fragments[index]!.name}</text>
      </motion.g>
    </g>
  )
}

function Sliding({ progress, from, children }: { progress: MotionValue<number>; from: number; children: React.ReactNode }) {
  const x = useTransform(progress, [0, 1], [from * 420, 0])
  const y = useTransform(progress, [0, 1], [from * 210, 0])
  const opacity = useTransform(progress, [0, 0.25], [0, 1])
  return <motion.g style={{ x, y, opacity }}>{children}</motion.g>
}
