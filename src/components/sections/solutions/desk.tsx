'use client'

import clsx from 'clsx'
import { Check } from 'lucide-react'
import { useState } from 'react'
import { Screen } from './screen'

const aims = [{ id: 'cost', name: 'Lowest cost' }, { id: 'speed', name: 'Fastest arrival' }, { id: 'risk', name: 'Least risk' }] as const
type Aim = (typeof aims)[number]['id']

/** How well each option does on each aim, out of 100. Made up. */
const options: ({ name: string; because: string } & Record<Aim, number>)[] = [
  { name: 'Wait for the usual supplier', because: 'Cheapest by far, but nine days late.', cost: 90, speed: 30, risk: 55 },
  { name: 'Split the order between two', because: 'If one is late, the line still runs.', cost: 60, speed: 70, risk: 85 },
  { name: 'Buy from the nearer plant', because: 'Arrives in two days, at a higher price.', cost: 35, speed: 95, risk: 60 },
]
/** The chosen aim counts for three fifths, and the other two share the rest. */
const score = (option: (typeof options)[number], aim: Aim) => Math.round(aims.reduce((sum, { id }) => sum + option[id] * (id === aim ? 0.6 : 0.2), 0))

/** One decision to try: say what matters most, see the order change, and sign. */
export function Desk() {
  const [aim, setAim] = useState<Aim>('risk')
  const [signed, setSigned] = useState<string | null>(null)
  const ranked = options.map((option) => ({ ...option, points: score(option, aim) })).sort((a, b) => b.points - a.points)
  return (
    <Screen name="Parts are running low on line 2">
      <div className="grid lg:grid-cols-[1fr_2fr]">
        <fieldset className="border-b border-line p-5 lg:border-b-0 lg:border-r lg:p-8">
          <legend className="float-left mb-4 w-full text-sub font-medium">What matters most today?</legend>
          <div className="clear-both grid gap-2">
            {aims.map(({ id, name }) => (
              <label key={id} className="flex min-h-12 items-center gap-3 rounded-md px-4 ring-1 ring-inset ring-edge transition-colors has-checked:bg-fox has-checked:text-coal has-checked:ring-fox has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
                <input type="radio" name="aim" checked={aim === id} onChange={() => { setAim(id); setSigned(null) }} className="size-4 accent-coal" />{name}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="p-5 lg:p-8">
          <ol className="grid gap-2">
            {ranked.map(({ name, because, points }, i) => (
              <li key={name} className={clsx('rounded-md p-4', i === 0 ? 'bg-paper' : 'text-soft')}>
                <div className="flex items-baseline justify-between gap-4"><span className="font-medium text-ink">{name}</span><span className="tabular-nums"><span className="sr-only">Score </span>{points}</span></div>
                <p className="mt-0.5 text-[0.9375rem] text-soft">{because}</p>
                <div aria-hidden="true" className="mt-3 h-1.5 overflow-hidden rounded-sm bg-line"><div className={clsx('h-full origin-left transition-transform duration-500 ease-out', i === 0 ? 'bg-fox' : 'bg-edge')} style={{ transform: `scaleX(${points / 100})` }} /></div>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex min-h-12 flex-wrap items-center gap-x-5 gap-y-3">
            <button type="button" aria-disabled={signed !== null} onClick={() => setSigned(ranked[0]!.name)} className="inline-flex min-h-12 items-center gap-2 rounded-md bg-ink px-5 font-medium text-ground transition-opacity aria-disabled:cursor-default aria-disabled:opacity-60">{signed && <Check size={18} aria-hidden="true" />}{signed ? 'Signed' : 'Sign the first option'}</button>
            <p role="status" className="text-[0.9375rem] text-soft">{signed ? `“${signed}” is recorded, with your reason: ${aims.find(({ id }) => id === aim)!.name.toLowerCase()}.` : 'Nothing is ordered until someone signs.'}</p>
          </div>
        </div>
      </div>
    </Screen>
  )
}
