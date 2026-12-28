'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { Button } from '@/components/ui/button'
import { finding, type SourceId } from '@/data/northstar'
import { axis, evidence, nameOf, type EvidenceId, type NodeId } from './span-model'
import type { Pick } from './span-parts'

/** How far along the axis a day in March is, in percent. */
const along = (day: number) => `${((day - axis.from) / (axis.to - axis.from)) * 100}%`
const today = along(axis.now)
const opens = along(axis.opens)

const grow = { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] } as const

export interface Search { /** How many pieces of evidence have been read. */ read: number; running: boolean; find: (pressed: Element) => void }

/**
 * Asks when the pump could fail, then answers by putting four pieces of evidence on one line of dates: the failure window
 * opens on the day the order is due. `down` runs the dates down the screen, for a phone.
 */
export function Finding({ search: { read, running, find }, at, onPick, down }: { search: Search; at: NodeId; onPick: Pick; down?: boolean }) {
  const done = read === finding.evidence.length
  const reading = running ? finding.evidence[read] : undefined
  const has = (id: SourceId) => finding.evidence.indexOf(id) < read
  const slot = (id: EvidenceId) => ({ id, has: has(id), reading: reading === id, on: at === id, onPick })

  return (
    <div className="p-4">
      <div className={clsx(!down && 'flex items-start justify-between gap-6')}>
        <div aria-live="polite" className={down ? 'min-h-[9.25rem] @[20rem]:min-h-[7.8rem]' : 'min-h-[4.75rem]'}>
          <p className="text-sub font-medium">{done ? finding.title : reading ? `Reading ${nameOf(reading).toLowerCase()}` : 'When could P-207 fail?'}</p>
          <p className="mt-1.5 max-w-[56ch] text-[0.9375rem] leading-normal text-soft">{done ? finding.text : `Four of the six sources hold part of the answer. Span reads them and puts what they say on one line of dates${down ? ', to show what lands on the same day' : ''}.`}</p>
        </div>
        <Button look={done || running ? 'line' : 'primary'} aria-disabled={running} onClick={running ? undefined : (event) => find(event.currentTarget)} className={clsx('shrink-0 tabular-nums aria-disabled:pointer-events-none', down ? 'mt-3 w-full' : 'w-44')}>
          {done ? 'Run it again' : running ? `Reading ${read + 1} of ${finding.evidence.length}` : 'Find the risk'}
        </Button>
      </div>
      {down ? <Down slot={slot} has={has} /> : <Across slot={slot} has={has} />}
    </div>
  )
}

interface Dates { slot: (id: EvidenceId) => SlotProps; has: (id: SourceId) => boolean }

/** The dates from left to right. The cards on the right span the failure window exactly. */
function Across({ slot, has }: Dates) {
  const tick = 'absolute w-px bg-fox'
  const row = 'relative h-8 pointer-coarse:h-11'
  const card = 'absolute inset-y-0 flex items-center justify-between gap-3 text-sm'
  return (
    <div className="mt-3">
      <div className={row}>
        <Slot {...slot('sensors')} className={clsx(card, 'left-0 w-[53%]')} />
        <Slot {...slot('maintenance')} className={clsx(card, 'right-0')} style={{ left: opens }} />
      </div>
      <div className="relative h-9" aria-hidden="true">
        <span className="absolute inset-x-0 top-1/2 h-px bg-edge" />
        {has('sensors') && <span className={clsx(tick, 'left-0 top-0 h-1/2')} />}
        <span className="absolute top-1/2 -translate-y-1/2 bg-paper px-2 text-sm text-soft" style={{ left: today }}>Today, 10 March</span>
        {has('email') && <span className={clsx(tick, 'bottom-0 h-1/2')} style={{ left: today }} />}
        {has('maintenance') && (
          <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={grow} style={{ left: opens }} className="absolute inset-y-1 right-0 flex origin-left items-center justify-between bg-fox px-2.5 text-sm font-medium">
            <span>18 March</span><span>Could fail</span><span>25 March</span>
          </motion.span>
        )}
        {has('schedule') && <span className={clsx(tick, 'inset-y-0')} style={{ left: opens }} />}
      </div>
      <div className={row}>
        <Slot {...slot('email')} className={clsx(card, 'w-[46.75%]')} style={{ left: today }} />
        <Slot {...slot('schedule')} className={clsx(card, 'right-0')} style={{ left: opens }} />
      </div>
    </div>
  )
}

/** The dates from top to bottom. The orange bar is the failure window, and it starts level with the due date. */
function Down({ slot, has }: Dates) {
  return (
    <ol className="relative mt-5 space-y-2">
      <li aria-hidden="true" className="absolute bottom-0 left-[4.75rem] top-7 w-px bg-edge" />
      {(Object.keys(evidence) as EvidenceId[]).map((id) => (
        <li key={id} className="relative grid grid-cols-[4rem_minmax(0,1fr)] gap-x-7">
          <span className="self-start pt-[1.05rem] text-sm leading-tight text-soft">{evidence[id].day}</span>
          <span aria-hidden="true" className={clsx('absolute left-[calc(4.75rem-3.5px)] top-6 size-2 transition-colors', has(id) ? 'bg-fox' : 'bg-edge')} />
          {id === 'maintenance' && has(id) && <motion.span aria-hidden="true" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={grow} className="absolute -top-[2.8rem] bottom-0 left-[calc(4.75rem-3.5px)] w-2 origin-top bg-fox" />}
          <Slot {...slot(id)} className="flex min-h-14 w-full flex-col justify-center py-1.5 text-[0.9375rem]" />
        </li>
      ))}
    </ol>
  )
}

interface SlotProps { id: EvidenceId; has: boolean; reading: boolean; on: boolean; onPick: Pick }

/** One piece of evidence. An empty place until it has been read, then a way to its source. */
function Slot({ id, has, reading, on, onPick, className, style }: SlotProps & { className?: string; style?: CSSProperties }) {
  const box = clsx('px-2.5 text-left', className)
  if (!has) return <p style={style} className={clsx(box, 'border border-dashed transition-colors', reading ? 'border-fox text-ink' : 'border-line text-soft')}>{nameOf(id)}</p>
  return <button type="button" aria-pressed={on} onClick={() => onPick(id)} style={style} className={clsx('chip', box)}><span className="font-normal text-soft">{nameOf(id)}</span><span>{evidence[id].key}</span></button>
}
