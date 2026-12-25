'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { ButtonLink } from '@/components/ui/button'
import { RangeField } from '@/components/ui/range-field'
import { Segmented } from '@/components/ui/segmented'
import { doneExamples } from '@/data/definition'

const join = (parts: string[]) => (parts.length < 2 ? (parts[0] ?? '') : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`)

/** Visitors write the sentence that every Results as a Service agreement rests on. */
export function DefinitionBuilder() {
  const [id, setId] = useState(doneExamples[0]!.id)
  const [chosen, setChosen] = useState<string[]>(['matched', 'posted', 'answered', 'quiet', 'fit', 'agreed'])
  const [days, setDays] = useState(2)
  const example = doneExamples.find((entry) => entry.id === id)!
  const clauses = example.checks.filter((check) => chosen.includes(check.id)).map((check) => check.clause)
  const within = days === 1 ? 'one working day' : `${days} working days`
  const sentence = clauses.length ? `You pay when ${example.unit === 'invoice' ? 'an' : 'a'} ${example.unit} ${join(clauses)}, within ${within}.` : ''

  return (
    <div className="grid overflow-hidden rounded-lg border border-ink/15 lg:grid-cols-2">
      <div className="bg-white p-6 lg:p-10">
        <Segmented label="What gets finished" value={id} onChange={setId} stretch options={doneExamples.map((entry) => ({ value: entry.id, label: entry.label }))} />
        <fieldset className="mt-8">
          <legend className="font-display text-sub font-medium">It only counts if it…</legend>
          <div className="mt-3">
            {example.checks.map((check) => {
              const on = chosen.includes(check.id)
              return (
                <label key={check.id} className="group flex min-h-13 items-center gap-4 border-b border-line text-[1.0625rem] has-focus-visible:outline-2 has-focus-visible:outline-ink">
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => setChosen(on ? chosen.filter((entry) => entry !== check.id) : [...chosen, check.id])} />
                  <span className={clsx('grid size-6 shrink-0 place-items-center rounded-sm border transition-colors', on ? 'border-fox bg-fox' : 'border-edge group-hover:border-ink')}>
                    {on && <FoxHead className="h-3 w-auto fill-ink" />}
                  </span>
                  {check.label}
                </label>
              )
            })}
          </div>
        </fieldset>
        <div className="mt-8"><RangeField label="Finished within" value={days} min={1} max={10} step={1} onChange={setDays} text={within} /></div>
      </div>
      <div className={clsx('flex flex-col justify-between gap-10 p-6 transition-colors duration-300 lg:p-10', clauses.length ? 'bg-fox' : 'bg-paper')}>
        <div aria-live="polite" className="lg:min-h-72">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={sentence} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="font-display text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.03em]">
              {sentence || 'Choose at least one check. If nothing can be checked, nobody can agree that it’s done.'}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <p className="max-w-[32ch] text-[0.9375rem]">{clauses.length > 3 ? 'That’s strict. Expect a higher price for each result.' : clauses.length ? 'An example of the sentence we’d agree on together.' : ''}</p>
          {sentence && <ButtonLink look="ink" href={`/contact/?model=results&problem=${encodeURIComponent(`I’d like to agree on something like this: “${sentence}”`)}`}>Send this to us</ButtonLink>}
        </div>
      </div>
    </div>
  )
}
