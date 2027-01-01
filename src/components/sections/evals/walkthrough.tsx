'use client'

import clsx from 'clsx'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Screen } from './screen'

const steps: { name: string; text: string; label: string; view: ReactNode }[] = [
  { name: 'Take a real question', text: 'Cases come from work the service has already done, with names removed.', label: 'Question', view: 'My parking permit was refused five weeks ago. Can I still appeal?' },
  { name: 'Find the rule', text: 'Each case points to the text that settles it.', label: 'Rule 12', view: 'Appeals are made within 28 days. A later appeal is accepted where there is a good reason.' },
  { name: 'Record the answer', text: 'The system answers as it would in service, with no hints.', label: 'The system’s answer', view: 'The normal limit is 28 days, so it has passed. You can still appeal if you have a good reason for the delay.' },
  {
    name: 'Run the checks', text: 'Simple checks run every time, on every case.', label: 'Checks',
    view: <span className="grid gap-x-6 gap-y-2 sm:grid-cols-2">{['Agrees with the rule', 'Quotes the right limit', 'Gives no legal advice', 'Reads at a plain level'].map((name) => <span key={name} className="flex items-center gap-2.5"><Check size={16} aria-hidden="true" className="shrink-0" />{name}</span>)}</span>,
  },
  { name: 'Ask the person who knows', text: 'A caseworker has the last word, and says why.', label: 'Caseworker', view: 'Accept with a change. It should also say how to send the appeal. Added to the test.' },
]

/** One case, followed from the question to the decision. Each step adds its part to the record. */
export function Walkthrough() {
  const [at, setAt] = useState(0)
  const last = at === steps.length - 1
  return (
    <div className="mt-12 grid gap-x-16 gap-y-10 lg:mt-16 lg:grid-cols-[6fr_5fr] lg:items-center">
      <div className="min-h-[46rem] sm:min-h-[43rem] max-lg:order-2">
        <Screen title="Test record, case 7" className="min-h-[inherit]">
          <ol aria-live="polite" className="space-y-2.5">
            {steps.map(({ label, view }, i) => i > at ? (
              // What's still to come, so the record has its full shape from the start.
              <li key={label} className="rounded-lg border border-dashed border-line p-4 text-sm text-soft">{label}</li>
            ) : (
              <li key={label} className={clsx('rounded-lg p-4', i === steps.length - 1 ? 'bg-fox' : 'bg-paper', i === at && i < steps.length - 1 && 'ring-1 ring-inset ring-edge')}>
                <p className={clsx('text-sm', i < steps.length - 1 && 'text-soft')}>{label}</p>
                <div className="mt-1 text-[1.0625rem] leading-relaxed">{view}</div>
              </li>
            ))}
          </ol>
        </Screen>
      </div>
      <div>
        <ol>
          {steps.map(({ name, text }, i) => (
            <li key={name} className="border-b border-line">
              <button type="button" aria-current={i === at ? 'step' : undefined} onClick={() => setAt(i)} className="flex w-full gap-4 py-4 text-left">
                <span aria-hidden="true" className={clsx('grid size-7 shrink-0 place-items-center rounded-sm text-sm transition-colors', i === at ? 'bg-fox' : i < at ? 'bg-ink text-white' : 'bg-paper')}>{i < at ? <Check size={14} /> : i + 1}</span>
                <span><span className="block text-sub font-medium">{name}</span><span className="mt-1 block text-[1.0625rem] text-soft">{text}</span></span>
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button look="secondary" aria-disabled={at === 0} onClick={() => setAt(Math.max(0, at - 1))} className="aria-disabled:opacity-40"><ArrowLeft size={18} aria-hidden="true" />Back</Button>
          <Button look="ink" onClick={() => setAt(last ? 0 : at + 1)}>{last ? 'Start again' : 'Next step'}<ArrowRight size={18} aria-hidden="true" /></Button>
        </div>
      </div>
    </div>
  )
}
