'use client'

import clsx from 'clsx'
import { ChevronDown, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { SolutionCard } from '@/components/cards/solution-card'
import { Button, ButtonLink } from '@/components/ui/button'
import { Note } from '@/components/ui/note'
import { Segmented } from '@/components/ui/segmented'
import { solutions } from '@/data/solutions'
import { countFor, emptySelection, filterGroups, findSolutions, selectionFrom, type FilterKey, type Selection, type SortKey } from '@/lib/solution-filter'

type View = 'grid' | 'list'

const sorts: { value: SortKey; label: string }[] = [
  { value: 'suggested', label: 'Suggested' },
  { value: 'name', label: 'Name' },
  { value: 'category', label: 'Category' },
]

/** Reads the address once it's known. Until then the page shows every solution. */
export function SolutionExplorer() {
  const params = useSearchParams()
  return <Explorer params={params.toString()} />
}

export function Explorer({ params = '' }: { params?: string }) {
  const [initial] = useState(() => new URLSearchParams(params))
  const [query, setQuery] = useState(initial.get('q') ?? '')
  const [selection, setSelection] = useState<Selection>(() => selectionFrom(initial))
  const [sort, setSort] = useState<SortKey>(sorts.find((s) => s.value === initial.get('sort'))?.value ?? 'suggested')
  const [view, setView] = useState<View>(initial.get('view') === 'grid' ? 'grid' : 'list')
  const [showFilters, setShowFilters] = useState(false)

  const results = useMemo(() => findSolutions(query, selection, sort), [query, selection, sort])
  const [all, setAll] = useState(false)
  // Half the list to begin with. Any search or filter shows everything it finds.
  const short = !all && results.length === solutions.length
  const listed = short ? results.slice(0, 6) : results
  const chosen = filterGroups.flatMap((group) => group.options.filter((option) => selection[group.key].includes(option.value)).map((option) => ({ ...option, key: group.key })))

  // Keep the address in step, so a filtered list can be shared or reloaded.
  useEffect(() => {
    const timer = setTimeout(() => {
      const next = new URLSearchParams()
      if (query.trim()) next.set('q', query.trim())
      for (const { key } of filterGroups) if (selection[key].length) next.set(key, selection[key].join(','))
      if (sort !== 'suggested') next.set('sort', sort)
      if (view !== 'list') next.set('view', view)
      const search = next.toString().replaceAll('%2C', ',')
      if (search !== window.location.search.slice(1)) window.history.replaceState(null, '', search ? `?${search}${window.location.hash}` : window.location.pathname + window.location.hash)
    }, 250)
    return () => clearTimeout(timer)
  }, [query, selection, sort, view])

  const toggle = (key: FilterKey, value: string) =>
    setSelection((now) => ({ ...now, [key]: now[key].includes(value) ? now[key].filter((entry) => entry !== value) : [...now[key], value] }))
  const clear = () => {
    setQuery('')
    setSelection(emptySelection)
  }

  return (
    <div>
      <div className="sticky top-18 z-20 -mx-2 flex flex-wrap items-center gap-3 border-b border-line bg-night px-2 py-4 lg:static lg:flex-nowrap">
        <label className="flex min-h-12 min-w-0 flex-1 basis-full items-center gap-3 rounded-md border border-edge bg-white px-4 focus-within:border-ink focus-within:outline-1 focus-within:outline-ink sm:basis-64">
          <Search size={19} aria-hidden="true" className="shrink-0" />
          <span className="sr-only">Search solutions</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by problem, tool or industry" className="min-w-0 flex-1 bg-transparent text-[1.0625rem] outline-none placeholder:text-soft [&::-webkit-search-cancel-button]:hidden" />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="-mr-2 grid size-9 place-items-center rounded-sm hover:bg-paper">
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </label>
        <Button look="secondary" className="lg:hidden" aria-expanded={showFilters} aria-controls="filters" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal size={18} aria-hidden="true" /> Filters{chosen.length > 0 && ` (${chosen.length})`}
        </Button>
        <label className="relative flex min-h-12 flex-1 items-center rounded-md border border-edge pl-4 focus-within:border-ink sm:flex-none">
          <span className="whitespace-nowrap text-soft max-sm:sr-only">Sort by</span>
          <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)} className="min-h-11 flex-1 cursor-pointer appearance-none bg-transparent pl-2 pr-11 font-medium outline-none max-sm:pl-0">
            {sorts.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
          <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4" />
        </label>
        <Segmented<View>
          label="Layout"
          className="max-sm:hidden"
          value={view}
          onChange={setView}
          options={[
            { value: 'list', label: <List size={19} aria-hidden="true" />, name: 'List' },
            { value: 'grid', label: <LayoutGrid size={19} aria-hidden="true" />, name: 'Grid' },
          ]}
        />
      </div>

      <div className="mt-6 grid gap-x-12 gap-y-6 lg:mt-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <div id="filters" className={clsx('space-y-8 max-lg:rounded-lg max-lg:border max-lg:border-line max-lg:bg-paper max-lg:p-5', !showFilters && 'max-lg:hidden')}>
          {filterGroups.map((group) => (
            <fieldset key={group.key}>
              <legend className="font-display text-sub font-medium">{group.label}</legend>
              <div className="mt-2">
                {group.options.map((option) => {
                  const on = selection[group.key].includes(option.value)
                  const total = countFor(query, selection, group.key, option.value)
                  return (
                    <label key={option.value} className={clsx('group flex min-h-10 items-center gap-3 rounded-sm text-[0.9375rem] has-focus-visible:outline-2 has-focus-visible:outline-ink', !total && !on && 'text-soft')}>
                      <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(group.key, option.value)} />
                      <span className={clsx('grid size-5 shrink-0 place-items-center rounded-sm border transition-colors', on ? 'border-fox bg-fox' : 'border-edge bg-white group-hover:border-ink')}>
                        {on && <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true"><path d="M2 6.5 4.8 9 10 3.2" fill="none" stroke="currentColor" strokeWidth="2" /></svg>}
                      </span>
                      <span className="flex-1">{option.label}</span>
                      <span className="tabular-nums text-soft">{total}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div>
          <div className="flex min-h-10 flex-wrap items-center gap-2">
            <p role="status" className="mr-2 font-medium">
              {short ? `Showing ${listed.length} of ${solutions.length} solutions` : results.length === solutions.length ? `All ${solutions.length} solutions` : `${results.length} of ${solutions.length} solutions`}
            </p>
            {chosen.map((option) => (
              <button key={option.key + option.value} type="button" aria-label={`Remove ${option.label}`} onClick={() => toggle(option.key, option.value)} className="flex min-h-9 items-center gap-1.5 rounded-sm bg-paper pl-3 pr-2 text-[0.9375rem] ring-1 ring-inset ring-ink/15 hover:ring-ink">
                {option.label} <X size={15} aria-hidden="true" />
              </button>
            ))}
            {(chosen.length > 0 || query) && <button type="button" onClick={clear} className="textlink min-h-9 px-2 text-[0.9375rem]">Clear all</button>}
          </div>

          {results.length ? (
            <motion.ul layout="position" className={clsx('mt-5', view === 'grid' ? 'grid gap-4 md:grid-cols-2' : 'border-b border-ink/15')}>
              <AnimatePresence mode="popLayout" initial={false}>
                {listed.map((solution) => (
                  <motion.li key={solution.slug} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                    <SolutionCard solution={solution} layout={view} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : (
            <div className="mt-5 rounded-lg border border-dashed border-ink/25 bg-paper px-6 py-14 text-center lg:py-20">
              <h3 className="text-head">Nothing here matches that yet</h3>
              <p className="mx-auto mt-3 max-w-[46ch] text-lead text-soft">This list isn’t the limit of what we’d take on. Tell us about the problem, or loosen the filters.</p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <ButtonLink href={query.trim() ? `/contact/?problem=${encodeURIComponent(query.trim())}` : '/contact'}>Describe the problem</ButtonLink>
                <Button look="secondary" onClick={clear}>Clear the filters</Button>
              </div>
            </div>
          )}
          {short && <Button look="secondary" className="mt-6" onClick={() => setAll(true)}>Show all {solutions.length} solutions</Button>}
          <Note status="engagement" className="mt-8">These are proposals, not finished products. Each would be designed for one organization, with scope and cost agreed first.</Note>
        </div>
      </div>
    </div>
  )
}
