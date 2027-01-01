'use client'

import clsx from 'clsx'
import { Check } from 'lucide-react'
import { useState } from 'react'
import { GetStarted } from '@/components/kit/get-started'

/** Kinds of work, written so they finish the sentence “I like…”. */
const likes = [
  { name: 'Learning how work happens', like: 'sitting with people until I understand how their work really happens' },
  { name: 'Shaping data', like: 'turning messy records into something a system can learn from' },
  { name: 'Building the software', like: 'building software that other people depend on' },
  { name: 'Breaking things early', like: 'finding the case that breaks a system before anyone else does' },
  { name: 'Making it clear', like: 'making a difficult screen or document easy to follow' },
  { name: 'Keeping it running', like: 'keeping a live system calm, safe and boring' },
]

/** Pick what you enjoy, and the first lines of a note write themselves. The button carries them into the contact form. */
export function Hello() {
  const [picked, setPicked] = useState([0, 3])
  const flip = (i: number) => setPicked((now) => (now.includes(i) ? now.filter((one) => one !== i) : [...now, i].sort()))
  const parts = picked.map((i) => likes[i]!.like)
  const list = new Intl.ListFormat('en', { type: 'conjunction' }).format(parts)
  const note = parts.length ? `Hello Foxraft. I like ${list}. Here’s something I made that shows it:` : 'Hello Foxraft. Here’s something I made, and why I’m proud of it:'
  return (
    <div className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-2">
      <fieldset className="flex flex-col rounded-xl bg-paper p-6 lg:p-10">
        <legend className="sr-only">What do you enjoy?</legend>
        <p aria-hidden="true" className="text-head font-medium">What do you enjoy?</p>
        <div className="mt-6 flex grow flex-col gap-2">
          {likes.map(({ name }, i) => {
            const on = picked.includes(i)
            return (
              <label key={name} className="flex min-h-14 grow items-center justify-between gap-4 rounded-md bg-white px-4 font-medium transition-colors hover:bg-line has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
                <input type="checkbox" checked={on} onChange={() => flip(i)} className="sr-only" />
                {name}
                <span aria-hidden="true" className={clsx('grid size-6 shrink-0 place-items-center rounded-sm border', on ? 'border-fox bg-fox' : 'border-edge')}>{on && <Check size={16} strokeWidth={2.5} />}</span>
              </label>
            )
          })}
        </div>
      </fieldset>
      <div className="night flex flex-col justify-between gap-12 rounded-xl p-6 lg:p-10">
        <div>
          <p className="text-soft">Your note</p>
          <p aria-live="polite" className="mt-5 text-head lg:text-title">{note}<span aria-hidden="true" className="ml-2 inline-block h-[0.85em] w-[3px] translate-y-[0.1em] bg-fox" /></p>
        </div>
        <div>
          <GetStarted light href={`/contact/?about=/careers&problem=${encodeURIComponent(`${note} `)}`}>Finish it and say hello</GetStarted>
          <p className="mt-4 max-w-[46ch] text-[0.9375rem] text-soft">Opens the contact form with these lines filled in. You can change all of it.</p>
        </div>
      </div>
    </div>
  )
}
