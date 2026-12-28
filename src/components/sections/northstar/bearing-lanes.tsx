'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { Fragment, useId } from 'react'
import { Hint } from '@/components/ui/hint'
import { northstar, plans, type Plan, type PlanId } from '@/data/northstar'

/**
 * The time axis: one column a day, 10 to 25 March, drawn to scale. Positions are in days from midnight on the 10th.
 * Order 5521 is due on the 18th, the day the likely failure window opens. The window runs to the end of the axis.
 */
export const DAYS = 16
const NOW = 9 / 24
export const DUE = 8
/** The days that matter: now, the due date, the new pump’s Saturday, and the end of the window. Narrow screens show only these. */
const marked = [10, 18, 21, 25]
export const at = (day: number) => `${+((day / DAYS) * 100).toFixed(3)}%`
const span = (from: number, to: number) => ({ left: at(from), width: at(to - from) })

/** When Line 2 stops under each plan. For `monitor` it's the earliest likely failure, not a booking. */
export const stops: Record<PlanId, { from: number; label: string; run?: string; after?: string; reads: string }> = {
  repair: { from: 22 / 24, label: 'Line 2 stops for 6 hours', after: 'Running normally', reads: 'Line 2 stops tonight for 6 hours. The fault is gone before the likely failure window opens.' },
  replace: { from: 11 + 8 / 24, label: 'Stops for 10 hours', run: 'Above the limit for eleven more days', reads: 'The pump runs above its limit for eleven more days, three of them inside the likely failure window. Line 2 stops on 21 March for 10 hours.' },
  monitor: { from: DUE, label: 'Stops for about 64 hours if it fails', run: 'Above the limit, checked every hour', reads: 'The pump runs above its limit through the whole failure window. If it fails, Line 2 stops for about 64 hours.' },
}

