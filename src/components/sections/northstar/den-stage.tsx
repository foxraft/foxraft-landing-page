'use client'

import clsx from 'clsx'
import { Check } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { ProductMark } from '@/components/brand/product-mark'
import { Button } from '@/components/ui/button'
import { Sim } from '@/components/ui/sim'
import { agents, northstar } from '@/data/northstar'
import { Edge, Exit, type EdgeState } from './den-edge'
import { PATIENCE, type Step } from './den-flow'
import { Lines, recordOf } from './den-record'
import { useRun, type Run } from './den-run'

type Status = 'Waiting' | 'Working' | 'Done'

/** Rows of the workflow grid. The connections are laid over the same rows. */
const ROW = { decision: 1, approval: 2, gate: 3, first: 4, end: 9 }

/** Den as a console: a decision, a person's approval, five agents, and a record of all of it. */
export function DenStage() {
  const run = useRun()
  const { steps, has } = run
  const button = useRef<HTMLButtonElement>(null)
  const record = recordOf(run)

  const status = ({ agent, after }: Step): Status =>
    has(agent) ? 'Done' : has('go') && (after === null || has(steps[after]!.agent)) ? 'Working' : 'Waiting'
  const line = (begun: boolean, ended: boolean): EdgeState => (ended ? 'done' : begun ? 'live' : 'idle')

  return (
    <div role="group" aria-label="Den, orchestration console" className="@container border border-line bg-paper">
      <div className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-4 py-2.5 text-[0.9375rem] @xl:px-5">
        <ProductMark id="den" className="size-5" />
        <span className="font-medium">Den</span>
        <span className="text-soft">Orchestration console</span>
        <Sim className="@lg:ml-auto" />
      </div>

      <Controls run={run} button={button} />

      <div className="grid grid-cols-1 [--base:2.25rem] [--drop:0.625rem] [--end:0.75rem] [--in:0.75rem] [--port:1.5rem] [--step:0.875rem] @xl:grid-cols-[10.25rem_minmax(0,1fr)] @xl:[--base:2.75rem] @xl:[--drop:0.75rem] @xl:[--end:2.75rem] @xl:[--in:1rem] @xl:[--port:2.125rem] @xl:[--step:9%] @min-[54rem]:grid-cols-[10.25rem_minmax(0,1fr)_16.5rem] @min-[54rem]:[--step:6%] @4xl:[--step:12%]">
        <div aria-hidden="true" className="contents">
          <Edge from={ROW.decision} to={ROW.approval} parent={null} state={line(has('start'), has('approve'))} />
          {steps.map((step, i) => {
            const { after } = step
            const begun = after === null ? has('go') : has(steps[after]!.agent)
            return <Edge key={step.agent} from={after === null ? ROW.approval : ROW.first + after} to={ROW.first + i} parent={after === null ? null : steps[after]!.depth} child={step.depth} state={line(begun, has(step.agent))} />
          })}
          {steps.map((step, i) => !steps.some(({ after }) => after === i) && <Exit key={step.agent} from={ROW.first + i} to={ROW.end} depth={step.depth} state={line(has(step.agent), has('end'))} />)}
          <Edge from={ROW.end - 1} to={ROW.end} parent={steps.at(-1)!.depth} state={line(has(steps.at(-1)!.agent), has('end'))} className="@xl:hidden" />
        </div>

        <ol aria-label="Workflow" className="contents">
          <Row row={ROW.decision} who="Decision" what="From Bearing" record={<Lines entries={record.decision} />}>
            <Person lit={has('start')}>
              <p className="flex flex-wrap items-baseline justify-between gap-x-4"><span className="font-medium">{run.plan.name}</span><span className="text-sm text-soft">{run.chosen ? 'Chosen in Bearing' : 'Recommended, none chosen'}</span></p>
              <p className="mt-0.5 text-[0.9375rem] leading-snug text-soft">{run.plan.line}</p>
            </Person>
          </Row>

          <Row row={ROW.approval} who="Approval" what={northstar.approver} record={<Lines entries={record.approval} className="space-y-1" />}>
            <Approval run={run} onApprove={() => { run.approve(); button.current?.focus({ preventScroll: true }) }} />
          </Row>

          <Row row={ROW.gate} strip who="Five agents" record={<Lines entries={record.gate} bare />}>
            <div className="relative flex items-center gap-3 pl-[calc(var(--base)+0.5rem)] pr-4 text-sm">
              <span aria-hidden="true" className="absolute left-[calc(var(--in)+var(--drop))] top-1/2 -translate-y-1/2">
                {[-1, 1].map((side) => <span key={side} className={clsx('absolute top-0 h-[3px] w-2.5 -translate-y-1/2 transition-transform duration-500 ease-out', side < 0 ? 'right-0' : 'left-0', has('approve') ? 'bg-ink' : 'bg-fox', has('approve') && (side < 0 ? '-translate-x-1.5' : 'translate-x-1.5'))} />)}
              </span>
              <span className="text-soft">{has('approve') ? 'The gate is open. Agents may act.' : 'No agent acts before a person approves.'}</span>
            </div>
          </Row>

          {steps.map((step, i) => <Lane key={step.agent} step={step} row={ROW.first + i} ready={has('start')} status={status(step)} record={<Lines entries={record.steps[i]!} bare />} />)}

          <Row row={ROW.end} who="Summary" what="Goes back to the manager" record={<Lines entries={record.end} />}>
            <Summary run={run} />
          </Row>
        </ol>
      </div>

      <div className="border-t border-line bg-ground px-4 py-4 @xl:px-5 @min-[54rem]:hidden">
        <RecordTitle />
        <div className="mt-3 grid gap-2 @xl:grid-cols-2 @xl:gap-x-8">
          <Lines entries={[...record.decision, ...record.approval, ...record.gate]} className="space-y-2" />
          <Lines entries={record.steps.flat()} className="space-y-2 @xl:row-span-2" />
          <Lines entries={record.end} />
        </div>
      </div>
    </div>
  )
}

