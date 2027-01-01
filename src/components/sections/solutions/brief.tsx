'use client'

import clsx from 'clsx'
import { useState } from 'react'
import { Screen, Tag } from './screen'

const lines = [
  { text: 'The river bridge has been closed to trucks since 6 in the morning.', sure: 'Two sources agree', on: false, sources: [['Road authority notice', 'Bridge closed to vehicles over 7.5 t from 06:00.'], ['Traffic camera, north side', 'No trucks seen crossing after 06:10.']] },
  { text: 'The northern depot holds water for about four days.', sure: 'One source, one day old', on: true, sources: [['Depot stock report, yesterday', 'Drinking water: 4.1 days at the present use.']] },
  { text: 'The coast road should stay open until tomorrow evening.', sure: 'Sources disagree', on: true, sources: [['Weather service forecast', 'Flooding on the coast is unlikely before tomorrow, 18:00.'], ['Call from the harbor office', 'Water is already at the edge of the road at high tide.']] },
]

/** A short brief whose every sentence opens its sources. */
export function Brief() {
  const [at, setAt] = useState(0)
  const { sources, sure, on } = lines[at]!
  return (
    <Screen name="Morning brief, flood response">
      <div className="grid lg:grid-cols-[1.25fr_1fr]">
        <div className="border-b border-line p-4 sm:p-6 lg:border-b-0 lg:border-r lg:p-8">
          <p className="px-4 text-[0.9375rem] text-soft">Choose a sentence to see where it comes from.</p>
          <ol className="mt-4 space-y-2">
            {lines.map(({ text }, i) => (
              <li key={text}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={clsx('block w-full rounded-md border-l-4 p-4 text-left text-head transition-colors', i === at ? 'border-fox bg-paper' : 'border-transparent text-soft hover:bg-paper hover:text-ink')}>{text}</button></li>
            ))}
          </ol>
        </div>
        <div aria-live="polite" className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-sub font-medium">Sources</h3><Tag on={on}>{sure}</Tag></div>
          <ul className="mt-5 space-y-3">{sources.map(([name, quote]) => <li key={name} className="rounded-md bg-paper p-5"><p className="text-[0.9375rem] text-soft">{name}</p><p className="mt-1.5 leading-relaxed">{quote}</p></li>)}</ul>
          {on && <p className="mt-5 leading-relaxed">A person should check this before anyone plans with it.</p>}
        </div>
      </div>
    </Screen>
  )
}
