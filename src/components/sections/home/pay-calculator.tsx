'use client'

import clsx from 'clsx'
import Link from 'next/link'
import { useState } from 'react'
import { RangeField } from '@/components/ui/range-field'
import { payExamples } from '@/data/delivery'
import { count, money } from '@/lib/format'

/** What a bill looks like when it's made of results. */
export function PayCalculator() {
  const [id, setId] = useState(payExamples[0]!.id)
  const [volumes, setVolumes] = useState<Record<string, number>>({})
  const item = payExamples.find((example) => example.id === id)!
  const volume = item.volume ? (volumes[id] ?? item.volume.start) : 1

  return (
    <div className="grid overflow-hidden rounded-lg border border-line lg:grid-cols-[22rem_minmax(0,1fr)]">
      <div role="radiogroup" aria-label="Pricing example" className="bg-white p-3 lg:p-4">
        {payExamples.map((example) => (
          <label
            key={example.id}
            className={clsx(
              'flex min-h-13 items-center rounded-md px-4 text-[1.0625rem] transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ink',
              example.id === id ? 'bg-fox font-medium' : 'text-soft hover:bg-paper hover:text-ink',
            )}
          >
            <input type="radio" name="pay" className="sr-only" checked={example.id === id} onChange={() => setId(example.id)} />
            {example.label}
          </label>
        ))}
      </div>
      <div className="flex flex-col justify-between gap-8 border-line bg-paper p-6 max-lg:border-t lg:border-l lg:p-10">
        <div>
          <p className="text-lead text-soft">
            {item.volume ? `${count(volume)} ${item.units} at ${money(item.rate)} each` : 'One agreed price for the managed service'}
          </p>
          <p className="mt-2 font-display text-hero font-medium tabular-nums" aria-live="polite">
            {money(volume * item.rate)}
            <span className="ml-3 align-baseline font-sans text-lead font-normal tracking-normal text-soft">a month</span>
          </p>
        </div>
        {item.volume && (
          <RangeField label="Monthly volume" value={volume} {...item.volume} onChange={(next) => setVolumes({ ...volumes, [id]: next })} text={count(volume)} />
        )}
        <div className="flex flex-col gap-5 border-t border-ink/15 pt-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <p className="max-w-[52ch]">
            <span className="block text-[0.9375rem] text-soft">It counts when</span>
            <span className="mt-1 block text-[1.0625rem]">{item.counts}</span>
          </p>
          <Link href={`/solutions/${item.solution}`} className="textlink shrink-0">See this solution</Link>
        </div>
      </div>
    </div>
  )
}
