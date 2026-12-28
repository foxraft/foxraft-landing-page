'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import type { ReactNode } from 'react'
import { ProductMark } from '@/components/brand/product-mark'
import { PlantStory } from '@/components/sections/industries/plant-story'
import { RouteStory } from '@/components/sections/industries/route-story'
import { WardStory } from '@/components/sections/industries/ward-story'
import { WorkedExample } from '@/components/sections/industries/worked-example'
import { ButtonLink } from '@/components/ui/button'
import { Note } from '@/components/ui/note'
import { industries } from '@/data/industries'
import { stages } from '@/data/northstar'
import { products } from '@/data/products'
import { beds, plant, port, type Story } from '@/data/stories'
import type { Industry } from '@/types'

/** These three have a story of their own, with a drawing, in place of the worked example. */
const stories: Partial<Record<Industry['id'], { story: Story; Full: () => ReactNode }>> = {
  manufacturing: { story: plant, Full: PlantStory },
  logistics: { story: port, Full: RouteStory },
  healthcare: { story: beds, Full: WardStory },
}

export function IndustryExplorerFromUrl() {
  const asked = useSearchParams().get('industry')
  const found = industries.find((industry) => industry.id === asked)
  return <IndustryExplorer active={found?.id} onChoose={(id) => window.history.replaceState(null, '', `?industry=${id}`)} />
}

/** The address holds the choice, so any industry can be linked to. */
export function IndustryExplorer({ active = industries[0]!.id, onChoose }: { active?: Industry['id']; onChoose?: (id: Industry['id']) => void }) {
  const industry = industries.find((entry) => entry.id === active)!
  const told = stories[industry.id]

  return (
    <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12 lg:items-start">
      <div role="radiogroup" aria-label="Industry" className="flex flex-wrap gap-2 lg:sticky lg:top-24 lg:col-span-4 lg:block lg:mr-8 lg:border-t lg:border-line">
        {industries.map((entry) => {
          const on = entry.id === active
          return (
            <label key={entry.id} className={clsx('group flex min-h-11 items-center justify-between gap-4 border px-3.5 py-2 leading-tight transition-colors has-focus-visible:outline-2 has-focus-visible:outline-fox max-lg:text-[0.9375rem] lg:min-h-14 lg:border-0 lg:border-b lg:border-line lg:px-0 lg:text-sub', on ? 'font-medium text-ink max-lg:border-fox' : 'text-soft hover:text-ink max-lg:border-edge')}>
              <input type="radio" name="industry" className="sr-only" checked={on} onChange={() => onChoose?.(entry.id)} />
              {entry.name}
              <span aria-hidden="true" className={clsx('size-3 shrink-0 transition duration-300 max-lg:hidden', on ? 'bg-fox' : 'scale-75 bg-edge group-hover:bg-ink')} />
            </label>
          )
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.article key={industry.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="min-w-0 lg:col-span-8">
          <h2 className="max-w-[20ch] text-title">{industry.headline}</h2>
          <p className="mt-6 max-w-[58ch] text-lead text-soft">{industry.summary}</p>

          <div className="mt-12">{told ? <told.Full /> : <WorkedExample example={industry.example} />}</div>
          <p className="mt-6 max-w-[62ch] text-[1.0625rem] leading-relaxed"><span className="font-medium">Where we’d draw the line. </span><span className="text-soft">{industry.care}</span></p>

          <h3 className="mt-14 text-head">{told ? 'What each product would do' : 'What the other two would do'}</h3>
          <ul className="mt-5 border-t border-line">
            {products.filter(({ id }) => told || id !== industry.example.product).map(({ id, name }) => (
              <li key={id} className="border-b border-line">
                <Link href={`/products/${id}`} className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[13rem_1fr]">
                  <span className="flex items-center gap-3 self-start font-medium"><ProductMark id={id} className="size-5" /><span className="decoration-fox decoration-2 underline-offset-4 group-hover:underline">{name}</span><span className="font-normal text-soft">{stages.find((stage) => stage.id === id)!.verb}</span></span>
                  <span className="text-[1.0625rem] text-soft">{told ? told.story.roles[id] : industry.others[id]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Note status="engagement" className="mt-6">Invented examples. We don’t have customers or proven deployments to show in this industry yet.</Note>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href={`/contact/?industry=${industry.id}`}>Start a conversation</ButtonLink>
            <Link href={`/products/${industry.example.product}`} className="textlink inline-flex min-h-11 items-center">More about {products.find(({ id }) => id === industry.example.product)!.name}</Link>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  )
}
