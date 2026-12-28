import clsx from 'clsx'
import type { CSSProperties } from 'react'

/** A line that hasn't been used, one that has just carried the work on, and one that's finished with. */
export type EdgeState = 'idle' | 'live' | 'done'

/** Left edge of a task, by depth. Null is the trunk that comes down from the approval. */
const left = (depth: number) => `calc(var(--base) + var(--step) * ${depth})`
const trunk = (depth: number | null) => (depth === null ? 'calc(var(--in) + var(--drop))' : `calc(var(--base) + var(--step) * ${depth} + var(--drop))`)

function Line({ state, down, className, style }: { state: EdgeState; down?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <span className={clsx('absolute bg-edge/80', down ? 'w-px' : 'h-px', className)} style={style}>
      <span
        className={clsx(
          'absolute transition-[transform,background-color] ease-out',
          down ? '-right-px left-0 inset-y-0 origin-top' : '-bottom-px top-0 inset-x-0 origin-left',
          state === 'idle' ? (down ? 'scale-y-0 duration-0' : 'scale-x-0 duration-0') : 'duration-300',
          !down && state !== 'idle' && 'delay-200',
          state === 'done' ? 'bg-soft' : 'bg-fox',
        )}
      />
    </span>
  )
}

/** A connection from one row of the grid to a later one: down from the first, then across into the second. */
export function Edge({ from, to, parent, child, state, className }: { from: number; to: number; parent: number | null; /** Left out when the line goes straight down into the next row. */ child?: number; state: EdgeState; className?: string }) {
  const x = trunk(parent)
  return (
    <span className={clsx('pointer-events-none relative col-start-1 @xl:col-start-2', className)} style={{ gridRow: `${from} / ${to}` }}>
      <Line down state={state} className="-bottom-(--port) top-(--port)" style={{ left: x }} />
      {child !== undefined && <Line state={state} className="top-[calc(100%+var(--port))]" style={{ left: x, width: `calc(${left(child)} - ${x})` }} />}
    </span>
  )
}

/** The way out: across to the right-hand side, and down to the summary. */
export function Exit({ from, to, depth, state }: { from: number; to: number; depth: number; state: EdgeState }) {
  return (
    <span className="pointer-events-none relative col-start-2 hidden @xl:block" style={{ gridRow: `${from} / ${to}` }}>
      <Line state={state} className="right-[calc(var(--in)+var(--drop))] top-(--port)" style={{ left: trunk(depth) }} />
      <Line down state={state} className="-bottom-4 right-[calc(var(--in)+var(--drop))] top-(--port)" />
    </span>
  )
}
