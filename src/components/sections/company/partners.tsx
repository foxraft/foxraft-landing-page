'use client'

import clsx from 'clsx'
import { ArrowRight, Cloud, Compass, Database } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { phases } from '@/data/engagement'

const kinds = [
  {
    icon: Compass, name: 'Industry specialists', tone: 'bg-paper', text: 'Consultancies and practitioners who know one field from the inside, and can tell a real rule from a habit.',
    does: { understand: 'Lead the walk through the work and name the rules nobody wrote down.', engineer: 'Judge the hard cases and say which answers are good enough.', operate: 'Review the exceptions, and spot when the field itself has changed.' },
  },
  {
    icon: Cloud, name: 'Platform and hosting', tone: 'bg-fox', text: 'Teams that run private infrastructure, cloud environments or open models, close to where the data has to stay.',
    does: { engineer: 'Provide a test environment that matches the real one.', deploy: 'Set up the agreed environment, its access and its backups.', operate: 'Keep it patched, watched and within its limits.', expand: 'Make room for the next use without a new setup.' },
  },
  {
    icon: Database, name: 'Data and model builders', tone: 'night', text: 'Groups with unusual data, careful annotators, or a model that does one thing very well.',
    does: { understand: 'Say early whether the data that’s needed exists.', engineer: 'Supply data or a model, with its limits and its source written down.', expand: 'Help adapt the parts to a second problem.' },
  },
] satisfies { does: Partial<Record<string, string>>; [key: string]: unknown }[]

/** Three kinds of partner as tall cards. Choosing one fills in the five phases below with what that partner would do. */
export function Partners() {
  const [at, setAt] = useState(0)
  const kind = kinds[at]!
  const does: Partial<Record<string, string>> = kind.does
  return (
    <>
      <ul className="grid gap-3 lg:grid-cols-3">
        {kinds.map(({ icon: Icon, name, tone, text }) => (
          <li key={name} className={clsx('flex flex-col rounded-xl p-7 lg:min-h-[32rem] lg:p-10', tone)}>
            <span className="grid size-20 place-items-center rounded-lg bg-coal text-[#ffffff] ring-1 ring-inset ring-seam"><Icon size={34} strokeWidth={1.5} aria-hidden="true" /></span>
            <h2 className="mt-14 text-title font-normal lg:mt-24">{name}</h2>
            <p className={clsx('mt-5 max-w-[40ch] text-[1.0625rem] leading-relaxed', tone !== 'bg-fox' && 'text-soft')}>{text}</p>
            <Link href={`/contact/?about=/partnerships&problem=${encodeURIComponent(`We’d like to talk about a partnership (${name.toLowerCase()}). What we do: `)}`} className="group mt-auto inline-flex min-h-11 items-center gap-2.5 self-start pt-8 font-medium decoration-2 underline-offset-4 hover:underline">
              This is us<span className="sr-only">: {name}</span> <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="part-title" className="pt-20 lg:pt-32">
        <h2 id="part-title" className="max-w-[14em] text-plate font-normal">Where you’d come in</h2>
        <p className="mt-5 max-w-[50ch] text-lead text-soft">An engagement has five phases. Partners join for the ones where they make the work better.</p>
        <div role="group" aria-label="Kind of partner" className="mt-10 flex flex-wrap gap-2">
          {kinds.map(({ name }, i) => <button key={name} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={clsx('min-h-11 rounded-md px-4 font-medium transition-colors', i === at ? 'bg-ink text-white' : 'bg-paper hover:bg-line')}>{name}</button>)}
        </div>
        <ol aria-live="polite" className="mt-4 grid gap-1.5 lg:grid-cols-5">
          {phases.map(({ id, name }) => (
            <li key={id} className={clsx('flex flex-col rounded-lg p-5 transition-colors duration-300 max-lg:gap-2 lg:min-h-72 lg:justify-between', does[id] ? 'bg-fox' : 'bg-paper')}>
              <h3 className="text-sub font-medium">{name}</h3>
              <p className={clsx('text-[1.0625rem] leading-snug', !does[id] && 'text-soft')}>{does[id] ?? 'Foxraft and the client'}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
