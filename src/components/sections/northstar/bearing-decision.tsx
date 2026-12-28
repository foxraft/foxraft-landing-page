import clsx from 'clsx'
import { northstar, plans, recommendation, type Plan, type PlanId } from '@/data/northstar'

/** What each plan means for the pump and for the order, in one breath. */
const means: Record<PlanId, string> = {
  repair: 'The fault is gone by 04:00 tomorrow, a week before the likely failure window opens. Line\u00a02 keeps running, and Order\u00a05521 stays on time.',
  replace: 'P-207 runs above its vibration limit until 21\u00a0March, three days into the failure window. If it fails before the 18th, Order\u00a05521 is late.',
  monitor: 'P-207 runs through the whole failure window. If it fails, Line\u00a02 stops for about 64 hours and Order\u00a05521 could miss its date.',
}

/** What the plan in view leads to, and why Bearing suggests the one it does. */
export function Meaning({ shown, suggested }: { shown: Plan; suggested: Plan }) {
  return (
    <div className="border-t border-line px-4 py-3 @4xl:pr-8">
      {/* All three are laid out, so changing plan never moves the page. */}
      <div aria-live="polite" className="grid text-base leading-snug">
        {plans.map(({ id }) => <p key={id} className={clsx('[grid-area:1/1]', id !== shown.id && 'invisible')}>{means[id]}</p>)}
      </div>
      <p className="mt-1.5 text-sm leading-snug text-soft"><span className="font-medium text-ink">Bearing suggests {suggested.name}.</span> {recommendation}</p>
    </div>
  )
}

/** Where the decision stands. Choosing happens here, approval in Den. `run` says how far Den has got with it. */
export function Standing({ plan, run }: { plan: Plan | null; run: 'idle' | 'running' | 'done' }) {
  const approver = northstar.approver.toLowerCase()
  const [step, title, text] = !plan ? [1, 'Suggested, not selected yet', `Your choice goes to the ${approver}, for approval in Den.`]
    : run === 'idle' ? [2, 'Selected, waiting for approval', `Nothing happens until the ${approver} approves it in Den.`]
    : run === 'running' ? [2, 'Selected, and in Den now', `Den starts the work once the ${approver} approves it.`]
    : [3, 'Approved, and carried out in Den', `The ${approver} approved this plan.`]
  return (
    <div className="border-t border-line px-4 pb-3 pt-4 @xl:border-l">
      <div aria-hidden="true" className="flex gap-1">
        {[1, 2, 3].map((n) => <span key={n} className="h-1 grow bg-(--track)"><span className={clsx('block h-full origin-left bg-fox transition-transform duration-500 ease-out', n > step && 'scale-x-0')} /></span>)}
      </div>
      <div aria-live="polite">
        <p className="mt-2.5 text-base font-medium leading-snug">{title}</p>
        <p className="mt-1 leading-snug text-soft @max-xl:min-h-[2lh]">{text}</p>
      </div>
    </div>
  )
}
