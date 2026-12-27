'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { Stack } from '@/components/drawing/stack'
import { Section } from '@/components/ui/section'
import { problems } from '@/data/problems'
import { solutionBySlug } from '@/data/solutions'
import { useSteady } from '@/lib/use-steady'

/** Six complaints, in the words people use. Each opens the system that would answer it. */
export function Diagnosis() {
  const [open, setOpen] = useState(problems[0]!.id)
  const hold = useSteady(open)
  return (
    <Section titled="diagnosis-title" className="[&>.shell]:pt-0! lg:[&>.shell]:pt-0!">
      <h2 id="diagnosis-title" className="sr-only">Which of these do you recognize?</h2>
      <ul>
        {problems.map((entry) => {
          const on = entry.id === open
          return (
            <li key={entry.id} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`problem-${entry.id}`}
                  onClick={(event) => {
                    hold(event.currentTarget)
                    setOpen(entry.id)
                  }}
                  className={clsx('group flex w-full items-baseline justify-between gap-6 py-6 text-left text-title transition-colors duration-200 lg:py-7', on ? 'text-ink' : 'text-soft hover:text-ink')}
                >
                  {entry.problem}
                  <span aria-hidden="true" className={clsx('size-3 shrink-0 -translate-y-1 transition duration-300 lg:size-4', on ? 'bg-fox' : 'scale-75 bg-line group-hover:bg-soft')} />
                </button>
              </h3>
              <div id={`problem-${entry.id}`} hidden={!on}>
                {on && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="grid gap-x-8 gap-y-10 pb-12 pt-2 md:grid-cols-2 lg:grid-cols-12 lg:pb-16 lg:pt-6">
                    <div className="lg:col-span-3">
                      <p className="text-soft">You may recognize it by</p>
                      <ul className="mt-4 space-y-3 text-[1.0625rem] leading-snug">
                        {entry.signs.map((sign) => <li key={sign}>{sign}</li>)}
                      </ul>
                    </div>
                    <div className="border-l-2 border-fox pl-6 lg:col-span-5 lg:pl-8">
                      <p className="text-soft">What we’d build</p>
                      <p className="mt-3 text-head font-medium">{entry.solution}</p>
                      <p className="mt-4 max-w-[46ch] text-lead text-soft">{entry.text}</p>
                      <ul className="mt-6 max-w-md border-t border-line">
                        {entry.builds.map((item) => <li key={item} className="border-b border-line py-3">{item}</li>)}
                      </ul>
                      <p className="mt-7 text-soft">Smaller places to start</p>
                      <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-3">
                        {entry.starts.map((slug) => <li key={slug}><Link href={`/solutions/${slug}`} className="textlink">{solutionBySlug(slug)!.name}</Link></li>)}
                      </ul>
                    </div>
                    <div className="md:col-span-2 lg:col-span-4">
                      <Stack parts={entry.parts} className="mx-auto w-full max-w-[22rem] lg:-mt-4" />
                    </div>
                  </motion.div>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
