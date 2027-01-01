'use client'

import clsx from 'clsx'
import { useState } from 'react'
import { Screen, Tag } from './screen'

const checks = [
  { name: 'Distance to the street', state: 'Look again', on: true, found: 'The plan shows 2.6 m. The rule asks for 3 m.', rule: 'Local building code, section 12', mark: 'M200 302v56M182 302h36M182 358h36', at: [240, 330] },
  { name: 'Building height', state: 'Fits', on: false, found: 'The drawing shows 8.4 m. Up to 9 m is allowed here.', rule: 'Zoning plan, area B', mark: 'M130 110h240v190H130z', at: [250, 190] },
  { name: 'Way in for fire crews', state: 'Fits', on: false, found: 'The side path is 3.5 m wide and has no gate.', rule: 'Fire safety code, section 5', mark: 'M380 60h60v300h-60z', at: [410, 150] },
  { name: 'Trees on the site', state: 'Not shown', on: true, found: 'An older plan has a protected tree here. The new one doesn’t mention it.', rule: 'Register of protected trees', mark: 'M52 90a38 38 0 1 0 76 0a38 38 0 1 0-76 0', at: [90, 90] },
]

/** A building permit on the reviewer's screen. Each check points at its place on the plan. */
export function Permit() {
  const [at, setAt] = useState(0)
  const check = checks[at]!
  return (
    <Screen name="Permit 2207, two-family house">
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <div className="grid place-items-center border-b border-line bg-paper p-4 sm:p-8 lg:border-b-0 lg:border-r">
          <svg viewBox="0 0 500 440" fill="none" stroke="currentColor" strokeWidth="1.5" role="img" aria-label={`Site plan. Marked: ${check.name.toLowerCase()}.`} className="w-full max-w-[36rem]">
            <rect x="30" y="40" width="430" height="320" strokeDasharray="10 6" className="fill-white" />
            <path d="M130 110h240v190H130zM130 200h130M260 110v190M260 230h110M180 300v-20h40v20" strokeWidth="2.5" />
            <path d="M380 60v300M440 60v300" opacity=".45" />
            <path d="M10 360h480M10 430h480" /><path d="M20 395h180M300 395h180" strokeDasharray="24 16" opacity=".5" />
            <text x="250" y="402" textAnchor="middle" stroke="none" fontSize="21" className="fill-ink">Street</text>
            <path key={at} d={check.mark} strokeWidth="5" className="page-enter stroke-fox" />
            <rect x={check.at[0]! - 17} y={check.at[1]! - 17} width="34" height="34" rx="5" stroke="none" className="fill-fox" />
            <text x={check.at[0]} y={check.at[1]! + 6.5} textAnchor="middle" stroke="none" fontSize="19" fontWeight="500" className="fill-coal">{at + 1}</text>
          </svg>
        </div>
        <ol className="p-4 sm:p-6">
          {checks.map(({ name, state, on, found, rule }, i) => (
            <li key={name} className="border-b border-line last:border-0">
              <button type="button" aria-expanded={i === at} onClick={() => setAt(i)} className="flex min-h-16 w-full items-center gap-4 py-3 text-left">
                <span aria-hidden="true" className={clsx('grid size-8 shrink-0 place-items-center rounded-sm', i === at ? 'bg-ink text-ground' : 'bg-paper')}>{i + 1}</span>
                <span className="grow font-medium">{name}</span><Tag on={on}>{state}</Tag>
              </button>
              {i === at && <div className="pb-5 pl-12"><p className="max-w-[40ch] leading-relaxed">{found}</p><p className="mt-1.5 text-[0.9375rem] text-soft">{rule}</p></div>}
            </li>
          ))}
          <li className="pt-5 text-[0.9375rem] leading-relaxed text-soft">The reviewer sends the questions, and grants or refuses the permit.</li>
        </ol>
      </div>
    </Screen>
  )
}