function RecordTitle() {
  return <p className="flex items-baseline justify-between gap-4 text-[0.9375rem]"><span className="font-medium">Audit record</span><span className="text-sm text-soft">Simulated times</span></p>
}

/** The run button, and one line on how far the run has got. Stays in view on a phone. */
function Controls({ run, button }: { run: Run; button: RefObject<HTMLButtonElement | null> }) {
  const { has, steps, still, outcome } = run
  const finished = steps.filter(({ agent }) => has(agent)).length
  const now = run.run === 'done' ? 'Finished, 5 of 5 done'
    : has('go') ? `${finished} of 5 tasks done`
    : has('approve') ? 'Starting the agents'
    : has('ask') ? 'Waiting for approval'
    : has('start') ? 'Setting up the workflow'
    : still ? 'Shows the finished run' : 'Takes about ten seconds'
  const [action, label] = run.run === 'running' ? [run.skip, 'Skip to the end'] : run.run === 'done' ? (still ? [run.clear, 'Clear the run'] : [run.start, 'Run it again']) : [run.start, 'Run simulation']
  return (
    <div className="sticky top-18 z-10 border-b border-line bg-paper @xl:relative @xl:top-0 @min-[54rem]:grid @min-[54rem]:grid-cols-[minmax(0,1fr)_16.5rem]">
      <div className="flex min-h-17 items-center gap-4 px-4 py-2.5 @xl:gap-5 @xl:px-5">
        <span className={clsx('inline-flex shrink-0', run.run === 'idle' && 'nudge')}>
          <Button ref={button} look={run.run === 'running' ? 'line' : 'primary'} onClick={({ detail }) => detail < 2 && action()} className={clsx('@max-xs:px-3 @xs:min-w-40', run.run === 'running' && 'hover:bg-transparent! hover:text-ink!')}>{label}</Button>
        </span>
        <p className="text-[0.9375rem] leading-snug text-soft">{now}</p>
      </div>
      <div className="hidden border-l border-line bg-ground px-4 @min-[54rem]:grid @min-[54rem]:items-center"><RecordTitle /></div>
      <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-fox transition-transform duration-500 ease-out" style={{ transform: `scaleX(${run.run === 'idle' ? 0 : run.progress})` }} />
      <p role="status" className="sr-only">{run.run === 'done' ? `Finished. ${outcome.title}` : has('ask') && !has('approve') ? 'Waiting for approval. Select Approve, or the simulated manager will.' : ''}</p>
    </div>
  )
}

function Row({ row, who, what, strip, record, children }: { row: number; who: string; what?: string; strip?: boolean; record: ReactNode; children: ReactNode }) {
  return (
    <li style={{ gridRow: row }} className={clsx('col-span-full grid grid-cols-subgrid', strip ? 'min-h-10 border-y border-line bg-ground @max-xl:mb-3' : '@max-xl:px-(--in) @max-xl:py-1.5')}>
      <div className={clsx('hidden pl-5 pr-2 @xl:grid', strip ? 'items-center' : 'content-center')}>
        <p className="text-[0.9375rem] font-medium leading-snug">{who}</p>
        {what && <p className="mt-0.5 text-sm leading-snug text-soft">{what}</p>}
      </div>
      <div className={clsx('grid', !strip && '@xl:px-(--in) @xl:py-1.5')}>{children}</div>
      <div className="hidden content-center border-l border-line bg-ground px-4 py-2 @min-[54rem]:grid">{record}</div>
    </li>
  )
}

/** A step that belongs to a person. */
function Person({ lit, children, className }: { lit: boolean; children: ReactNode; className?: string }) {
  return <div className={clsx('relative border bg-ground px-3.5 py-2.5 transition-colors duration-300', lit ? 'border-soft' : 'border-edge', className)}>{children}</div>
}

