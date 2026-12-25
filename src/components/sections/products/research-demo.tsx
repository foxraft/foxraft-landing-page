'use client'

import clsx from 'clsx'
import { useState } from 'react'
import { DemoFrame } from './demo-frame'

const sources = ['Industry report', 'Customer interviews', 'Trade press', 'Public statistics']
const findings = [
  { text: 'More people shop online every week than last year.', yes: [0, 1, 3], no: [] },
  { text: 'Growth should slow down by the summer.', yes: [0, 2], no: [1] },
  { text: 'Same-day delivery is now common in big cities.', yes: [1, 3], no: [] },
]

export function ResearchDemo() {
  const [used, setUsed] = useState([true, true, true, true])
  const total = used.filter(Boolean).length

  return (
    <DemoFrame name="Research">
      <div className="p-4 lg:p-6">
        <p className="font-display text-sub font-medium">Is online shopping still growing?</p>
        <fieldset className="mt-5">
          <legend className="text-[0.9375rem] text-soft">Sources to use</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {sources.map((source, index) => (
              <label key={source} className={clsx('flex min-h-11 items-center gap-2 rounded-md px-3.5 text-[0.9375rem] ring-1 ring-inset transition has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink', used[index] ? 'bg-fox font-medium ring-fox' : 'text-soft line-through ring-ink/20 hover:ring-ink')}>
                <input type="checkbox" className="sr-only" checked={used[index]} onChange={() => setUsed(used.map((value, i) => (i === index ? !value : value)))} />
                {source}
              </label>
            ))}
          </div>
        </fieldset>
        <ul className="mt-6 border-t border-ink" aria-live="polite">
          {findings.map((finding) => {
            const yes = finding.yes.filter((i) => used[i])
            const no = finding.no.filter((i) => used[i])
            const status = !yes.length && !no.length ? 'No source left' : !yes.length ? 'Only disputed' : no.length ? 'Sources disagree' : yes.length === 1 ? 'One source only' : `${yes.length} sources agree`
            return (
              <li key={finding.text} className="grid min-h-24 gap-x-6 gap-y-2 border-b border-line py-4 sm:grid-cols-[minmax(0,1fr)_10rem]">
                <p className={clsx('text-[1.0625rem] transition-opacity', !yes.length && 'text-soft line-through decoration-ink/40')}>{finding.text}</p>
                <div className="sm:text-right">
                  <p className="text-[0.9375rem] font-medium">{status}</p>
                  <div className="mt-2 flex gap-1 sm:justify-end" aria-hidden="true">
                    {sources.map((source, i) => (
                      <span key={source} className={clsx('h-2.5 w-6 rounded-[2px] border transition-colors', yes.includes(i) ? 'border-fox bg-fox' : no.includes(i) ? 'border-ink bg-ink' : 'border-ink/20')} />
                    ))}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[0.9375rem] text-soft">
          <p>{total === 0 ? 'Choose at least one source.' : `Brief built from ${total} ${total === 1 ? 'source' : 'sources'}.`}</p>
          <p className="flex items-center gap-4" aria-hidden="true">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[2px] bg-fox" />Supports</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[2px] bg-ink" />Disputes</span>
          </p>
        </div>
      </div>
    </DemoFrame>
  )
}
