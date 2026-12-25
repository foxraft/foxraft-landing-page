'use client'

import { useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { ButtonLink } from '@/components/ui/button'
import { RangeField } from '@/components/ui/range-field'
import { cap, count, money } from '@/lib/format'
import type { Pricing } from '@/types'

export function Estimator({ pricing, slug }: { pricing: Pricing; slug: string }) {
  const [volume, setVolume] = useState(pricing.kind === 'per-unit' ? pricing.volume.start : 1)
  const total = pricing.kind === 'per-unit' ? volume * pricing.rate : pricing.from

  return (
    <div className="rounded-lg border border-line bg-white p-6 lg:p-9">
      <p className="text-lead text-soft">
        {pricing.kind === 'per-unit' ? `${count(volume)} ${volume === 1 ? pricing.unit : pricing.units} at ${money(pricing.rate)} each` : 'Managed service, starting from'}
      </p>
      <p className="mt-1 font-display text-title font-medium tabular-nums" aria-live="polite">
        {money(total)}
        <span className="ml-2.5 font-sans text-lead font-normal tracking-normal text-soft">a month</span>
      </p>
      {pricing.kind === 'per-unit' ? (
        <div className="mt-7">
          <RangeField label={`${cap(pricing.units)} a month`} value={volume} {...pricing.volume} onChange={setVolume} text={count(volume)} />
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {pricing.includes.map((line) => (
            <li key={line} className="flex items-baseline gap-3 text-[1.0625rem]"><FoxHead className="h-3 w-auto fill-fox" />{line}</li>
          ))}
        </ul>
      )}
      <ButtonLink href={`/contact/?solution=${slug}`} className="mt-8 w-full">Ask for a real price</ButtonLink>
      <p className="mt-4 text-sm text-soft">Illustrative price. Yours would depend on volume, difficulty and the agreed standard.</p>
    </div>
  )
}
