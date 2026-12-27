'use client'

import clsx from 'clsx'
import { useState } from 'react'
import { Carry } from '@/components/ui/carry'
import { Hint } from '@/components/ui/hint'
import { Note } from '@/components/ui/note'
import { Section, SectionHead } from '@/components/ui/section'
import { capabilities, partNames, type CapabilityId } from '@/data/platform'
import { problems } from '@/data/problems'

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six']

/** Choose several solutions and count what they have in common. */
export function Overlap() {
  const [chosen, setChosen] = useState<string[]>(['documents', 'private'])
  const seen = new Set<CapabilityId>()
  const rows = problems.map((entry) => {
    const on = chosen.includes(entry.id)
    const cells = capabilities.map(({ id }) => {
      if (!entry.parts.includes(id)) return { id, state: 'none' as const }
      if (!on) return { id, state: 'off' as const }
      if (seen.has(id)) return { id, state: 'shared' as const }
      seen.add(id)
      return { id, state: 'new' as const }
    })
    return { entry, on, cells }
  })
  const picked = problems.filter(({ id }) => chosen.includes(id))
  const needed = picked.reduce((sum, { parts }) => sum + parts.length, 0)

  return (
    <Section titled="overlap-title" deck>
      <SectionHead id="overlap-title" title="Most of the second solution is already there"><p>They’d all stand on the same platform, so each new one needs fewer new parts.</p></SectionHead>

      <Hint className="mt-10 lg:mt-14">Select the solutions you’d want, and see what they’d share.</Hint>
      <div className="mt-6">
        <div aria-hidden="true" className="hidden grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-8 pb-3 text-[0.9375rem] text-soft lg:grid">
          <span />
          <span className="grid grid-cols-6 gap-1">{capabilities.map(({ id }) => <span key={id}>{partNames[id]}</span>)}</span>
        </div>
        <ul className="border-t border-line">
          {rows.map(({ entry, on, cells }) => (
            <li key={entry.id} className="grid items-center gap-x-8 gap-y-3 border-b border-line py-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-2.5">
              <label className="group flex min-h-11 items-center gap-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-fox">
                <input type="checkbox" className="sr-only" checked={on} onChange={() => setChosen(on ? chosen.filter((id) => id !== entry.id) : [...chosen, entry.id])} />
                <span aria-hidden="true" className={clsx('grid size-6 shrink-0 place-items-center border transition-colors', on ? 'border-fox bg-fox' : 'border-edge group-hover:border-ink')}>
                  {on && <svg viewBox="0 0 12 12" className="size-3.5"><path d="M2 6.5 4.8 9 10 3.2" fill="none" stroke="currentColor" strokeWidth="2" /></svg>}
                </span>
                <span className={clsx('text-sub font-medium transition-colors', on ? 'text-ink' : 'text-soft group-hover:text-ink')}>{entry.solution}</span>
              </label>
              <ul className="flex flex-wrap gap-1 max-lg:pl-10 lg:grid lg:grid-cols-6">
                {cells.map(({ id, state }) => (
                  <li
                    key={id}
                    className={clsx(
                      'grid min-h-8 place-items-center px-2.5 text-sm font-medium transition-colors duration-300 lg:h-9',
                      state === 'none' && 'max-lg:hidden',
                      state === 'off' && 'bg-white text-soft',
                      state === 'new' && 'bg-fox',
                      state === 'shared' && 'text-fox ring-1 ring-inset ring-fox',
                    )}
                  >
                    {state !== 'none' && <><span className="lg:sr-only">{partNames[id]}</span>{state === 'shared' && <span className="max-lg:sr-only">Shared</span>}</>}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-10 max-w-[34ch] text-title lg:mt-14" aria-live="polite">
        {chosen.length === 0
          ? 'Select a solution to begin.'
          : chosen.length === 1
            ? `One solution needs ${needed} parts of the platform. Select another.`
            : <>{words[chosen.length]} solutions built separately would need {needed} parts. On one platform they need <span className="text-fox">{seen.size}</span>.</>}
      </p>
      {picked.length > 0 && <Carry className="mt-8" action="Discuss this selection" text={`We’re interested in: ${picked.map((entry) => entry.solution.toLowerCase()).join(', ')}.`} />}
      <Note className="mt-8">A simplified count, to show the principle. Real parts still have to be adapted to each use.</Note>
    </Section>
  )
}
