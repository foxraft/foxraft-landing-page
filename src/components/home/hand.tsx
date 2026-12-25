import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { JobDetails } from '@/components/job-details'
import { Mark } from '@/components/mark'
import { Section } from '@/components/section'
import { jobById, jobs } from '@/content/jobs'
import { Link } from '@/lib/router'

const shown = ['invoices', 'support', 'leads', 'listings', 'orders', 'contracts', 'expenses', 'accounts'].map(jobById)

export function Hand() {
  const [active, setActive] = useState(shown[0]!)
  return (
    <Section tone="white" className="lg:grid lg:grid-cols-[7fr_5fr]" aria-labelledby="hand-title">
      <div className="py-section pl-gutter max-lg:pr-gutter">
        <h2 id="hand-title" className="text-title">What could you hand over?</h2>
        <ul className="mt-12 border-b border-line">
          {shown.map((job) => {
            const on = job.id === active.id
            return (
              <li key={job.id} className="border-t border-line">
                <button
                  type="button" aria-expanded={on} onClick={() => setActive(job)}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(job)}
                  className={clsx('flex w-full items-center justify-between gap-4 py-4 text-left text-big font-semibold transition-[padding,background-color,color] duration-300 ease-out', on ? 'bg-black px-5 text-white lg:pr-8 lg:pl-6' : 'pr-5')}
                >
                  {job.name}
                  <Mark done={on} className={clsx('w-9 transition-opacity', on ? '[--head:#ff6a2b]' : 'opacity-15')} />
                </button>
                {on && <div data-tone="black" className="bg-bg px-5 pt-3 pb-8 text-fg lg:hidden"><JobDetails job={job} /></div>}
              </li>
            )
          })}
        </ul>
        <p className="mt-8 text-lead">
          There are {jobs.length} of these on the services page, and yours doesn’t have to be one of them.{' '}
          <Link href="/services.html#jobs" className="link font-medium">See them all</Link>
        </p>
      </div>
      <div data-tone="black" className="hidden bg-bg text-fg lg:block">
        <div className="sticky top-16 px-12 py-20 xl:px-16">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.16 }}>
              <JobDetails job={active} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
