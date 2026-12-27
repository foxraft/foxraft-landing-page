'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { Icon, type IconName } from '@/components/ui/icon'
import { actors } from '@/data/actors'
import type { Actor } from '@/types'

const lanes: Actor[] = ['ai', 'automation', 'product', 'person']
const laneNames: Record<Actor, string> = { ai: 'AI', automation: 'Automation', product: 'Products and tools', person: 'Human expertise' }
const LANE = 94
const ROW = 66

export interface MappedWork {
  id: string
  /** The things that arrive. Odd ones need a person's judgement. */
  inputs: { icon: IconName; odd?: boolean }[]
  /** In order. Steps marked `odd` only happen to odd inputs. */
  steps: { by: Actor; name: string; odd?: boolean }[]
}

type Point = { x: number; y: number }

const curve = (a: Point, b: Point, wide: boolean) => {
  const mid = (a.x + b.x) / 2
  return wide ? `M${a.x} ${a.y}C${mid} ${a.y} ${mid} ${b.y} ${b.x} ${b.y}` : `M${a.x} ${a.y}L${b.x} ${b.y}`
}
/** The same curve as points, for the job that travels along it. */
const along = (a: Point, b: Point) => {
  const x: number[] = []
  const y: number[] = []
  for (let i = 0; i <= 12; i++) {
    const t = i / 12
    x.push(a.x + (b.x - a.x) * (1.5 * t * (1 - t) + t * t * t))
    y.push(a.y + (b.y - a.y) * (3 * t * t - 2 * t * t * t))
  }
  return { x, y }
}

/**
 * Kept for future platform pages; nothing uses it yet.
 * Who does what, and when. Wide: one lane each for AI, automation, products and people,
 * with the work crossing between them. Narrow: the same steps down a single line.
 */
export function ExecutionMap({ work, item, position, onPick }: { work: MappedWork; item: number; position: number; onPick: (step: number) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const watcher = new ResizeObserver(([entry]) => setWidth(entry!.contentRect.width))
    watcher.observe(box.current!)
    return () => watcher.disconnect()
  }, [])

  const wide = width >= 600
  const input = work.inputs[item]!
  const steps = work.steps
  const height = wide ? LANE * lanes.length : ROW * steps.length + 40

  const node = (index: number): Point => {
    if (!wide) return { x: 22, y: 20 + ROW * index + ROW / 2 }
    return { x: ((index + 0.5) / steps.length) * width, y: lanes.indexOf(steps[index]!.by) * LANE + 58 }
  }
  const last = steps.length - 1
  const entry: Point = wide ? { x: 0, y: node(0).y } : { x: 22, y: 0 }
  const exit: Point = wide ? { x: width, y: node(last).y } : { x: 22, y: height }

  const plain = steps.map((_, index) => index).filter((index) => !steps[index]!.odd)
  const detour = steps.map((_, index) => index)
  const route = input.odd ? detour : plain
  const stops = [entry, ...route.map(node), exit]
  const pairs = (list: number[]) => list.slice(1).map((to, index) => [list[index]!, to] as const)
  const routeOf = (list: number[]) => pairs(list).map(([a, b]) => curve(node(a), node(b), wide)).join('')
  const from = stops[Math.max(0, position - 1)]!
  const to = stops[Math.min(position, stops.length - 1)]!
  const path = along(from, to)

  return (
    <div ref={box} className="relative" style={{ height: width ? height : undefined, minHeight: LANE * lanes.length }}>
      {wide && lanes.map((lane, index) => (
        <div key={lane} className={clsx('absolute inset-x-0', index > 0 && 'border-t border-line')} style={{ top: index * LANE, height: LANE }}>
          <p className="flex items-center gap-2 px-4 pt-2.5 text-[0.9375rem] text-soft"><Icon name={actors[lane].icon} size={16} />{laneNames[lane]}</p>
        </div>
      ))}

      {width > 0 && (
        <svg width={width} height={height} className="absolute inset-0" fill="none" aria-hidden="true">
          <g className="stroke-ink/25" strokeWidth="1.5">
            <path d={curve(entry, node(0), wide) + routeOf(plain) + curve(node(last), exit, wide)} />
            <path d={routeOf(detour)} strokeDasharray="4 5" />
          </g>
          {stops.slice(1).map((stop, index) =>
            index < position ? (
              <motion.path
                key={`${work.id}-${item}-${index}`}
                d={curve(stops[index]!, stop, wide)}
                className="stroke-fox"
                strokeWidth="3"
                initial={{ pathLength: index === position - 1 ? 0 : 1 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: 'linear' }}
              />
            ) : null,
          )}
        </svg>
      )}

      {width > 0 && (
        <ol>
          {steps.map((step, index) => {
            const at = node(index)
            const order = route.indexOf(index) + 1
            const now = order > 0 && order === position
            const done = order > 0 && order < position
            return (
              <li key={`${work.id}-${index}`}>
                <button
                  type="button"
                  onClick={() => onPick(index)}
                  aria-current={now ? 'step' : undefined}
                  className={clsx('group absolute flex items-center', wide ? '-translate-x-1/2 -translate-y-1/2' : 'right-0 -translate-y-1/2 gap-4 text-left')}
                  style={wide ? { left: at.x, top: at.y } : { left: 0, top: at.y }}
                >
                  <span
                    className={clsx(
                      'flex h-11 items-center justify-center gap-2 rounded-md border text-[0.9375rem] font-medium transition-colors duration-300',
                      wide ? 'px-3.5' : 'w-11 shrink-0',
                      now ? 'border-ink bg-ink text-white' : done ? 'border-fox bg-paper' : 'border-ink/25 bg-white group-hover:border-ink',
                      step.odd && !input.odd && !now && 'border-dashed text-soft',
                    )}
                  >
                    {wide ? step.name : <Icon name={actors[step.by].icon} size={18} />}
                  </span>
                  {!wide && (
                    <span className={clsx('transition-colors', step.odd && !input.odd && 'text-soft')}>
                      <span className="block font-medium leading-tight">{step.name}</span>
                      <span className="block text-[0.9375rem] text-soft">{laneNames[step.by]}{step.odd && ', when it’s needed'}</span>
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ol>
      )}

      {width > 0 && position > 0 && (
        <motion.span
          key={`${work.id}-${item}-${position}`}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10"
          initial={{ x: path.x[0], y: path.y[0], opacity: 1 }}
          animate={{ x: path.x, y: path.y, opacity: position > route.length ? 1 : [1, 1, 0] }}
          transition={{ duration: 0.6, ease: 'linear', opacity: { duration: 0.75, times: [0, 0.8, 1] } }}
        >
          <span className="-ml-4 -mt-4 grid size-8 place-items-center rounded-sm border-2 border-fox bg-white">
            {position > route.length ? <FoxHead className="h-3.5 w-auto fill-fox" /> : <Icon name={input.icon} size={16} />}
          </span>
        </motion.span>
      )}
    </div>
  )
}
