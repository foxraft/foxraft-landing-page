'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Live } from '@/components/drawing/live'
import { Choices } from '@/components/ui/choices'
import { Hint } from '@/components/ui/hint'
import { Note } from '@/components/ui/note'
import { tenants } from '@/data/engagement'
import { components } from '@/data/platform'

const ROW = 60

/** What every deployment draws from, and what belongs to one organization. Lines only run one way. */
export function Divide() {
  const [id, setId] = useState<(typeof tenants)[number]['id']>('lender')
  const tenant = tenants.find((entry) => entry.id === id)!
  const uses: readonly number[] = tenant.uses
  const height = ROW * components.length
  return (
    <div>
      <Live>
        <Hint className="mb-5">Select an organization to see which shared parts it uses.</Hint>
        <Choices nudge label="Organization" options={tenants} value={id} onChange={setId} />
      </Live>
      <Live className="mt-8 grid grid-cols-1 lg:mt-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,2.5fr)_minmax(0,5.5fr)]">
        <div>
          <h3 className="text-sub lg:h-14">Shared engineering</h3>
          <ul className="border-t border-line max-lg:mt-4" style={{ minHeight: height }}>
            {components.map((name, i) => {
              const on = uses.includes(i)
              return (
                <li key={name} className={clsx('flex items-center justify-between gap-4 border-b border-line transition-colors duration-300', on ? 'text-ink' : 'text-soft')} style={{ height: ROW }}>
                  <span className={clsx(on && 'font-medium')}>{name}</span>
                  <span className="flex items-center gap-3 text-[0.9375rem] text-soft">{!on && 'Not used here'}<span aria-hidden="true" className={clsx('size-2 transition-colors duration-300', on ? 'bg-fox' : 'bg-line')} /></span>
                </li>
              )
            })}
          </ul>
        </div>

        <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" fill="none" className="mt-14 hidden w-full lg:block" style={{ height }} aria-hidden="true">
          {uses.map((row, i) => {
            const d = `M0 ${(row + 0.5) * ROW}H${64 - i * 12}V${(i + 1) * (height / 5)}H100`
            return (
              <g key={`${id}-${row}`} className="stroke-fox">
                <path d={d} vectorEffect="non-scaling-stroke" strokeWidth="1.5" />
                <path d={d} pathLength={100} vectorEffect="non-scaling-stroke" strokeWidth="4" className="pulse" style={{ animationDelay: `${i * -0.8}s` }} />
              </g>
            )
          })}
        </svg>
        <span aria-hidden="true" className="mx-auto h-12 w-px bg-fox lg:hidden" />

        <div>
          <h3 className="text-sub max-lg:sr-only lg:h-14">Inside one boundary</h3>
          <div className="flex flex-col border-2 border-fox bg-night p-6 lg:p-9" style={{ minHeight: height }}>
            <p className="text-head font-medium">{tenant.name}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-6 grid flex-1 content-end border-b border-line">
                {tenant.own.map((item) => <li key={item} className="border-t border-line py-4 text-lead">{item}</li>)}
              </motion.ul>
            </AnimatePresence>
            <p className="mt-5 text-soft">Designed to stay here, apart from the foundation and from other organizations.</p>
          </div>
        </div>
      </Live>
      <Note status="direction" className="mt-8">Three invented organizations, and the separation we’re designing for. The terms that apply to your data and models are set in your agreement.</Note>
    </div>
  )
}
