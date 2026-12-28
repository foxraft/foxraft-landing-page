'use client'

import clsx from 'clsx'
import type { CSSProperties, ReactNode } from 'react'
import { project, type Spot } from '@/components/drawing/iso'
import { Live } from '@/components/drawing/live'
import { CALLOUT, PlantDrawing, VIEW } from '@/components/sections/home/story-plant-drawing'
import { moments, type MomentId } from '@/data/stories'

const percent = (value: number) => Math.round(value * 1000) / 10
const share = (x: number, y: number) => [percent((x - VIEW.x) / VIEW.w), percent((y - VIEW.y) / VIEW.h)] as const
/** A point in the plant, as a share of the drawing. */
const at = (spot: Spot) => { const { x, y } = project(spot); return share(x, y) }

const marks = [
  { name: 'Line 1', at: at([1.5, 17]), className: 'right-3 max-xl:hidden' },
  { name: 'Line 2', at: at([5.4, 17]), className: 'right-3 max-sm:hidden' },
  { name: 'Line 3', at: at([10.7, 17]), className: 'right-3' },
  { name: 'Central Stores', at: at([9.8, 24.6]), className: 'left-3' },
  { name: 'Test Center', at: at([9.6, -5.5]), className: 'left-3' },
]

/** On a phone the drawing is larger than the screen, and moves to where the work is. */
const focus: Record<MomentId, Spot> = { alarm: [5.5, 7.2], booked: [4.6, 18.6], repair: [5.5, 7.2], restart: [5.5, 7.2], ship: [5.5, -9.5] }

const callout = share(CALLOUT.x, CALLOUT.y)

/** Words on the drawing keep their size, whatever size the drawing is. */
function Mark({ at: [left, top], children }: { at: readonly [number, number]; children: ReactNode }) {
  return <span style={{ left: `${left}%`, top: `${top}%` }} className="absolute whitespace-nowrap text-sm font-medium">{children}</span>
}

/** The plant with its labels. `brief` only marks where the trouble is. */
export function PlantView({ moment, brief, className }: { moment: MomentId; brief?: boolean; className?: string }) {
  const [fx, fy] = at(focus[moment])
  return (
    <Live className={clsx('relative', className)}>
      <div style={{ '--fx': `${-fx}%`, '--fy': `${-fy}%` } as CSSProperties} className={clsx('relative transition-transform duration-700 ease-out max-sm:left-1/2 max-sm:top-1/2 max-sm:[transform:translate(var(--fx),var(--fy))] sm:w-full', brief ? 'w-[42rem]' : 'w-[52rem]')}>
        <PlantDrawing moment={moment} className="h-auto w-full" />
        {!brief && marks.map(({ name, at, className }) => <Mark key={name} at={at}><span className={clsx('absolute top-1', className)}>{name}</span></Mark>)}
        <Mark at={callout}>
          <span className={clsx('absolute -left-px bottom-1 leading-tight', moment === 'ship' && 'max-sm:hidden')}>
            {brief ? 'Needs repair' : 'Pump P-207'}
            {!brief && <span className="block font-normal text-soft">{moments.find(({ id }) => id === moment)!.is.pump}</span>}
          </span>
        </Mark>
      </div>
    </Live>
  )
}
