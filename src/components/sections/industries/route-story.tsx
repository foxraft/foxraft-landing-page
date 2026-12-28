'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Live } from '@/components/drawing/live'
import { RouteMap } from '@/components/sections/home/story-map'
import { StoryFrame } from '@/components/sections/industries/story-frame'
import { Hint } from '@/components/ui/hint'
import { clock, port, routes, type Route, type RouteId } from '@/data/stories'

const levels = ['Low', 'Medium', 'High'] as const

function Risk({ level }: { level: Route['risk'] }) {
  const filled = levels.indexOf(level) + 1
  return (
    <span aria-hidden="true" className="flex gap-1">
      {levels.map((name, i) => <span key={name} className={clsx('h-3 w-5 border transition-colors duration-300', i < filled ? 'border-fox bg-fox' : 'border-edge')} />)}
    </span>
  )
}

/** “Wednesday 11:00”, or “Wed 11:00” on a phone. */
function Moment({ at }: { at: string }) {
  const [day = '', time] = at.split(' ')
  return <>{day.slice(0, 3)}<span className="max-sm:hidden">{day.slice(3)}</span> {time}</>
}

/** Logistics: a closed port, and three ways around it. */
export function RouteStory() {
  const [id, setId] = useState<RouteId>('planned')
  const [used, setUsed] = useState(false)
  const route = routes.find((entry) => entry.id === id)!

  return (
    <StoryFrame story={port}>
      <Live className="px-5 sm:px-8">
        <Hint>Select a route</Hint>
        <div role="group" aria-label="Route" className="mt-4 grid gap-2 xl:grid-cols-3">
          {routes.map((entry) => (
            <button key={entry.id} type="button" aria-pressed={entry.id === id} onClick={() => { setUsed(true); setId(entry.id) }} className={clsx('chip flex min-h-13 flex-wrap items-center justify-between gap-x-4 px-3.5 py-2 text-left text-[0.9375rem] xl:flex-col xl:items-start', entry.id === 'rail' && !used && 'nudge')}>
              {entry.name}
              <span className="font-normal tabular-nums text-soft"><Moment at={entry.arrives} /></span>
            </button>
          ))}
        </div>
      </Live>
      <div className="mt-8 border-y border-line"><RouteMap route={id} /></div>

      <div className="px-5 pt-9 sm:px-8">
        <div aria-live="polite">
          <p className="text-soft">The six urgent containers arrive</p>
          <p className="mt-1 text-title font-medium tabular-nums">{route.arrives}</p>
          <p className="mt-4 flex items-center gap-3 font-medium"><Risk level={route.risk} />{route.risk} risk, {route.margin}</p>
          <p className="mt-2 text-soft">{route.why}</p>
        </div>
        <div className="mt-8"><Clock route={route} /></div>
        <dl aria-live="polite" className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          <div><dt className="text-[0.9375rem] text-soft">What it depends on</dt><dd className="mt-1">{route.needs}</dd></div>
          <div><dt className="text-[0.9375rem] text-soft">Once the duty planner approves</dt><dd className="mt-1 min-h-[3lh] sm:min-h-[4lh] xl:min-h-[3lh]">{route.response}</dd></div>
        </dl>
      </div>
    </StoryFrame>
  )
}

const share = (hours: number) => `${Math.round((hours / clock.span) * 1000) / 10}%`

/** Sixty hours on one line: when the port is shut, when the six are due, and when each group travels. */
function Clock({ route }: { route: Route }) {
  const rows = [
    { name: 'Port shut', from: 0, to: clock.reopens, ends: 'Reopens 06:00', look: 'hatch' },
    { name: 'The six', from: route.six[0], to: route.six[1], ends: route.arrives, look: 'fox' },
    { name: 'The other 25', from: route.rest[0], to: route.rest[1], ends: route.id === 'north' ? route.arrives : 'Friday 02:00', look: 'ink' },
  ] as const
  return (
    <div className="text-sm sm:grid sm:grid-cols-[6.5rem_minmax(0,1fr)]">
      <ul aria-hidden="true" className="flex flex-col pt-14 max-sm:hidden">
        {rows.map(({ name }) => <li key={name} className="flex h-13 items-center text-soft">{name}</li>)}
      </ul>
      <div className="relative pt-14">
        <div aria-hidden="true" className="absolute inset-x-0 top-7 text-soft">
          {clock.days.map(({ at, name }) => <span key={name} style={{ left: share(at) }} className="absolute top-0">{at === 0 ? 'Tue' : <Moment at={name} />}</span>)}
        </div>
        <div className="relative border-t border-line">
          {clock.days.slice(1).map(({ at, name }) => <span key={name} aria-hidden="true" style={{ left: share(at) }} className="absolute inset-y-0 w-px bg-line" />)}
          {rows.map(({ name, from, to, ends, look }) => {
            return (
              <div key={name} className="relative flex h-18 flex-col justify-end border-b border-line pb-3 sm:h-13 sm:justify-center sm:pb-0">
                <span className="absolute left-0 top-1.5 bg-paper pr-2 text-soft sm:sr-only">{name}</span>
                <div className="relative h-6">
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ x: share(from), scaleX: Math.round(((to - from) / clock.span) * 1000) / 1000 }}
                    transition={{ type: 'spring', bounce: 0, duration: 0.6 }}
                    className={clsx('absolute inset-0 origin-left', look === 'fox' && 'bg-fox', look === 'ink' && 'bg-ink')}
                  />
                  {look === 'hatch' && (
                    <svg aria-hidden="true" style={{ width: share(to) }} className="absolute left-0 top-0 h-6 border border-fox">
                      <defs><pattern id="clock-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" strokeWidth="2.5" className="stroke-fox" /></pattern></defs>
                      <rect width="100%" height="100%" fill="url(#clock-hatch)" opacity="0.6" />
                    </svg>
                  )}
                  <span style={look === 'hatch' ? { left: share(to) } : { right: share(clock.span - to) }} className={clsx('absolute inset-y-0 flex items-center whitespace-nowrap px-2 font-medium tabular-nums', look === 'hatch' ? 'text-soft' : 'text-coal')}>{look === 'hatch' ? ends : ends.replace(/^(\w{3})\w+/, '$1')}</span>
                </div>
              </div>
            )
          })}
          <span aria-hidden="true" style={{ left: share(clock.deadline) }} className="absolute -top-14 bottom-0 w-0.5 bg-ink" />
        </div>
        <p style={{ left: share(clock.deadline) }} className="absolute -top-0.5 whitespace-nowrap pl-2.5 font-medium"><span className="max-sm:hidden">The six are due, </span><span className="sm:hidden">Due </span>Wed 18:00</p>
      </div>
    </div>
  )
}
