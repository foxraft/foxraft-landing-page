'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { Tag } from '@/components/ui/note'
import { Segmented } from '@/components/ui/segmented'
import { caseStudies } from '@/data/case-studies'
import { industryById } from '@/data/industries'
import { uncap } from '@/lib/format'

type Side = 'before' | 'after'

export function CaseStudies() {
  const [active, setActive] = useState(0)
  const [side, setSide] = useState<Side>('after')
  const study = caseStudies[active]!

  return (
    <section className="border-t border-line bg-paper">
      <div className="shell band">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 className="text-title lg:col-span-7">What a good outcome would look like</h2>
          <p className="max-w-[46ch] text-lead text-soft lg:col-span-5">Three made-up companies with very real problems. We’re early, so these are scenarios. We’ll publish real ones when we’ve earned them.</p>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-[22rem_minmax(0,1fr)]">
          <div className="flex flex-col gap-2">
            {caseStudies.map((entry, index) => (
              <button
                key={entry.id}
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className={clsx('rounded-lg border p-5 text-left transition-colors lg:flex-1', index === active ? 'border-ink bg-white' : 'border-line bg-transparent hover:border-ink/40')}
              >
                <span className="text-[0.9375rem] text-soft">{industryById(entry.industry).name}</span>
                <span className="mt-1 block font-display text-sub font-medium">{entry.title}</span>
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-line bg-white p-6 lg:p-9">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Tag look="ink">Fictional case study</Tag>
              <Segmented<Side> label="Show the company" value={side} onChange={setSide} options={[{ value: 'before', label: 'Before' }, { value: 'after', label: 'After' }]} />
            </div>
            <p className="mt-6 text-[1.0625rem] text-soft">{study.setting}</p>
            <div className="mt-3 lg:min-h-30">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p key={`${study.id}-${side}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="max-w-[34ch] font-display text-head font-medium lg:max-w-[42ch]">
                  {study[side]}
                </motion.p>
              </AnimatePresence>
            </div>
            <dl className="mt-8 grid gap-px overflow-hidden border-y border-line bg-line sm:grid-cols-3">
              {study.measures.map((measure) => (
                <div key={measure.label} className="bg-white py-5 sm:px-5 sm:first:pl-0">
                  <dt className="text-[0.9375rem] text-soft">{measure.label}</dt>
                  <dd className="mt-1 overflow-hidden font-display text-[2.25rem] font-medium leading-tight tracking-tight">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={`${study.id}-${side}`}
                        className={clsx('inline-block', side === 'before' && 'text-mute')}
                        initial={{ y: side === 'after' ? 36 : -36, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: side === 'after' ? -36 : 36, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                      >
                        {measure[side]}
                      </motion.span>
                    </AnimatePresence>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
              <p className="flex items-center gap-3">
                <FoxHead className="h-4 w-auto fill-fox" />
                <span><span className="text-soft">They’d pay for: </span>{uncap(study.paidFor)}</span>
              </p>
              <Link href={`/solutions/${study.solution}`} className="textlink">See the solution</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
