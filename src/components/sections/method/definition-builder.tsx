'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { Carry } from '@/components/ui/carry'
import { RangeField } from '@/components/ui/range-field'
import { Segmented } from '@/components/ui/segmented'
import { doneExamples } from '@/data/definition'

const join = (parts: string[]) => (parts.length < 2 ? (parts[0] ?? '') : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`)

/** Visitors write the sentence that says when a piece of work is done. */
export function DefinitionBuilder() {
  const [id, setId] = useState(doneExamples[0]!.id)
  const [chosen, setChosen] = useState<string[]>(['limit', 'steps', 'cleaned', 'shown', 'place', 'told'])
  /** Each example keeps its own time limit. */
  const [times, setTimes] = useState<Record<string, number>>(Object.fromEntries(doneExamples.map((entry) => [entry.id, entry.time.start])))
  const example = doneExamples.find((entry) => entry.id === id)!
  const clauses = example.checks.filter((check) => chosen.includes(check.id)).map((check) => check.clause)
  const time = times[id]!
  const within = time === 1 ? `one ${example.time.unit}` : `${time} ${example.time.unit}s`
  const sentence = clauses.length ? `${example.opening} ${join(clauses)}, within ${within} of approval.` : ''

  return (
    <div className="grid overflow-hidden border border-ink/15 lg:grid-cols-2">
      <div className="bg-white p-6 lg:p-10">
        <Segmented label="What gets finished" value={id} onChange={setId} stretch options={doneExamples.map((entry) => ({ value: entry.id, label: entry.label }))} />
        <fieldset className="mt-8">
          <legend className="font-display text-sub font-medium">It only counts if…</legend>
          <div className="mt-3">
            {example.checks.map((check) => {
              const on = chosen.includes(check.id)
              return (
                <label key={check.id} className="group flex min-h-13 items-center gap-4 border-b border-line py-2.5 text-[1.0625rem] leading-snug has-focus-visible:outline-2 has-focus-visible:outline-ink">
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => setChosen(on ? chosen.filter((entry) => entry !== check.id) : [...chosen, check.id])} />
                  <span className={clsx('grid size-6 shrink-0 place-items-center rounded-[2px] border transition-colors', on ? 'border-fox bg-fox' : 'border-edge group-hover:border-ink')}>
                    {on && <FoxHead className="h-3 w-auto fill-ink" />}
                  </span>
                  {check.label}
                </label>
              )
            })}
          </div>
        </fieldset>
        <div className="mt-8"><RangeField label="Finished within" value={time} min={1} max={example.time.max} step={1} onChange={(value) => setTimes({ ...times, [id]: value })} text={within} /></div>
      </div>
      <div className={clsx('flex flex-col justify-between gap-10 p-6 transition-colors duration-300 lg:p-10', clauses.length ? 'day' : 'bg-paper')}>
        <div aria-live="polite" className="min-h-60 lg:min-h-72">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={sentence} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="font-display text-[clamp(1.5rem,1.2rem+1.1vw,2.1rem)] font-medium leading-[1.12] tracking-[-0.03em]">
              {sentence || 'Select at least one check. If nothing can be checked, nobody can agree that it’s done.'}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <p className="min-h-[2lh] max-w-[32ch] text-[0.9375rem]">{clauses.length > 3 ? 'That’s strict. It will shape the scope and the cost we agree on.' : clauses.length ? 'An example of the sentence we’d agree on together.' : ''}</p>
          <Carry look="ink" className={clsx(!sentence && 'invisible')} action="Start a conversation" text={`We’d like to agree on something like this: “${sentence}”`} />
        </div>
      </div>
    </div>
  )
}
