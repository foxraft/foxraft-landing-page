'use client'

import clsx from 'clsx'
import { useId, useState, type CSSProperties } from 'react'
import { Screen } from './screen'

/** `right` is what a person later found. The test itself only sees the score. */
const cases = [
  { name: 'Payment date', score: 96, right: true },
  { name: 'Missing invoice', score: 91, right: true },
  { name: 'Change of address', score: 88, right: true },
  { name: 'Part delivery', score: 83, right: false },
  { name: 'Credit note', score: 78, right: true },
  { name: 'Late fee', score: 72, right: true },
  { name: 'New bank details', score: 64, right: false },
  { name: 'Disputed amount', score: 52, right: false },
]
const low = 40
/** The same place a slider's 24px handle has at this value, so the line, the bars and the handle agree. */
const at = (value: number) => `calc(12px + (100% - 24px) * ${(value - low) / (100 - low)})`
const columns = 'grid grid-cols-[1fr_auto] items-center gap-x-4 sm:grid-cols-[10rem_1fr_7.5rem]'

export function PassMark() {
  const [mark, setMark] = useState(80)
  const id = useId()
  const passed = cases.filter(({ score }) => score >= mark)
  const wrong = passed.filter(({ right }) => !right).length
  const sent = cases.length - passed.length
  return (
    <Screen title="Eight replies, one pass mark">
      <div className={columns}>
        <label htmlFor={id} className="text-lead">Pass mark</label>
        <output htmlFor={id} className="text-right text-title sm:order-3">{mark}</output>
        <input id={id} type="range" min={low} max={100} value={mark} onChange={(event) => setMark(Number(event.target.value))} className="range max-sm:col-span-2" style={{ '--at': at(mark) } as CSSProperties} />
      </div>
      <ul className="mt-3">
        {cases.map(({ name, score, right }) => {
          const ok = score >= mark
          return (
            <li key={name} className={columns}>
              <span className="text-[0.9375rem] max-sm:pt-2">{name}</span>
              <span className={clsx('text-right text-[0.9375rem] max-sm:pt-2 sm:order-3', !ok && 'text-soft')}>{score}, {ok ? 'passes' : 'to a person'}</span>
              <span aria-hidden="true" className="relative block h-5 max-sm:col-span-2 sm:h-10">
                <span className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-sm bg-paper" />
                <span className={clsx('absolute left-0 top-1/2 h-2.5 -translate-y-1/2 rounded-sm transition-colors', !ok ? 'bg-edge' : right ? 'bg-ink' : 'bg-fox')} style={{ width: at(score) }} />
                <span className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ink" style={{ left: at(mark) }} />
              </span>
            </li>
          )
        })}
      </ul>
      <p aria-live="polite" className="mt-6 min-h-[5.5em] border-t border-line pt-5 text-lead sm:min-h-[4.5em]">
        {passed.length} {passed.length === 1 ? 'passes' : 'pass'} without a person. {wrong > 0 ? <span><span aria-hidden="true" className="mr-1.5 inline-block size-2.5 bg-fox" />{wrong} of them {wrong === 1 ? 'is' : 'are'} wrong.</span> : passed.length === 1 ? 'It’s right.' : passed.length > 1 && 'None of them is wrong.'} {sent} {sent === 1 ? 'goes' : 'go'} to someone to read.
      </p>
    </Screen>
  )
}
