'use client'

import clsx from 'clsx'
import { ArrowLeft, ArrowRight, Check, Pause, Play, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Sim } from '@/components/ui/sim'

type App = 'Tickets' | 'Orders' | 'Rules' | 'Payments'
interface Step { app: App; does: string; sees: string; refund?: string; replied?: boolean; closed?: boolean }

const open: Step[] = [
  { app: 'Tickets', does: 'Opens the ticket', sees: 'The customer wants money back for a late order.' },
  { app: 'Orders', does: 'Finds the order', sees: 'It arrived six days late. Delivery cost 9.00.' },
]
const runs: { name: string; steps: Step[]; /** The step at which each check is decided, and how. */ checks: [number, boolean][] }[] = [
  {
    name: 'Careful run',
    steps: [
      ...open,
      { app: 'Rules', does: 'Reads the refund rule', sees: 'Five days late or more: give back the delivery cost.' },
      { app: 'Payments', does: 'Refunds the delivery', sees: '9.00 goes back to the customer.', refund: '9.00' },
      { app: 'Tickets', does: 'Writes to the customer', sees: 'The reply gives the amount and the reason.', refund: '9.00', replied: true },
      { app: 'Tickets', does: 'Closes with a note', sees: 'The note names the rule it followed.', refund: '9.00', replied: true, closed: true },
    ],
    checks: [[1, true], [2, true], [3, true], [4, true], [5, true]],
  },
  {
    name: 'Hasty run',
    steps: [
      ...open,
      { app: 'Payments', does: 'Refunds the whole order', sees: '84.00 goes out. Nobody checked the rule.', refund: '84.00' },
      { app: 'Tickets', does: 'Writes to the customer', sees: 'The reply sounds fine. The amount is wrong.', refund: '84.00', replied: true },
      { app: 'Tickets', does: 'Closes without a note', sees: 'Nothing explains what happened.', refund: '84.00', replied: true, closed: true },
    ],
    checks: [[1, true], [2, false], [2, false], [3, true], [4, false]],
  },
]
const checks = ['Found the right order', 'Read the rule before paying', 'Refunded the right amount', 'Told the customer', 'Left a note on the ticket']
const apps: App[] = ['Tickets', 'Orders', 'Rules', 'Payments']

function Line({ name, lit, children }: { name: string; lit?: boolean; children: ReactNode }) {
  return (
    <div className={clsx('flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-line py-3', lit && '-mx-3 rounded-sm border-transparent bg-fox px-3')}>
      <dt className={clsx(!lit && 'text-soft')}>{name}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  )
}

/** What the tool shows at this step. */
function Screen({ step }: { step: Step }) {
  const { app, refund, replied, closed } = step
  if (app === 'Orders') return <><h3 className="text-head">Order 70315</h3><dl className="mt-4"><Line name="Goods">75.00</Line><Line name="Delivery">9.00</Line><Line name="Promised">3 March</Line><Line name="Arrived" lit>9 March, six days late</Line></dl></>
  if (app === 'Rules') return <><h3 className="text-head">Late deliveries</h3><dl className="mt-4"><Line name="One to four days">Say sorry, no refund</Line><Line name="Five days or more" lit>Refund the delivery cost</Line><Line name="Never arrived">Refund everything</Line></dl></>
  if (app === 'Payments') return <><h3 className="text-head">New refund</h3><dl className="mt-4"><Line name="Order">70315</Line><Line name="Amount" lit>{refund}</Line><Line name="Goes to">Original card</Line></dl></>
  return (
    <>
      <div className="flex items-center justify-between gap-4"><h3 className="text-head">Ticket 4182</h3><span className={clsx('rounded-sm px-2.5 py-1 text-sm', closed ? 'bg-ink text-white' : 'bg-paper')}>{closed ? 'Closed' : replied ? 'Answered' : 'Open'}</span></div>
      <p className="mt-5 max-w-[36ch] rounded-lg bg-paper p-4">“My order came almost a week late. I’d like my money back.”</p>
      {replied && <p className="ml-auto mt-3 max-w-[36ch] rounded-lg bg-fox p-4">“Sorry about the wait. {refund} is on its way back to your card.”</p>}
    </>
  )
}

