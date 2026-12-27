'use client'

import clsx from 'clsx'
import { Check, LoaderCircle, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { STILL, useMedia } from '@/lib/use-media'
import { Screen } from './screen'

interface Plan { name: string; effect: [string, string, string]; steps: string[] }
interface Situation {
  id: string; name: string; state: string; what: string; you: string
  /** Five places the work passes through, and the one where it's stuck. */
  route: string[]; stuck: 1 | 2 | 3
  facts: [text: string, source: string][]
  measures: [string, string, string]
  plans: [Plan, Plan, Plan]
  why: string
}

const situations: Situation[] = [
  {
    id: 'shipment', name: 'Shipment 7714', state: 'Nine hours late', you: 'the duty planner',
    what: 'A crane stoppage at the port is holding 24 pallets of medical supplies.',
    route: ['Origin', 'Rail', 'Port', 'Depot', 'Customer'], stuck: 2,
    facts: [['The port expects to restart on Wednesday', 'Port notice'], ['The contract charges 2% for each late day', 'Contract, page 7'], ['Two approved carriers have trucks free', 'Carrier list']],
    measures: ['Arrives', 'Extra cost', 'Risk'],
    plans: [
      { name: 'Send it by road', effect: ['Tuesday, 16:00', '1,900', 'Low'], steps: ['Book two trucks with an approved carrier', 'Move the depot’s unloading slot', 'Tell the customer the new time', 'Record who approved it, and why'] },
      { name: 'Wait for the port', effect: ['Thursday, 09:00', 'None', 'Late charge likely'], steps: ['Watch the port’s restart notice', 'Tell the customer about the delay', 'Record who approved it, and why'] },
      { name: 'Split the load', effect: ['Tuesday and Thursday', '1,100', 'Medium'], steps: ['Book one truck for the urgent half', 'Leave the rest at the port', 'Tell the customer both times', 'Record who approved it, and why'] },
    ],
    why: 'It’s the only plan that arrives before the late charge begins.',
  },
  {
    id: 'truck', name: 'Truck 18', state: 'Brake wear above the limit', you: 'the fleet lead',
    what: 'This morning’s check failed, and the truck is due out at noon with a full load.',
    route: ['Loading', 'Check', 'Departure', 'Border', 'Delivery'], stuck: 1,
    facts: [['A truck that fails the check can’t leave', 'Fleet rules, page 4'], ['Truck 22 is free from 11:00', 'Fleet plan'], ['The workshop has the brake parts', 'Stock list']],
    measures: ['Delivered', 'Extra cost', 'Risk'],
    plans: [
      { name: 'Move the load to Truck 22', effect: ['On time', '180', 'Low'], steps: ['Reserve Truck 22 from 11:00', 'Move the load and its papers', 'Book Truck 18 into the workshop', 'Record who approved it, and why'] },
      { name: 'Repair it first', effect: ['One day late', '420', 'Customer waits'], steps: ['Book Truck 18 into the workshop', 'Tell the customer the new time', 'Record who approved it, and why'] },
      { name: 'Hire a carrier', effect: ['On time', '1,350', 'Low'], steps: ['Book an approved carrier', 'Send the carrier the papers', 'Book Truck 18 into the workshop', 'Record who approved it, and why'] },
    ],
    why: 'It follows the fleet rules and arrives on time for the least money.',
  },
  {
    id: 'customs', name: 'Customs entry 2231', state: 'Two days without progress', you: 'the customs clerk',
    what: 'The entry can’t be filed because the certificate of origin is missing.',
    route: ['Booked', 'Papers', 'Filing', 'Release', 'Pickup'], stuck: 1,
    facts: [['The certificate is required for these goods', 'Customs guide, 12.3'], ['The rest of the entry can be prepared now', 'Office procedure'], ['The shipper replied within a day last time', 'Shipment history']],
    measures: ['Released by', 'Clerk’s time', 'Risk'],
    plans: [
      { name: 'Ask, and prepare the rest', effect: ['22 March', '20 minutes', 'Low'], steps: ['Write to the shipper for the certificate', 'Prepare the rest of the entry', 'Remind the clerk if there’s no reply in a day', 'Record who approved it, and why'] },
      { name: 'Ask, then wait', effect: ['26 March', '10 minutes', 'Storage fees'], steps: ['Write to the shipper for the certificate', 'Hold the entry until it arrives', 'Record who approved it, and why'] },
      { name: 'Send the goods back', effect: ['Not released', '45 minutes', 'Order lost'], steps: ['Tell the shipper and the customer', 'Book the return', 'Record who approved it, and why'] },
    ],
    why: 'Everything else will be ready when the certificate arrives, so no more days are lost.',
  },
]

const at = (index: number) => 10 + index * 20

/** Situations on the left, one decision on the right. Nothing happens until a plan is approved. */
export function BearingScreen() {
  const still = useMedia(STILL)
  const [open, setOpen] = useState('shipment')
  const [picks, setPicks] = useState<Record<string, number>>({})
  /** How many steps have finished, for each approved situation. */
  const [done, setDone] = useState<Record<string, number>>({})
  const now = situations.find(({ id }) => id === open)!
  const pick = picks[open] ?? 0
  const plan = now.plans[pick]!
  const finished = done[open]
  const approved = finished !== undefined
  const complete = approved && finished >= plan.steps.length

  useEffect(() => {
    if (!approved || complete) return
    const timer = setTimeout(() => setDone((all) => ({ ...all, [open]: finished + 1 })), still ? 0 : 950)
    return () => clearTimeout(timer)
  }, [approved, complete, finished, open, still])

  const stateOf = ({ id, plans, state }: Situation) => {
    const count = done[id]
    return count === undefined ? state : count >= plans[picks[id] ?? 0]!.steps.length ? 'Handled' : 'In progress'
  }

  return (
    <Screen id="bearing" place="A freight operator">
      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        <ul className="border-line max-lg:grid max-lg:border-b sm:max-lg:grid-cols-3 lg:border-r" aria-label="Situations">
          {situations.map((entry) => {
            const state = stateOf(entry)
            const on = entry.id === open
            return (
              <li key={entry.id} className="border-line max-sm:border-b max-sm:last:border-b-0 lg:border-b">
                <button type="button" aria-pressed={on} onClick={() => setOpen(entry.id)} className={clsx('h-full w-full border-l-2 px-4 py-3.5 text-left transition-colors', on ? 'border-fox bg-white' : 'border-transparent hover:bg-white/50')}>
                  <span className="block font-medium">{entry.name}</span>
                  <span className="mt-1 flex items-center gap-2 text-[0.9375rem] leading-snug text-soft">{state === 'Handled' ? <Check size={15} aria-hidden="true" className="text-fox" /> : <span aria-hidden="true" className="size-1.5 shrink-0 bg-fox" />}{state}</span>
                </button>
              </li>
            )
          })}
        </ul>

        <div className="min-w-0 p-4 sm:p-6 lg:p-8">
          <h3 className="text-head">{now.name}</h3>
          <p className="mt-2 max-w-[60ch] text-lead text-soft">{now.what}</p>

          <div className="relative mt-6 h-32" role="img" aria-label={`${now.route.join(', then ')}. ${complete ? `Continuing past ${now.route[now.stuck]}.` : `Stuck at ${now.route[now.stuck]}.`}`}>
            <svg viewBox="0 0 100 128" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
              <path d={`M${at(0)} 72H${at(now.stuck)}`} vectorEffect="non-scaling-stroke" strokeWidth="2" className="stroke-ink" />
              <path d={`M${at(now.stuck)} 72H${at(4)}`} vectorEffect="non-scaling-stroke" strokeWidth="2" strokeDasharray="4 5" className="stroke-edge" />
              <path d={`M${at(now.stuck - 1)} 72C${at(now.stuck - 1) + 6} 16 ${at(now.stuck + 1) - 6} 16 ${at(now.stuck + 1)} 72H${at(4)}`} pathLength={100} vectorEffect="non-scaling-stroke" strokeWidth="2.5" className="stroke-fox transition-opacity duration-500" opacity={approved ? 1 : 0} />
            </svg>
            {now.route.map((stop, i) => {
              const stuck = i === now.stuck
              return (
                <span key={stop} className="absolute top-[72px] -translate-x-1/2" style={{ left: `${at(i)}%` }}>
                  <span className={clsx('mx-auto block -translate-y-1/2', stuck ? 'size-4 border-2 border-fox bg-paper' : 'size-3 bg-ink')} />
                  <span className={clsx('absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap text-[0.8125rem] sm:text-[0.9375rem]', stuck ? 'font-medium text-ink' : 'text-soft')}>{stop}</span>
                </span>
              )
            })}
          </div>

          <div className="mt-2 grid gap-x-8 gap-y-8 xl:grid-cols-[minmax(0,1fr)_17rem]">
            <fieldset disabled={approved}>
              <legend className="font-medium">{approved ? 'The approved plan' : 'Three ways forward'}</legend>
              <div className="mt-3 border-t border-line">
                {now.plans.map((entry, i) => {
                  if (approved && i !== pick) return null
                  const on = i === pick
                  return (
                    <label key={entry.name} className={clsx('block border-b border-line border-l-2 py-3.5 pl-4 pr-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-fox', on ? 'border-l-fox bg-white' : 'border-l-transparent hover:bg-white/50', !approved && 'cursor-pointer')}>
                      <input type="radio" name={`plan-${now.id}`} checked={on} onChange={() => setPicks((all) => ({ ...all, [open]: i }))} className="sr-only" />
                      <span className="font-medium">{entry.name}</span>
                      <span className="mt-2 grid grid-cols-3 gap-3 text-[0.9375rem] leading-snug">
                        {entry.effect.map((value, m) => <span key={now.measures[m]}><span className="block text-sm text-soft">{now.measures[m]}</span>{value}</span>)}
                      </span>
                    </label>
                  )
                })}
              </div>
              {!approved && pick === 0 && <p className="mt-3 text-[0.9375rem]"><span className="text-fox">Suggested.</span> <span className="text-soft">{now.why}</span></p>}
            </fieldset>

            <div aria-live="polite">
              <h4 className="font-medium">{complete ? 'What the agents did' : approved ? 'What the agents are doing' : 'What this is based on'}</h4>
              {approved ? (
                <ol className="mt-3 space-y-3.5 border-t border-line pt-3.5 text-[0.9375rem] leading-snug">
                  <li className="flex gap-3"><UserRound size={18} aria-hidden="true" className="shrink-0 text-fox" /> Approved by {now.you}</li>
                  {plan.steps.slice(0, finished + 1).map((step, i) => <li key={step} className={clsx('flex gap-3', i >= finished && 'text-soft')}>{i < finished ? <Check size={18} aria-hidden="true" className="shrink-0 text-fox" /> : <LoaderCircle size={18} aria-hidden="true" className="shrink-0 animate-spin" />}{step}</li>)}
                </ol>
              ) : (
                <ul className="mt-3 border-t border-line">
                  {now.facts.map(([text, source]) => <li key={text} className="border-b border-line py-3 text-[0.9375rem] leading-snug">{text}<span className="mt-1 block text-sm text-soft">Source: {source}</span></li>)}
                </ul>
              )}
            </div>
          </div>

          <div className="mt-7 flex min-h-12 flex-wrap items-center gap-x-5 gap-y-3">
            {!approved && <><Button onClick={() => setDone((all) => ({ ...all, [open]: 0 }))}>Approve this plan</Button><p className="text-[0.9375rem] text-soft">You’re {now.you}. Nothing happens until you approve.</p></>}
            {complete && <><p className="font-medium">Done. {now.name} is moving again.</p><button type="button" className="textlink min-h-11" onClick={() => setDone((all) => Object.fromEntries(Object.entries(all).filter(([id]) => id !== open)))}>Try another plan</button></>}
          </div>
        </div>
      </div>
    </Screen>
  )
}
