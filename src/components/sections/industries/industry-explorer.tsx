'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Handover } from '@/components/drawing/handover'
import { Live } from '@/components/drawing/live'
import { ButtonLink } from '@/components/ui/button'
import { Note } from '@/components/ui/note'
import { industries } from '@/data/industries'
import { solutions } from '@/data/solutions'
import type { Industry, Solution } from '@/types'

export function IndustryExplorerFromUrl() {
  const asked = useSearchParams().get('industry')
  const found = industries.find((industry) => industry.id === asked)
  return <IndustryExplorer active={found?.id} onChoose={(id) => window.history.replaceState(null, '', `?industry=${id}`)} />
}

/** The address holds the choice, so any industry can be linked to. */
export function IndustryExplorer({ active = industries[0]!.id, onChoose }: { active?: Industry['id']; onChoose?: (id: Industry['id']) => void }) {
  const industry = industries.find((entry) => entry.id === active)!
  // Solutions with a use case from this industry come first.
  const caseFor = (solution: Solution) => solution.useCases.find((entry) => entry.industry === active)?.text
  const matched = solutions.filter((solution) => solution.industries.includes(active)).sort((a, b) => Number(!!caseFor(b)) - Number(!!caseFor(a)) || b.weight - a.weight)

  return (
    <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12 lg:items-start">
      <div role="radiogroup" aria-label="Industry" className="flex flex-wrap gap-2 lg:sticky lg:top-24 lg:col-span-4 lg:block lg:border-t lg:border-line lg:pr-8">
        {industries.map((entry) => {
          const on = entry.id === active
          return (
            <label key={entry.id} className={clsx('group flex min-h-11 items-center justify-between gap-4 border px-3.5 py-2 leading-tight transition-colors has-focus-visible:outline-2 has-focus-visible:outline-fox max-lg:text-[0.9375rem] lg:min-h-14 lg:border-0 lg:border-b lg:border-line lg:px-0 lg:text-sub', on ? 'font-medium text-ink max-lg:border-fox' : 'border-line text-soft hover:text-ink')}>
              <input type="radio" name="industry" className="sr-only" checked={on} onChange={() => onChoose?.(entry.id)} />
              {entry.name}
              <span aria-hidden="true" className={clsx('size-3 shrink-0 transition duration-300 max-lg:hidden', on ? 'bg-fox' : 'scale-75 bg-line group-hover:bg-soft')} />
            </label>
          )
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.article key={industry.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="min-w-0 lg:col-span-8">
          <h2 className="max-w-[20ch] text-title">{industry.headline}</h2>
          <p className="mt-6 max-w-[58ch] text-lead text-soft">{industry.summary}</p>

          <Live className="mt-12 border border-line bg-paper p-5 sm:p-8">
            <h3 className="mb-6 text-sub md:mb-2">{industry.example.name}, and who holds each step</h3>
            <Handover steps={industry.example.steps} />
          </Live>
          <p className="mt-5 max-w-[62ch] text-[1.0625rem] leading-relaxed"><span className="font-medium">Where we’d be careful. </span><span className="text-soft">{industry.care}</span></p>

          <div className="mt-14 hidden grid-cols-2 gap-8 pb-3 text-soft sm:grid" aria-hidden="true"><p>What gets in the way</p><p>What we’d aim for</p></div>
          <ul className="border-t border-line max-sm:mt-12">
            {industry.pressures.map((pressure) => (
              <li key={pressure.problem} className="grid gap-x-8 gap-y-2 border-b border-line py-5 text-lead sm:grid-cols-2">
                <p className="text-soft">{pressure.problem}</p>
                <p>{pressure.result}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 text-head">Smaller places to start</h3>
          <ul className="mt-5 border-t border-line">
            {matched.slice(0, 4).map((solution) => (
              <li key={solution.slug} className="border-b border-line">
                <Link href={`/solutions/${solution.slug}`} className="group grid gap-x-8 gap-y-1 py-4 sm:grid-cols-2">
                  <span className="font-medium decoration-fox decoration-2 underline-offset-4 group-hover:underline">{solution.name}</span>
                  <span className="text-soft">{caseFor(solution) ?? solution.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Note status="engagement" className="mt-6">Invented examples. We don’t have customers or proven deployments to show in this industry yet.</Note>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href={`/contact/?industry=${industry.id}`}>Talk about your organization</ButtonLink>
            <Link href={`/solutions/?industry=${industry.id}#start`} className="textlink">See all {matched.length} matching solutions</Link>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  )
}