/** Where a plan is chosen: three rows on one time axis. The rows are real radios, and `field` ties the table’s headings to them. */
export function Lanes({ field, chosen, shown, onChoose }: { field: string; chosen: Plan | null; shown: Plan; onChoose: (plan: Plan) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Response to the fault</legend>

      <div className="grid border-t border-line @xl:grid-cols-[var(--rail)_minmax(0,1fr)]">
        <Hint className="px-4 pt-4 leading-tight @xl:self-center @xl:py-0 @xl:pr-2">Select a response</Hint>
        <div aria-hidden="true" className="relative mx-4 mt-3 text-sm leading-tight text-soft @xl:mx-0 @xl:mt-0">
          <Window />
          <div className="relative grid grid-cols-2 items-end pt-2.5">
            <p className="flex pr-2.5"><span className="@max-4xl:hidden">March</span><span className="ml-auto text-right text-ink">{northstar.order.id} due</span></p>
            <p className="pl-2.5 text-ink">Likely failure window</p>
          </div>
          <div className="relative mt-1.5 h-6">
            {Array.from({ length: DAYS }, (_, i) => i + 10).map((day) => (
              <span key={day} style={{ left: at(day - 10) }} className={clsx('absolute bottom-0 h-full border-l pl-[3px] tabular-nums @xl:pl-1.5', marked.includes(day) ? 'text-ink' : 'border-line @max-4xl:hidden', day - 10 === DUE ? 'border-transparent' : marked.includes(day) && 'border-edge', day === marked.at(-1) && '@max-xl:left-auto! @max-xl:right-0 @max-xl:border-l-0')}>
                {day}{day === marked[0] && <span className="@4xl:hidden"> March</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      {plans.map((entry) => (
        <Row key={entry.id} field={field} entry={entry} chosen={chosen === entry} lit={shown === entry} fresh={!chosen} onChoose={onChoose} />
      ))}

      <Key />
    </fieldset>
  )
}

function Row({ field, entry, chosen, lit, fresh, onChoose }: { field: string; entry: Plan; chosen: boolean; lit: boolean; /** Nothing chosen yet, so nothing to play. */ fresh: boolean; onChoose: (plan: Plan) => void }) {
  const id = `${field}-${entry.id}`
  /** How far into the failure window the pump still runs above its limit. */
  const exposed = entry.id === 'monitor' ? DAYS : stops[entry.id].from
  const suggested = fresh && lit && <span className="text-sm text-ink @xl:hidden @4xl:inline">Suggested</span>
  return (
    <label
      className={clsx(
        'group relative grid border-t border-line transition-colors duration-300 @xl:h-14 @xl:grid-cols-[var(--rail)_minmax(0,1fr)]',
        'has-focus-visible:z-10 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-fox',
        chosen ? 'bg-white' : 'hover:bg-white/50',
      )}
    >
      <input type="radio" id={id} name={field} checked={chosen} onChange={() => onChoose(entry)} aria-labelledby={`${id}-name`} aria-describedby={`${id}-reads`} className="sr-only" />
      <span aria-hidden="true" className={clsx('absolute inset-y-0 left-0 w-0.5 origin-top bg-fox transition-transform duration-300', chosen ? 'scale-y-100' : 'scale-y-0')} />
      <span className="flex gap-3 px-4 pt-3.5 @xl:items-center @xl:gap-2.5 @xl:py-0 @xl:pr-1">
        <Dot on={chosen} nudge={fresh && lit} className="@max-xl:mt-0.5" />
        <span className="min-w-0 grow leading-tight">
          <span id={`${id}-name`} className="block font-medium @max-xl:text-base">{entry.name}</span>
          <span className="mt-1 flex flex-wrap justify-between gap-x-1.5 text-sm text-soft @xl:hidden @4xl:flex @4xl:flex-nowrap @4xl:whitespace-nowrap">
            <span className="@xl:hidden">{entry.risk} risk, {entry.cost.split(', ').at(-1)}</span>
            <span className="@max-xl:hidden">{entry.when}</span>
            {suggested}
          </span>
        </span>
      </span>
      <span id={`${id}-reads`} className="sr-only">{stops[entry.id].reads}</span>
      <span aria-hidden="true" className="relative mx-4 mb-3.5 mt-2.5 block h-7 text-sm leading-none @xl:m-0 @xl:h-auto">
        <Window />
        {exposed > DUE && <span className={clsx('absolute inset-y-0 block bg-fox/20 transition-opacity duration-500', lit ? 'opacity-100' : 'opacity-0')} style={span(DUE, exposed)} />}
        <Lane entry={entry} />
        {lit && <Fragment key={fresh ? 'suggested' : 'chosen'}><Lane entry={entry} lit play={!fresh} /></Fragment>}
      </span>
    </label>
  )
}

/** The likely failure window, and the due date on its edge. Each row draws its own piece, and the pieces meet. */
export function Window() {
  const hatch = useId()
  return (
    <span className="absolute inset-y-0 right-0 block border-l border-fox" style={{ left: at(DUE) }}>
      <svg className="absolute inset-0 size-full text-fox" aria-hidden="true">
        <defs><pattern id={hatch} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="currentColor" strokeWidth="1.5" /></pattern></defs>
        <rect width="100%" height="100%" fill={`url(#${hatch})`} opacity="0.22" />
      </svg>
    </span>
  )
}

/** One plan over time: a thick line while the pump runs above its limit, a block while Line 2 is stopped, a thin line once it’s fixed. */
export function Track({ entry, lit = false, play = false }: { entry: Plan; lit?: boolean; play?: boolean }) {
  const { from } = stops[entry.id]
  const to = from + entry.hours / 24
  const maybe = entry.id === 'monitor'
  const draw = (delay: number, duration: number) => ({ initial: play && { scaleX: 0 }, animate: { scaleX: 1 }, transition: { duration, delay, ease: 'easeOut' as const } })
  const line = 'absolute top-(--track-at,50%) block -translate-y-1/2'
  return (
    <span aria-hidden="true" className={clsx('absolute inset-0 block', lit ? 'text-ink' : 'text-soft')}>
      <span className={line} style={span(NOW, maybe ? DAYS : from)}><motion.span {...draw(0, 0.45)} className={clsx('block h-1.5 origin-left', lit ? 'bg-fox' : 'bg-edge')} /></span>
      {!maybe && <span className={line} style={span(to, DAYS)}><motion.span {...draw(0.3, 0.4)} className={clsx('block h-0.5 origin-left', lit ? 'bg-ink' : 'bg-edge')} /></span>}
      <span className={line} style={span(from, to)}>
        <motion.span initial={play && { opacity: 0, scaleY: 0.4 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ duration: 0.3, delay: 0.25, ease: 'easeOut' }} className={clsx('block h-5', maybe ? 'border-2 border-dashed' : 'bg-current', maybe && (lit ? 'border-ink' : 'border-edge'))} />
      </span>
    </span>
  )
}

/** The same, with its words. */
function Lane({ entry, lit = false, play = false }: { entry: Plan; lit?: boolean; play?: boolean }) {
  const { from, label, run, after } = stops[entry.id]
  return (
    <span className={clsx('absolute inset-0 block @xl:[--track-at:1rem]', lit ? 'text-ink' : 'text-soft')}>
      <Track entry={entry} lit={lit} play={play} />
      <span className="@max-xl:hidden">
        {run && <span className="absolute top-[1.9rem]" style={{ left: at(NOW) }}>{run}</span>}
        <span className={clsx('absolute top-[1.9rem] whitespace-nowrap', from >= DUE && 'pl-2.5')} style={{ left: at(from) }}>{label}</span>
        {after && <span className="absolute top-[1.9rem] pl-2.5" style={{ left: at(DUE) }}>{after}</span>}
      </span>
    </span>
  )
}

/** On a phone the lanes are too short for words, so the marks are explained once. */
function Key() {
  return (
    <ul className="flex flex-wrap gap-x-4.5 gap-y-1.5 border-t border-line px-4 py-3 text-sm text-soft @xl:hidden">
      <li className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-4 bg-fox" />Above limit</li>
      <li className="flex items-center gap-2"><span aria-hidden="true" className="h-4 w-1.5 bg-ink" />Line stops</li>
      <li className="flex items-center gap-2"><span aria-hidden="true" className="h-4 w-5 border-2 border-dashed border-ink" />If it fails</li>
    </ul>
  )
}

/** The face of a radio button. */
export function Dot({ on, nudge, className }: { on: boolean; nudge?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={clsx('grid size-4.5 shrink-0 place-items-center rounded-full border-2 transition-colors', on ? 'border-fox' : 'border-edge group-hover:border-ink', nudge && 'nudge', className)}>
      <span className={clsx('size-2 rounded-full bg-fox transition-transform duration-300', on ? 'scale-100' : 'scale-0')} />
    </span>
  )
}
