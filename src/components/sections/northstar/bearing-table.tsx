import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Sim } from '@/components/ui/sim'
import { plans, type Plan, type Risk } from '@/data/northstar'
import { Dot } from './bearing-lanes'

const levels: Record<Risk, number> = { Low: 1, Medium: 2, High: 3 }
const most = Math.max(...plans.map(({ amount }) => amount))

/** The rows of the comparison, in the order a manager would ask. Risk sits above them, under each plan’s name. */
const criteria: { name: string; show: (plan: Plan, lit: boolean) => ReactNode }[] = [
  { name: 'Impact', show: ({ impact }) => impact },
  { name: 'Downtime', show: ({ downtime }) => <Figure text={downtime} /> },
  { name: 'Cost', show: (plan, lit) => <><Figure text={plan.cost} /><Bar plan={plan} lit={lit} /></> },
  { name: 'Inventory', show: ({ stock }) => stock },
  { name: 'Gain', show: ({ gain }) => gain },
  { name: 'Trade-off', show: ({ tradeoff }) => tradeoff },
]

/** The three plans side by side, read across. A column heading selects its plan too. */
export function Table({ field, chosen, shown }: { field: string; chosen: Plan | null; shown: Plan }) {
  return (
    <table className="w-full table-fixed border-t border-edge text-left leading-snug text-pretty @max-xl:hidden">
      <caption className="sr-only">The three responses compared. Illustrative figures.</caption>
      <colgroup><col className="w-(--rail)" /><col /><col /><col /></colgroup>
      <thead>
        <tr>
          <td className="px-4 py-2 align-bottom"><Sim>Illustrative figures</Sim></td>
          {plans.map((entry) => {
            const on = chosen === entry
            return (
              <th key={entry.id} scope="col" className={clsx('border-l align-top border-line p-0 font-normal transition-colors duration-300', on && 'bg-white')}>
                <label htmlFor={`${field}-${entry.id}`} className="group flex gap-2.5 px-3 py-2 decoration-fox decoration-2 underline-offset-4 hover:underline">
                  <Dot on={on} className="mt-px" />
                  <span className="min-w-0 grow">
                    <span className="block font-medium leading-tight">{entry.name}</span>
                    <span className="mt-1 flex justify-between gap-x-3 text-sm leading-tight @max-4xl:flex-col @max-4xl:gap-y-1">
                      <Level risk={entry.risk} lit={shown === entry} />
                      <span className="min-h-[1.1rem]">{on ? 'Selected' : !chosen && entry.recommended && 'Suggested'}</span>
                    </span>
                  </span>
                </label>
              </th>
            )
          })}
        </tr>
      </thead>
      <tbody>
        {criteria.map(({ name, show }) => (
          <tr key={name} className="border-t border-line align-top">
            <th scope="row" className="px-4 py-1.5 font-normal text-soft">{name}</th>
            {plans.map((entry) => <td key={entry.id} className={clsx('border-l border-line px-3 py-1.5 transition-colors duration-300', chosen === entry && 'bg-white')}>{show(entry, shown === entry)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** On a phone: everything about the plan in view. All three are laid out, so changing plan never moves the page. */
export function Facts({ shown }: { shown: Plan }) {
  return (
    <div className="grid border-t border-line px-4 pb-1 pt-4 leading-snug text-pretty @xl:hidden">
      {plans.map((entry) => (
        <div key={entry.id} className={clsx('[grid-area:1/1]', shown !== entry && 'invisible')}>
          <p className="font-medium">{entry.name}</p>
          <dl className="mt-3">
            {criteria.map(({ name, show }) => (
              <div key={name} className="grid grid-cols-[6.25rem_minmax(0,1fr)] gap-4 border-t border-line py-2"><dt className="text-soft">{name}</dt><dd>{show(entry, true)}</dd></div>
            ))}
          </dl>
        </div>
      ))}
      <Sim className="border-t border-line py-2.5">Illustrative figures</Sim>
    </div>
  )
}

/** The number first, then what it depends on. */
function Figure({ text }: { text: string }) {
  const [first, ...rest] = text.split(', ')
  return <><span className="font-medium">{first}</span>{rest.length > 0 && <>, <span className="text-sm text-soft @4xl:inline-block">{rest.join(', ')}</span></>}</>
}

/** Cost on one scale across the plans. The outlined bar is only spent if the pump fails. */
function Bar({ plan, lit }: { plan: Plan; lit: boolean }) {
  const colour = plan.id === 'monitor' ? clsx('border border-dashed', lit ? 'border-fox' : 'border-edge') : lit ? 'bg-fox' : 'bg-edge'
  return <span aria-hidden="true" className={clsx('mb-0.5 mt-1.5 block h-1.5 transition-colors duration-300', colour)} style={{ width: `${+((plan.amount / most) * 100).toFixed(2)}%` }} />
}

function Level({ risk, lit }: { risk: Risk; lit: boolean }) {
  return (
    <span className="flex items-center gap-1.5 @4xl:gap-2">
      <span aria-hidden="true" className="flex gap-0.5">
        {[1, 2, 3].map((step) => <span key={step} className={clsx('h-3 w-2 border transition-colors duration-300', step > levels[risk] ? 'border-edge' : lit ? 'border-fox bg-fox' : 'border-edge bg-edge')} />)}
      </span>
      <span className="whitespace-nowrap text-soft">{risk} risk</span>
    </span>
  )
}
