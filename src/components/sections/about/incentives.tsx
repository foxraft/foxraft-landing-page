'use client'

import clsx from 'clsx'
import { useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { Sim } from '@/components/ui/sim'
import { incentives } from '@/data/about'

const UNITS = 9

/** What a supplier earns from decides what they work toward. */
export function Incentives() {
  const [active, setActive] = useState(2)
  const item = incentives[active]!

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div role="radiogroup" aria-label="What the supplier sells" className="flex flex-col border-t border-ink/15">
        {incentives.map((entry, index) => (
          <label key={entry.id} className="group flex flex-1 items-center justify-between gap-4 border-b border-ink/15 py-4 has-focus-visible:outline-2 has-focus-visible:outline-ink">
            <input type="radio" name="incentive" className="sr-only" checked={index === active} onChange={() => setActive(index)} />
            <span className={clsx('font-display text-head font-medium transition-colors', index === active ? 'text-ink' : 'text-mute group-hover:text-ink')}>{entry.sells}</span>
            <span aria-hidden="true" className={clsx('size-4 shrink-0 transition duration-300', index === active ? 'bg-fox' : 'scale-75 bg-edge group-hover:bg-ink')} />
          </label>
        ))}
      </div>
      <div className="flex flex-col justify-between gap-10 border border-line bg-white p-6 lg:p-10" aria-live="polite">
        {/* All three lie in the same place, so the longest one sets the height and nothing moves. */}
        <div className="grid">
          {incentives.map((entry) => (
            <div key={entry.id} className={clsx('col-start-1 row-start-1 transition-opacity duration-300', entry.id === item.id ? 'opacity-100' : 'invisible opacity-0')}>
              <p className="font-display text-head font-medium">{entry.headline}</p>
              <p className="mt-3 text-lead text-soft">{entry.text}</p>
            </div>
          ))}
        </div>
        <div className="space-y-5" aria-hidden="true">
          {item.rows.map(([label, value], index) => ({ label, value, fox: index === 1 })).map((row) => (
            <div key={row.fox ? 'got' : 'paid'}>
              <p className="text-[0.9375rem] text-soft">{row.label}</p>
              <div className="mt-2 grid grid-cols-9 gap-1.5">
                {Array.from({ length: UNITS }, (_, i) => (
                  <span key={i} className={clsx('grid aspect-square max-h-14 place-items-center border transition-colors duration-300', i < row.value ? (row.fox ? 'border-fox bg-fox' : 'border-ink bg-ink') : 'border-ink/15')} style={{ transitionDelay: `${i * 35}ms` }}>
                    {row.fox && i < row.value && <FoxHead className="h-[38%] w-auto fill-ink" />}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <Sim>Illustrative counts</Sim>
        </div>
      </div>
    </div>
  )
}
