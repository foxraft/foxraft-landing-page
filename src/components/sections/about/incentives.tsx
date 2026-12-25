'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { incentives } from '@/data/about'

const UNITS = 9

/** What a supplier earns from decides what they work towards. */
export function Incentives() {
  const [active, setActive] = useState(2)
  const item = incentives[active]!
  const [paid, done] = item.bars

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div role="radiogroup" aria-label="What the supplier sells" className="flex flex-col border-t border-ink/15">
        {incentives.map((entry, index) => (
          <label key={entry.id} className="group flex flex-1 items-center justify-between gap-4 border-b border-ink/15 py-4 has-focus-visible:outline-2 has-focus-visible:outline-ink">
            <input type="radio" name="incentive" className="sr-only" checked={index === active} onChange={() => setActive(index)} />
            <span className={clsx('font-display text-title font-medium transition-colors', index === active ? 'text-ink' : 'text-mute group-hover:text-ink')}>{entry.sells}</span>
            {index === active && <motion.span layoutId="incentive" className="size-4 rounded-[3px] bg-fox" />}
          </label>
        ))}
      </div>
      <div className="flex flex-col justify-between gap-10 rounded-lg border border-line bg-white p-6 lg:p-10" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={item.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <p className="font-display text-head font-medium">A supplier who sells {item.sells.toLowerCase()} earns more when {item.earns}.</p>
            <p className="mt-3 text-lead text-soft">{item.risk}</p>
          </motion.div>
        </AnimatePresence>
        <div className="space-y-5" aria-hidden="true">
          {[{ label: 'What you pay for', value: paid, fox: false }, { label: 'What gets finished', value: done, fox: true }].map((row) => (
            <div key={row.label}>
              <p className="text-[0.9375rem] text-soft">{row.label}</p>
              <div className="mt-2 grid grid-cols-9 gap-1.5">
                {Array.from({ length: UNITS }, (_, i) => (
                  <span key={i} className={clsx('grid aspect-square max-h-14 place-items-center rounded-sm border transition-colors duration-300', i < row.value ? (row.fox ? 'border-fox bg-fox' : 'border-ink bg-ink') : 'border-ink/15')} style={{ transitionDelay: `${i * 35}ms` }}>
                    {row.fox && i < row.value && <FoxHead className="h-[38%] w-auto fill-ink" />}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