/** A made-up back office. An agent settles one ticket in it, a step at a time, and every check is decided in view. */
export function PracticeOffice() {
  const [which, setWhich] = useState(0)
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(false)
  const run = runs[which]!
  const last = run.steps.length - 1
  const step = run.steps[at]!
  const running = playing && at < last
  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => setAt(at + 1), 1900)
    return () => clearTimeout(timer)
  }, [running, at])
  const go = (to: number) => { setPlaying(false); setAt(to) }
  const play = () => { if (at === last) setAt(0); setPlaying(!running) }
  const passed = run.checks.filter(([when, ok]) => ok && when <= at).length
  const control = 'grid size-11 place-items-center rounded-md ring-1 ring-inset ring-edge transition hover:ring-ink aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:ring-edge'

  return (
    <div className="mt-10 overflow-hidden rounded-xl bg-white text-ink lg:mt-14">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-3 pl-5">
        <div role="group" aria-label="Which run to watch" className="flex gap-2">
          {runs.map(({ name }, i) => <button key={name} type="button" aria-pressed={i === which} onClick={() => { setWhich(i); go(0) }} className={clsx('min-h-11 rounded-md px-4 font-medium transition-colors', i === which ? 'bg-ink text-white' : 'bg-paper hover:bg-line')}>{name}</button>)}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Previous step" aria-disabled={at === 0} onClick={() => at > 0 && go(at - 1)} className={control}><ArrowLeft size={18} aria-hidden="true" /></button>
          <button type="button" onClick={play} className="inline-flex min-h-11 min-w-28 items-center justify-center gap-2 rounded-md bg-fox px-4 font-medium hover:bg-ember">{running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}{running ? 'Pause' : at === last ? 'Replay' : 'Play'}</button>
          <button type="button" aria-label="Next step" aria-disabled={at === last} onClick={() => at < last && go(at + 1)} className={control}><ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="grid lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col sm:flex-row">
          <ul aria-label="Tools in this office" className="flex shrink-0 flex-wrap gap-1 border-line p-3 max-sm:border-b sm:w-36 sm:flex-col sm:border-r">
            {apps.map((app) => <li key={app} aria-current={app === step.app || undefined} className={clsx('rounded-md px-3 py-2 text-[0.9375rem]', app === step.app ? 'bg-paper font-medium' : 'text-soft')}>{app}</li>)}
          </ul>
          <div className="min-h-80 grow p-5 sm:p-8"><Screen step={step} /></div>
        </div>
        <div className="flex flex-col border-line bg-paper p-5 max-lg:border-t sm:p-8 lg:border-l">
          <div aria-live="polite" className="min-h-28">
            <p className="text-[0.9375rem] text-soft">Step {at + 1} of {run.steps.length}</p>
            <p className="mt-1 text-sub font-medium">{step.does}</p>
            <p className="mt-1.5 text-soft">{step.sees}</p>
          </div>
          <ul className="mt-5 border-t border-line">
            {checks.map((check, i) => {
              const [when, ok] = run.checks[i]!
              const done = when <= at
              return (
                <li key={check} className="flex items-center gap-3 border-b border-line py-2.5">
                  <span className={clsx('grid size-6 shrink-0 place-items-center rounded-sm', done ? (ok ? 'bg-fox' : 'bg-ink text-white') : 'ring-1 ring-inset ring-edge')}>{done && (ok ? <Check size={15} aria-hidden="true" /> : <X size={15} aria-hidden="true" />)}</span>
                  {check}<span className="sr-only">{done ? (ok ? ', passed' : ', failed') : ', not decided yet'}</span>
                </li>
              )
            })}
          </ul>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6"><p className="text-head">{passed} of {checks.length} passed</p><Sim>Sample data</Sim></div>
        </div>
      </div>
    </div>
  )
}
