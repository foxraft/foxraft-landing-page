'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { FoxHead } from '@/components/brand/logo'
import { ButtonLink } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { industries } from '@/data/industries'
import { solutions } from '@/data/solutions'
import { priceLine } from '@/lib/pricing'
import type { Industry } from '@/types'

export function IndustryExplorerFromUrl() {
  const asked = useSearchParams().get('industry')
  const found = industries.find((industry) => industry.id === asked)
  return <IndustryExplorer active={found?.id} onChoose={(id) => window.history.replaceState(null, '', `?industry=${id}`)} />
}

/** The address holds the choice, so any industry can be linked to. */
export function IndustryExplorer({ active = industries[0]!.id, onChoose }: { active?: Industry['id']; onChoose?: (id: Industry['id']) => void }) {
  const industry = industries.find((entry) => entry.id === active)!
  const matched = solutions.filter((solution) => solution.industries.includes(active)).sort((a, b) => b.weight - a.weight)

  return (
    <div className="grid gap-8 lg:grid-cols-[21rem_minmax(0,1fr)] lg:items-start lg:gap-12">
      <div role="radiogroup" aria-label="Industry" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:sticky lg:top-24 lg:grid-cols-1 lg:gap-0">
        {industries.map((entry) => {
          const on = entry.id === active
          return (
            <label key={entry.id} className={clsx('relative flex items-center gap-3.5 px-4 py-3.5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ink max-lg:rounded-md max-lg:border lg:min-h-15 lg:border-b lg:border-line', on ? 'font-medium max-lg:border-fox' : 'text-soft hover:text-ink max-lg:border-line')}>
              <input type="radio" name="industry" className="sr-only" checked={on} onChange={() => onChoose?.(entry.id)} />
              {on && <motion.span layoutId="industry-active" className="absolute inset-0 rounded-md bg-fox" transition={{ type: 'spring', bounce: 0.1, duration: 0.45 }} />}
              <Icon name={entry.icon} className="relative shrink-0 max-sm:hidden" />
              <span className="relative text-[0.9375rem] leading-tight max-sm:[word-break:keep-all] lg:font-display lg:text-sub">{entry.name}</span>
            </label>
          )
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.article key={industry.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="min-w-0 rounded-lg border border-line bg-white p-6 lg:p-10">
          <h2 className="max-w-[20ch] text-[clamp(1.7rem,1.3rem+1.4vw,2.4rem)] leading-[1.05] tracking-[-0.035em]">{industry.headline}</h2>
          <p className="mt-5 max-w-[60ch] text-lead text-soft">{industry.summary}</p>

          <div className="mt-10">
            <div className="hidden grid-cols-2 gap-10 pb-3 text-[0.9375rem] text-soft sm:grid" aria-hidden="true"><p>What gets in the way</p><p className="pl-9">What we’d aim to deliver</p></div>
            <ul className="border-t border-ink/15">
              {industry.pressures.map((pressure) => (
                <li key={pressure.problem} className="grid gap-x-10 gap-y-2 border-b border-ink/15 py-4 text-[1.0625rem] sm:grid-cols-2">
                  <p className="text-soft">{pressure.problem}</p>
                  <p className="flex items-baseline gap-3.5 font-medium"><FoxHead className="h-3.5 w-auto translate-y-0.5 fill-fox" />{pressure.result}</p>
                </li>
              ))}
            </ul>
          </div>

          <h3 className="mt-10 text-head">Where we’d start</h3>
          <ul className="mt-5 grid gap-2.5 md:grid-cols-2">
            {matched.slice(0, 4).map((solution) => (
              <li key={solution.slug}>
                <Link href={`/solutions/${solution.slug}`} className="block h-full rounded-md border border-line bg-paper p-4 transition-colors hover:border-ink">
                  <span className="block font-medium">{solution.name}</span>
                  <span className="mt-0.5 block text-[0.9375rem] text-soft">{priceLine(solution.pricing)}, for example</span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-[62ch] border-t border-ink/15 pt-6 text-[1.0625rem]"><span className="font-medium">Where we’d be careful. </span><span className="text-soft">{industry.care}</span></p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={`/contact/?industry=${industry.id}`}>Talk about your business</ButtonLink>
            <Link href={`/solutions/?industry=${industry.id}`} className="textlink">See all {matched.length} matching solutions</Link>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  )
}
