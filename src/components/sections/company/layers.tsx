'use client'

import clsx from 'clsx'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Box } from '@/components/drawing/iso'

/** Top of the stack first, as it reads on the page. */
const layers = [
  { name: 'People', text: 'Access follows a person’s job, and ends with it. Who can see, change or approve something is written down with your security team.', checks: ['Sign-in through your own accounts', 'Roles with the least access that works'] },
  { name: 'Application', text: 'The system can take only the actions it was given. Anything outside them waits for a person.', checks: ['A list of allowed actions', 'A record of what was done, and why'] },
  { name: 'Models', text: 'Each model gets the part of a case it needs, and nothing more. Where it runs is part of the agreement.', checks: ['Your rules on outside providers', 'Tests for leaks and misuse before launch'] },
  { name: 'Data', text: 'We ask for the smallest set that answers the question, and prefer to work where it already lives.', checks: ['Read-only access to begin with', 'Agreed dates for deletion'] },
  { name: 'Infrastructure', text: 'The ground everything stands on: your servers, your cloud account or another environment we choose together.', checks: ['Test and live environments kept apart', 'A way to stop each connection'] },
]

/** A stack of five slabs. Opening a layer in the list slides its slab out of the stack, and pressing a slab opens its layer. */
export function Layers() {
  const [at, setAt] = useState(0)
  return (
    <div className="mt-12 grid gap-x-16 gap-y-8 lg:mt-16 lg:grid-cols-2">
      <div className="grid place-items-center self-start rounded-xl bg-paper p-4 lg:order-2 lg:min-h-[38rem]">
        <svg viewBox="-225 -345 510 475" className="iso iso-paper block w-full max-w-xl" aria-hidden="true">
          {layers.map((_, i) => layers.length - 1 - i).map((i) => {
            const z = (layers.length - 1 - i) * 1.9
            return (
              <g key={i} onClick={() => setAt(i)} className={clsx('cursor-pointer transition-transform duration-500 ease-out', i === at && 'iso-fox')} style={{ transform: i === at ? 'translate(65px, 32.5px)' : 'none' }}>
                <Box x={-4} y={-4} z={z} w={8} d={8} h={0.8} />
              </g>
            )
          })}
        </svg>
      </div>
      <div className="border-t border-line">
        {layers.map(({ name, text, checks }, i) => (
          <details key={name} name="layers" open={i === at} className="group border-b border-line">
            {/* The browser can open these by itself. With scripts, one always stays open to match the drawing. */}
            <summary onClick={(event) => { event.preventDefault(); setAt(i) }} className="flex min-h-18 items-center justify-between gap-6 py-4 text-head font-medium decoration-fox decoration-2 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              <h3>{name}</h3>
              <Plus size={22} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="max-w-[50ch] text-[1.0625rem] leading-relaxed text-soft">{text}</p>
            <ul className="mt-5 space-y-2.5 pb-8">
              {checks.map((check) => <li key={check} className="flex gap-3"><span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-fox" />{check}</li>)}
            </ul>
          </details>
        ))}
      </div>
    </div>
  )
}
