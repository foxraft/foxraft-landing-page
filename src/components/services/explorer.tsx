import clsx from 'clsx'
import { Search, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Dialog } from 'radix-ui'
import { useEffect, useState } from 'react'
import { JobDetails } from '@/components/job-details'
import { Mark } from '@/components/mark'
import { Section, Wrap } from '@/components/section'
import { jobs, teams, type Job, type Team } from '@/content/jobs'
import { useBrief } from '@/lib/brief'
import { searchJobs } from '@/lib/match'
import { Link, useRouter } from '@/lib/router'

export function Explorer() {
  const brief = useBrief()
  const { hash, visit } = useRouter()
  const [team, setTeam] = useState<Team | null>(null)
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState<Job | null>(null)
  // Links such as /services.html#job-invoices open that job.
  useEffect(() => {
    const linked = jobs.find((job) => hash === `#job-${job.id}`)
    if (linked) setOpen(linked)
  }, [hash, visit])

  const found = searchJobs(search, team ? jobs.filter((job) => job.team === team) : jobs)

  return (
    <Section tone="black" id="jobs" className="py-section" aria-labelledby="jobs-title">
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <h2 id="jobs-title" className="max-w-[12em] text-title">{jobs.length} jobs, and what done means for each</h2>
          <label className="flex w-full max-w-md items-center gap-4 border-b-2 border-fg focus-within:border-fox">
            <Search className="size-6 shrink-0" aria-hidden="true" />
            <span className="sr-only">Search the jobs</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search: refunds, contracts, data entry" autoComplete="off" className="h-15 w-full min-w-0 bg-transparent text-lead outline-none" />
            {search && <button type="button" aria-label="Clear" onClick={() => setSearch('')} className="grid size-11 shrink-0 place-items-center hover:bg-fg hover:text-bg"><X aria-hidden="true" /></button>}
          </label>
        </div>

        <div role="group" aria-label="Filter by team" className="mt-10 flex flex-wrap gap-2.5">
          {[null, ...teams].map((name) => {
            const on = team === name
            return (
              <button
                key={name ?? 'all'} type="button" aria-pressed={on} onClick={() => setTeam(name)}
                className={clsx('min-h-11 px-5 font-medium transition-colors', on ? 'bg-fox text-black' : 'shadow-[inset_0_0_0_1px_var(--line)] hover:bg-tint')}
              >
                {name ?? 'All teams'}
              </button>
            )
          })}
        </div>

        <p role="status" className="sr-only">{found.length} jobs shown</p>
        {found.length > 0 ? (
          <ul className="mt-6 grid border-t border-l border-line sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {found.map((job) => {
                const added = brief.work === job.one
                return (
                  <motion.li key={job.id} id={`job-${job.id}`} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }} className="scroll-mt-6 border-r border-b border-line">
                    <button type="button" aria-haspopup="dialog" onClick={() => setOpen(job)} className="group flex h-full w-full items-start gap-5 p-6 text-left -outline-offset-3 transition-colors duration-200 hover:bg-fox hover:text-black hover:[--head:#fff] hover:[--soft:#000] sm:p-7">
                      <span className="grow">
                        <span className="block text-head font-semibold">{job.name}</span>
                        <span className="mt-2 block text-soft transition-colors duration-200">{job.one}</span>
                      </span>
                      <Mark done={added} className={clsx('mt-1 w-7 transition-opacity group-hover:opacity-100 group-hover:[&>i:last-child]:bg-white', !added && 'opacity-30')} />
                    </button>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>
        ) : (
          <div className="mt-6 border border-line p-8 sm:p-12">
            <p className="text-big font-semibold">Nothing here matches “{search}”.</p>
            <p className="mt-3 max-w-[36em] text-lead text-soft">That doesn’t mean we can’t do it. These are examples. <Link href="/contact.html" className="link text-fg">Describe yours</Link>, or <Link href="/tools.html#fit" className="link text-fg">check if it’s a good fit</Link>.</p>
          </div>
        )}
      </Wrap>

      <Dialog.Root open={open !== null} onOpenChange={(next) => !next && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 transition-opacity duration-300 starting:opacity-0" />
          {open && (
            <Dialog.Content data-tone="white" aria-describedby={undefined} className="fixed inset-x-0 bottom-0 z-50 max-h-[92svh] overflow-y-auto bg-bg text-fg outline-none transition-[translate] duration-400 ease-out starting:translate-y-full sm:inset-x-auto sm:right-0 sm:h-svh sm:max-h-none sm:w-full sm:max-w-140 sm:starting:translate-x-full sm:starting:translate-y-0">
              <div className="sticky top-0 z-10 flex items-center justify-between gap-6 border-b border-line bg-bg py-4 pr-4 pl-6 sm:pl-10">
                <Dialog.Title className="text-head font-semibold">{open.name}</Dialog.Title>
                <Dialog.Close className="grid size-12 shrink-0 place-items-center hover:bg-fg hover:text-bg" aria-label="Close"><X aria-hidden="true" /></Dialog.Close>
              </div>
              <JobDetails job={open} className="px-6 py-9 sm:px-10" />
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </Section>
  )
}
