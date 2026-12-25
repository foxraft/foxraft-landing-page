import clsx from 'clsx'
import { Check as Tick, Minus, Plus, X } from 'lucide-react'
import type { Job } from '@/content/jobs'
import { useJobInBrief } from '@/lib/use-job'
import { Button, ButtonLink } from './button'

const groups = [
  ['It counts when', 'counts', Tick],
  ['It doesn’t count when', 'not', X],
  ['To start, we’d need', 'need', Minus],
] as const

export function JobDetails({ job, className }: { job: Job; className?: string }) {
  const { added, add } = useJobInBrief(job)
  return (
    <div className={className}>
      <p className="text-big font-semibold">{job.one}</p>
      <div className="mt-8 space-y-6">
        {groups.map(([title, key, Icon]) => (
          <div key={key}>
            <h3 className="font-semibold">{title}</h3>
            <ul className="mt-2 space-y-1.5">
              {job[key].map((line) => (
                <li key={line} className="grid grid-cols-[1.25rem_1fr] gap-3">
                  <Icon className={clsx('mt-1 size-4.5', key === 'counts' && 'text-accent')} strokeWidth={3} aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-9">
        {added ? <ButtonLink href="/contact.html" size="lg">In your brief. Finish it</ButtonLink> : (
          <Button size="lg" onClick={add}><Plus className="size-5" aria-hidden="true" /> Use this in my brief</Button>
        )}
      </div>
    </div>
  )
}
