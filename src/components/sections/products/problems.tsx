'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { Stack } from '@/components/drawing/stack'
import { Section, SectionHead } from '@/components/ui/section'
import { problems } from '@/data/problems'
import { productById } from '@/data/products'
import { useSteady } from '@/lib/use-steady'

/** Six complaints, in the words people use. Each opens the system that would answer it. */
export function Problems() {
  const [open, setOpen] = useState(problems[0]!.id)
  const hold = useSteady(open)
  return (
    <Section id="problems" titled="problems-title" deck>
      <SectionHead id="problems-title" title="Or start with the problem"><p>Select the sentence you’ve said out loud, and see what we’d build to end it.</p></SectionHead>
      <ul className="mt-12 border-t border-line lg:mt-16">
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
                      <p className="mt-7 text-soft">Products it would use</p>
                      <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-3">
                        {entry.products.map((id) => <li key={id}><Link href={`/products/${id}`} className="textlink">{productById(id).name}</Link></li>)}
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
