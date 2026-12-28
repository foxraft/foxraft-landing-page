import clsx from 'clsx'
import { agents, northstar } from '@/data/northstar'
import type { BeatId } from './den-flow'
import type { Run } from './den-run'

export interface Entry { id: string; time?: string; /** What the line records. */ label: string; /** Empty until it happens. */ value?: string }

/** Every line of the audit record, filled in or not. Its times are the simulated ones from the event feed. */
export function recordOf({ plan, steps, has, time }: Run) {
  const line = (id: BeatId, label: string, value: string): Entry => ({ id: `${id} ${label}`, label, ...(has(id) && { time: time(id), value }) })
  return {
    decision: [line('start', 'Selected decision', plan.name)],
    approval: [
      line('ask', 'Approving role', northstar.approver),
      has('ask') && !has('approve') ? { id: 'approve status', label: 'Approval status', value: 'Requested' } : line('approve', 'Approval status', 'Approved'),
    ],
    gate: [line('go', 'Execution', 'Started')],
    steps: steps.map(({ agent, result }) => [line(agent, agents.find(({ id }) => id === agent)!.name, result)]),
    end: [line('end', 'Execution', 'Finished, 5 of 5 done')],
  }
}

/** A few lines of the record. An empty line shows as a rule to be written on. */
export function Lines({ entries, bare, className }: { entries: Entry[]; /** Shows only the value, where the row already says what it is. */ bare?: boolean; className?: string }) {
  return (
    <dl className={clsx('text-sm', className)}>
      {entries.map(({ id, time, label, value }) => (
        <div key={id} className="grid grid-cols-[2.75rem_minmax(0,1fr)]">
          <dt className={clsx('col-start-2 text-soft', bare && 'sr-only')}>{label}</dt>
          <dd className="col-span-2 grid grid-cols-subgrid items-baseline">
            <span className="tabular-nums text-soft">{time}</span>
            {value ? <span>{value}</span> : <span className="h-5"><span aria-hidden="true" className="mt-2.5 block h-px w-8 bg-edge" /><span className="sr-only">Empty</span></span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}
