'use client'

import clsx from 'clsx'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useRef, useState, type PointerEvent } from 'react'
import { Hint } from '@/components/ui/hint'
import { Reveal } from '@/components/ui/reveal'
import { components, lifecycle } from '@/data/platform'
import { Box, flat, line, project, type Spot } from '@/components/drawing/iso'
import { Live } from '@/components/drawing/live'

const LIFT = 12
const ease = { type: 'spring', bounce: 0, duration: 0.9 } as const

/** One foundation, several separate deployments. Scrolling through the five steps builds the drawing. */
export function Delivery() {
  const [step, setStep] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [over, setOver] = useState<number | null>(null)
  const [used, setUsed] = useState(false)
  const part = over ?? chosen
  const choose = (kind: number) => {
    setChosen(chosen === kind ? null : kind)
    setOver(null)
    setUsed(true)
  }
  const list = useRef<HTMLOListElement>(null)
  const { scrollY } = useScroll()

  // The current step is the last one whose top has passed the line. Small screens show the drawing above the text, so theirs sits lower.
  useMotionValueEvent(scrollY, 'change', () => {
    const line = window.innerHeight * (window.innerWidth >= 1024 ? 0.42 : 0.62)
    const passed = [...list.current!.children].filter((item) => item.getBoundingClientRect().top < line).length
    const next = Math.max(0, passed - 1)
    if (next === step) return
    setStep(next)
    setChosen(null)
  })

  return (
    <section id="raas" className="border-t border-line" aria-labelledby="delivery-title">
      <div className="shell pt-20 lg:pt-28">
        <Reveal><h2 id="delivery-title" className="max-w-[20ch] text-plate">Engineered once. Adapted intelligently. Continuously improved.</h2></Reveal>
        <p className="mt-7 max-w-[58ch] text-lead text-soft">
          The platform is a set of reusable components on a shared foundation. Each deployment is designed to take the parts it needs, add its own and stay separate. It’s what makes Results as a Service possible: we can organize our work around your outcome because we aren’t starting over each time.
        </p>
      </div>

      <div className="shell mt-8 pb-16 lg:mt-12 lg:grid lg:grid-cols-12 lg:gap-x-8 lg:pb-24">
        <div className="top-18 z-10 max-lg:sticky max-lg:-mx-[clamp(1.25rem,4vw,3rem)] max-lg:border-b max-lg:border-line max-lg:bg-night max-lg:px-4 max-lg:pb-3 lg:col-span-8 lg:col-start-5 lg:row-start-1">
          <Live className="flex flex-col justify-center lg:sticky lg:top-18 lg:h-[calc(100svh-4.5rem)] lg:py-6">
            <Foundation step={step} part={part} setOver={setOver} choose={choose} />
            {/* One sliding row on small screens, so it stays on screen with the drawing. */}
            <div className="mt-2 lg:mt-6">
              <Hint className="max-lg:text-sm">Select a component to see where it’s used.</Hint>
              <div className="mt-3 flex gap-2 max-lg:-mx-4 max-lg:overflow-x-auto max-lg:px-4 max-lg:py-1 lg:flex-wrap">
                {components.map((name, i) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={chosen === i}
                    data-on={part === i}
                    onClick={() => choose(i)}
                    onPointerEnter={(event) => event.pointerType === 'mouse' && setOver(i)}
                    onPointerLeave={() => setOver(null)}
                    className={clsx('chip min-h-11 shrink-0 px-3 text-[0.9375rem]', i === IMPROVED && !used && 'nudge')}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          </Live>
        </div>

        <ol ref={list} className="lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:pt-[12vh]">
          {lifecycle.map((entry, i) => (
            <li key={entry.name} className={clsx('flex min-h-[44svh] flex-col justify-center transition-opacity duration-500 lg:min-h-[66svh]', step === i ? 'opacity-100' : 'opacity-80')}>
              <p className="text-sub tabular-nums text-fox">0{i + 1}</p>
              <h3 className="mt-2 text-title">{entry.name}</h3>
              <p className="mt-4 max-w-[36ch] text-lead text-soft">{entry.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* Six components along the foundation, each with its own height. */
const kinds = [0.5, 1.5, 1, 1.9, 0.7, 1.25].map((h, i) => ({ x: 1 + i * 3.55, h }))
const SIDE = 1.7

/** Which components each organization uses, and where they sit on its plate. */
const sites: { name: string; x: number; uses: { kind: number; at: Spot }[]; own: Spot }[] = [
  { name: 'Organization A', x: 0, uses: [{ kind: 0, at: [0.5, 0.6] }, { kind: 1, at: [2.9, 0.6] }, { kind: 3, at: [0.5, 3] }], own: [2.9, 3] },
  { name: 'Organization B', x: 8.3, uses: [{ kind: 2, at: [0.5, 0.6] }, { kind: 3, at: [2.9, 0.6] }, { kind: 5, at: [2.9, 3] }], own: [0.5, 3] },
  { name: 'Organization C', x: 16.6, uses: [{ kind: 1, at: [0.5, 0.6] }, { kind: 3, at: [0.5, 3] }, { kind: 4, at: [2.9, 3] }], own: [2.9, 0.6] },
]
const PLATE = { w: 5, d: 5.4 }
/** The component that gets better in the last step. All three organizations use it. */
const IMPROVED = 3

function Foundation({ step, part, setOver, choose }: { step: number; part: number | null; setOver: (part: number | null) => void; choose: (part: number) => void }) {
  const lit = (kind: number) => (part === null ? step === 4 && kind === IMPROVED : part === kind)
  // The chips do the same for keyboards.
  const pointer = (kind: number) => ({
    onClick: () => choose(kind),
    onPointerEnter: (event: PointerEvent) => event.pointerType === 'mouse' && setOver(kind),
    onPointerLeave: () => setOver(null),
  })
  const here = (s: number) => s === 0 || step === 4
  return (
    <svg viewBox="-262 -384 850 752" className="iso mx-auto block max-h-[38svh] w-full lg:max-h-[calc(100svh-15.5rem)]" role="img" aria-label="Three separate deployments above one shared foundation. Each uses some of the same six components, plus one of its own.">
      {/* The shared foundation */}
      <motion.g initial={false} animate={{ opacity: step === 0 && part === null ? 0.4 : 1 }} transition={ease}>
        <Box x={0} y={0} w={21.6} d={PLATE.d} h={0.5} />
        <path className="iso-mark" d={Array.from({ length: 20 }, (_, i) => line([i + 1, 3.2, 0.5], [i + 1, 5.1, 0.5])).join('') + line([0.4, 4.15, 0.5], [21.2, 4.15, 0.5])} />
        {kinds.map((kind, i) => (
          <g key={i} className="cursor-pointer" {...pointer(i)}>
            <Box x={kind.x} y={0.8} z={0.5} w={SIDE} d={SIDE} h={kind.h} className={clsx(lit(i) && 'iso-fox')} />
          </g>
        ))}
        <Label at={[5.5, PLATE.d]} dy={46} anchor="end">Shared foundation</Label>
      </motion.g>

      {/* From the foundation up to each place a component is used */}
      {sites.map((site, s) => site.uses.map(({ kind, at }) => {
        const shown = here(s) && step >= 1
        return (
          <motion.path
            key={`${site.name}${kind}`}
            d={line([kinds[kind]!.x + SIDE / 2, 0.8 + SIDE / 2, 0.5 + kinds[kind]!.h], [site.x + at[0] + SIDE / 2, at[1] + SIDE / 2, LIFT])}
            fill="none"
            strokeWidth="1.5"
            className={clsx('transition-[stroke] duration-300', lit(kind) || (step === 1 && part === null) ? 'stroke-fox' : 'stroke-[#4a5156]')}
            initial={false}
            animate={{ opacity: !shown ? 0 : step === 4 && !lit(kind) ? 0.4 : 1 }}
            transition={ease}
          />
        )
      }))}

      {sites.map((site, s) => (
        <g key={site.name}>
          {/* The wall around it. Later organizations start as an outline. */}
          <motion.path className="iso-mark" strokeDasharray="4 5" style={{ stroke: 'var(--color-ash)' }} initial={false} animate={{ opacity: here(s) ? 1 : 0.4 }} d={flat(site.x - 0.5, -0.5, PLATE.w + 1, PLATE.d + 1, LIFT)} />
          {s === 0 && (
            <motion.g initial={false} animate={{ opacity: step === 0 ? 1 : 0 }} transition={ease}>
              {[...site.uses.map(({ at }) => at), site.own].map(([x, y]) => <path key={`${x}${y}`} className="iso-mark" strokeDasharray="4 4" style={{ stroke: 'var(--color-fox)' }} d={flat(site.x + x, y, SIDE, SIDE, LIFT)} />)}
            </motion.g>
          )}
          <motion.g initial={false} animate={{ opacity: here(s) ? 1 : 0, y: here(s) ? 0 : 24 }} transition={{ ...ease, delay: s * 0.12 }}>
            <motion.g initial={false} animate={{ opacity: step === 0 ? 0 : 1 }} transition={ease}><Box x={site.x} y={0} z={LIFT} w={PLATE.w} d={PLATE.d} h={0.3} /></motion.g>
            {[...site.uses.map((use) => ({ ...use, own: false })), { kind: -1, at: site.own, own: true }].sort((a, b) => a.at[0] + a.at[1] - b.at[0] - b.at[1]).map(({ kind, at, own }) =>
              own ? (
                <motion.g key="own" initial={false} animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : -40 }} transition={ease}><Own at={[site.x + at[0], at[1], LIFT + 0.3]} /></motion.g>
              ) : (
                <motion.g key={kind} initial={false} animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 130 }} transition={{ ...ease, delay: 0.1 * kind }} className="cursor-pointer" {...pointer(kind)}>
                  <Box x={site.x + at[0]} y={at[1]} z={LIFT + 0.3} w={SIDE} d={SIDE} h={kinds[kind]!.h} className={clsx(lit(kind) && 'iso-fox')} />
                </motion.g>
              ),
            )}
            {/* Its own systems, wired in through the wall */}
            <motion.path d={line([site.x + 2.5, PLATE.d, LIFT], [site.x + 2.5, PLATE.d + 2.2, LIFT])} fill="none" className="stroke-fox" strokeWidth="2" initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }} transition={ease} />
            {step >= 3 && <path d={line([site.x + 2.5, PLATE.d + 2.2, LIFT], [site.x + 2.5, PLATE.d, LIFT])} fill="none" pathLength={100} strokeWidth="6" className="pulse stroke-fox" />}
            <Box x={site.x + 1.8} y={PLATE.d + 2.2} z={LIFT} w={1.4} d={1.4} h={0.3} />
            <Label at={[site.x + 3.2, PLATE.d + 3.6, LIFT]} dy={26}>{site.name}</Label>
          </motion.g>
        </g>
      ))}
    </svg>
  )
}

/** A stepped block that matches nothing on the foundation. */
function Own({ at: [x, y, z = 0] }: { at: Spot }) {
  return (
    <g className="iso-paper">
      <Box x={x} y={y} z={z} w={SIDE} d={SIDE} h={0.35} />
      <Box x={x} y={y} z={z + 0.35} w={0.9} d={0.9} h={0.7} />
    </g>
  )
}

function Label({ at, dy, anchor = 'middle', children }: { at: Spot; dy: number; anchor?: 'middle' | 'end'; children: string }) {
  const p = project(at)
  return <text x={p.x} y={p.y + dy} textAnchor={anchor} className="fill-ink stroke-night stroke-[7px] text-[22px] font-medium [paint-order:stroke] max-sm:text-[28px]">{children}</text>
}