function Approval({ run, onApprove }: { run: Run; onApprove: () => void }) {
  const { has } = run
  const asking = has('ask') && !has('approve')
  return (
    <Person lit={has('approve')} className={clsx('flex min-h-22 items-center justify-between gap-4 @xl:min-h-18', asking && 'border-fox!')}>
      <div>
        <p className="font-medium">{has('approve') ? 'Approved' : asking ? 'Approve this plan?' : 'Approval checkpoint'}</p>
        <p className={clsx('mt-0.5 text-[0.9375rem] leading-snug text-soft', asking && '@max-xs:hidden')}>{has('approve') ? 'By the plant maintenance manager.' : asking ? 'Select Approve, or wait a moment.' : 'The plan waits here for the plant maintenance manager.'}</p>
      </div>
      {asking && <Button onClick={onApprove}>Approve</Button>}
      {has('approve') && <Check size={22} aria-hidden="true" className="shrink-0" />}
      {asking && <motion.span aria-hidden="true" initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: PATIENCE / 1000, ease: 'linear' }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-fox" />}
    </Person>
  )
}

function Lane({ step, row, ready, status, record }: { step: Step; row: number; /** Loaded into the run, and waiting for its turn. */ ready: boolean; status: Status; record: ReactNode }) {
  const agent = agents.find(({ id }) => id === step.agent)!
  const working = status === 'Working'
  return (
    <li
      style={{ gridRow: row, '--depth': step.depth, '--span': step.standing ? step.depth : 2 } as CSSProperties}
      className={clsx(
        'relative col-span-full @max-xl:mb-2 @max-xl:ml-[calc(var(--base)+var(--step)*var(--depth))] @max-xl:mr-(--end) @max-xl:border @max-xl:p-3 @xl:grid @xl:min-h-17 @xl:grid-cols-subgrid @xl:not-last:border-b @xl:border-line',
        ready ? '@max-xl:bg-white' : '@max-xl:bg-paper',
        working ? '@max-xl:border-fox' : status === 'Done' ? '@max-xl:border-edge' : '@max-xl:border-line',
      )}
    >
      <span aria-hidden="true" className={clsx('absolute inset-y-0 left-0 hidden w-0.5 origin-top bg-fox transition-transform duration-300 ease-out @xl:block', working ? 'scale-y-100' : 'scale-y-0')} />
      <div className="@xl:self-center @xl:py-1.5 @xl:pl-5 @xl:pr-2">
        <p className="text-[0.9375rem] font-medium leading-snug @max-xl:pr-20">{agent.name}</p>
        <p className="text-sm leading-[1.2] text-soft">{agent.job}</p>
      </div>
      <div
        style={{ transitionDelay: ready && status === 'Waiting' ? `${(row - ROW.first) * 120}ms` : undefined }}
        className={clsx(
          '@max-xl:mt-2 @xl:relative @xl:my-2 @xl:ml-[calc(var(--base)+var(--step)*var(--depth))] @xl:flex @xl:w-[calc(100%-var(--base)-var(--step)*var(--span)-var(--end))] @xl:items-center @xl:justify-between @xl:gap-3 transition-[border-color,background-color] duration-300 @xl:border @xl:px-3',
          ready ? 'bg-white' : 'bg-paper',
          working ? 'border-fox' : status === 'Done' ? 'border-edge' : 'border-line',
        )}
      >
        <p className="text-[0.9375rem] leading-snug">{step.task}</p>
        <Mark status={status} className="@max-xl:absolute @max-xl:right-3 @max-xl:top-3" />
        {working && <motion.span aria-hidden="true" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: step.takes / 1000 - 0.3, ease: 'linear' }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-fox" />}
      </div>
      <div className="hidden items-center border-l border-line bg-ground px-4 py-2 @min-[54rem]:grid">{record}</div>
    </li>
  )
}

function Mark({ status, className }: { status: Status; className?: string }) {
  return (
    <span className={clsx('flex shrink-0 items-center gap-1.5 text-sm @xl:w-18', status === 'Waiting' ? 'text-soft' : 'text-ink', className)}>
      {status === 'Done' ? <Check size={14} strokeWidth={2.5} aria-hidden="true" /> : <span aria-hidden="true" className={clsx('mx-0.5 size-2.5 border', status === 'Working' ? 'border-fox bg-fox' : 'border-edge')} />}
      {status}
    </span>
  )
}

function Summary({ run: { run, outcome } }: { run: Run }) {
  const done = run === 'done'
  return (
    <Person lit={done} className="flex min-h-28 items-center gap-4 @max-xs:min-h-34 @xl:min-h-18">
      {done ? (
        <>
          <FoxHead className="w-8 fill-fox" />
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <p className="text-sub font-medium">{outcome.title}</p>
            <p className="mt-0.5 text-[0.9375rem] leading-snug text-soft">{outcome.text}</p>
          </motion.div>
        </>
      ) : <p className="text-[0.9375rem] text-soft">The result appears here when every task is done.</p>}
    </Person>
  )
}
