'use client'

import clsx from 'clsx'
import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { solutions } from '@/data/solutions'
import { toolById, toolCategories, tools } from '@/data/tools'
import { uncap } from '@/lib/format'
import type { ToolCategory, ToolId } from '@/types'

const starters: { name: string; use: ToolId[] }[] = [
  { name: 'Read paperwork', use: ['document-reading', 'rule-checks', 'approval-queue'] },
  { name: 'Answer customers', use: ['language-models', 'semantic-search', 'inbox-connector'] },
  { name: 'Balance the books', use: ['accounting-connector', 'matching', 'anomaly-alerts'] },
]

export function ToolBuilderFromUrl() {
  const asked = useSearchParams().get('use')
  const picked = asked === null ? undefined : (asked.split(',').filter((id) => tools.some((tool) => tool.id === id)) as ToolId[])
  return <ToolBuilder picked={picked} onPick={(ids) => window.history.replaceState(null, '', `?use=${ids.join(',')}`)} />
}

const example: ToolId[] = ['document-reading', 'matching']

/** The address holds the picks, so a combination can be shared. */
export function ToolBuilder({ picked = example, onPick }: { picked?: ToolId[]; onPick?: (ids: ToolId[]) => void }) {
  const setPicked = (ids: ToolId[]) => onPick?.(ids)
  const [category, setCategory] = useState<ToolCategory | 'All'>('All')
  const shown = tools.filter((tool) => category === 'All' || tool.category === category)

  const matches = useMemo(
    () =>
      solutions
        .map((solution) => ({ solution, have: solution.tools.filter((id) => picked.includes(id)), missing: solution.tools.filter((id) => !picked.includes(id)) }))
        .filter((match) => match.have.length)
        .sort((a, b) => b.have.length / b.solution.tools.length - a.have.length / a.solution.tools.length || b.have.length - a.have.length)
        .slice(0, 4),
    [picked],
  )
  const complete = matches.filter((match) => !match.missing.length).length
  const toggle = (id: ToolId) => setPicked(picked.includes(id) ? picked.filter((other) => other !== id) : [...picked, id])

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-start lg:gap-10">
      <div className="min-w-0">
        <div role="group" aria-label="Tool categories" className="flex flex-wrap gap-2">
          {(['All', ...toolCategories] as const).map((name) => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)} className={clsx('min-h-11 rounded-md px-4 text-[0.9375rem] font-medium transition-colors', category === name ? 'bg-ink text-white' : 'ring-1 ring-inset ring-ink/15 hover:ring-ink')}>
              {name}
            </button>
          ))}
        </div>
        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((tool) => {
              const on = picked.includes(tool.id)
              return (
                <motion.li key={tool.id} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  <button type="button" aria-pressed={on} onClick={() => toggle(tool.id)} className={clsx('flex h-full w-full flex-col rounded-lg border p-5 text-left transition-colors', on ? 'border-fox bg-fox' : 'border-line bg-white hover:border-ink/50')}>
                    <span className="flex w-full items-center justify-between">
                      <Icon name={tool.icon} size={22} />
                      <span className={clsx('text-[0.9375rem] font-medium', !on && 'text-soft')}>{on ? 'Added' : 'Add'}</span>
                    </span>
                    <span className="mt-5 font-display text-sub font-medium">{tool.name}</span>
                    <span className={clsx('mt-1 text-[0.9375rem] leading-snug', !on && 'text-soft')}>{tool.does}</span>
                  </button>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>
        {/* On small screens the result is far below the list, so keep a summary in reach. */}
        {matches[0] && (
          <a href="#combination" className="sticky bottom-4 z-20 mr-14 mt-4 flex items-center gap-4 rounded-md bg-ink px-4 py-3 text-white shadow-lift lg:hidden">
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{matches[0].solution.name}</span>
              <span className="mt-1.5 flex gap-1" aria-hidden="true">
                {matches[0].solution.tools.map((id, index) => <span key={id} className={clsx('h-1.5 flex-1 rounded-[2px]', index < matches[0]!.have.length ? 'bg-fox' : 'bg-white/25')} />)}
              </span>
            </span>
            <span className="shrink-0 text-[0.9375rem]">{matches[0].have.length} of {matches[0].solution.tools.length}</span>
          </a>
        )}
      </div>

      <section id="combination" aria-labelledby="build-title" className="rounded-lg border border-ink/20 bg-white lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7.5rem)] lg:overflow-y-auto">
        <div className="p-5 lg:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="build-title" className="text-sub">Your combination</h2>
            {picked.length > 0 && <button type="button" onClick={() => setPicked([])} className="textlink text-[0.9375rem]">Clear</button>}
          </div>
          {picked.length ? (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {picked.map((id) => (
                <li key={id}>
                  <button type="button" onClick={() => toggle(id)} aria-label={`Remove ${toolById(id).name}`} className="flex min-h-9 items-center gap-1.5 rounded-sm bg-fox pl-2.5 pr-2 text-[0.9375rem] font-medium hover:bg-ember">
                    {toolById(id).name} <X size={14} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-4">
              <p className="text-soft">Nothing picked yet. Add tools from the list, or start with one of these.</p>
              <div className="mt-4 flex flex-wrap gap-2">{starters.map((starter) => <Button key={starter.name} look="secondary" className="min-h-11 text-[0.9375rem]" onClick={() => setPicked(starter.use)}>{starter.name}</Button>)}</div>
            </div>
          )}
        </div>
        {matches.length > 0 && (
          <div className="border-t border-line bg-paper p-5 lg:p-6">
            <p role="status" className="font-medium">{complete ? `That’s enough for ${complete === 1 ? 'a full solution' : `${complete} full solutions`}` : 'What it’s closest to'}</p>
            <ul className="mt-3">
              {matches.map(({ solution, have, missing }) => (
                <motion.li key={solution.slug} layout="position" transition={{ duration: 0.3 }} className="border-t border-ink/12 py-3.5">
                  <Link href={`/solutions/${solution.slug}`} className="flex items-center justify-between gap-3 font-medium decoration-fox decoration-2 underline-offset-4 hover:underline">
                    {solution.name}
                    {!missing.length && <FoxHead className="h-4 w-auto fill-fox" />}
                  </Link>
                  <span className="mt-2 flex gap-1" aria-hidden="true">
                    {solution.tools.map((id, index) => <span key={id} className={clsx('h-2 flex-1 rounded-[2px] transition-colors duration-300', index < have.length ? 'bg-fox' : 'bg-ink/12')} />)}
                  </span>
                  {missing.length > 0 && (
                    <button type="button" onClick={() => setPicked([...picked, ...missing])} className="mt-2 text-left text-[0.9375rem] leading-snug text-soft hover:text-ink">
                      <span className="font-medium text-ink underline decoration-ink/30 underline-offset-4">Add {missing.length === 1 ? 'the last one' : `${missing.length} more`}</span>: {missing.map((id) => uncap(toolById(id).name)).join(', ')}
                    </button>
                  )}
                </motion.li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  )
}
