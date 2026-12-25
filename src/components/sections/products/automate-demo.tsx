'use client'

import clsx from 'clsx'
import { Check, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'
import { DemoFrame } from './demo-frame'

const steps = [
  { name: 'Read the supplier’s form', done: 'Read 14 fields' },
  { name: 'Check the tax number', done: 'Number is valid' },
  { name: 'Screen for risk', done: 'No matches found' },
  { name: 'Create the supplier account', done: 'Account V-2071 created' },
  { name: 'Send a welcome email', done: 'Sent to accounts@example.com' },
]

export function AutomateDemo() {
  const [asks, setAsks] = useState([false, false, true, false, false])
  const [at, setAt] = useState(-1)
  const [approved, setApproved] = useState(-1)
  const finished = at === steps.length
  const running = at >= 0 && !finished
  const waiting = running && asks[at] === true && approved !== at

  useEffect(() => {
    if (!running || waiting) return
    const timer = setTimeout(() => setAt(at + 1), 850)
    return () => clearTimeout(timer)
  }, [running, waiting, at])

  const start = () => {
    setApproved(-1)
    setAt(0)
  }

  return (
    <DemoFrame name="Automate">
      <ol className="px-4 pt-2 lg:px-6">
        {steps.map((step, index) => {
          const done = index < at
          const current = index === at
          return (
            <li key={step.name} className="flex min-h-[4.75rem] items-center gap-3.5 border-b border-line py-3 sm:gap-4">
              <span className={clsx('grid size-9 shrink-0 place-items-center rounded-md border font-medium tabular-nums transition-colors', done ? 'border-ink bg-ink text-white' : current ? 'border-fox bg-fox' : 'border-ink/20')}>
                {done ? <Check size={17} aria-label="Done" /> : current && waiting ? <UserRound size={17} aria-hidden="true" /> : index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium leading-snug">{step.name}</span>
                <span className="block text-[0.9375rem] leading-snug text-soft">{done ? step.done : current ? (waiting ? 'Waiting for you' : 'Working…') : asks[index] ? 'Stops for a person' : 'Runs by itself'}</span>
              </span>
              {current && waiting ? (
                <Button className="min-h-10 px-4" onClick={() => setApproved(index)}>Approve</Button>
              ) : (
                <label className={clsx('flex shrink-0 items-center gap-2.5 text-[0.9375rem]', running && 'opacity-50')}>
                  <span className="max-sm:sr-only">Ask me</span>
                  <input type="checkbox" role="switch" className="peer sr-only" checked={asks[index]} disabled={running} aria-label={`Ask me before: ${step.name}`} onChange={() => setAsks(asks.map((value, i) => (i === index ? !value : value)))} />
                  <span className="relative h-7 w-12 rounded-full border border-edge bg-white transition-colors after:absolute after:left-1 after:top-1 after:size-[1.125rem] after:rounded-full after:bg-ink after:transition-transform peer-checked:border-fox peer-checked:bg-fox peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink" />
                </label>
              )}
            </li>
          )
        })}
      </ol>
      <div className="flex min-h-20 items-center justify-between gap-4 px-4 py-4 lg:px-6">
        <p role="status" className="flex items-center gap-2.5 text-[0.9375rem]">
          {finished ? <><FoxHead className="h-4 w-auto fill-fox" /> Supplier ready to trade</> : waiting ? 'Paused until you approve.' : running ? 'Running…' : 'Flip a switch, then run it.'}
        </p>
        <Button look="ink" onClick={start} disabled={running}>{finished ? 'Run again' : 'Run'}</Button>
      </div>
    </DemoFrame>
  )
}
