'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'
import { Live } from '@/components/drawing/live'
import { depths, heights, islands, sea } from '@/components/sections/home/story-coast'
import type { RouteId } from '@/data/stories'
import { STILL, useMedia } from '@/lib/use-media'

type Point = readonly [x: number, y: number]

const W = 1248, H = 740
const whole = (value: number) => Math.round(value * 10) / 10

/** A smooth line through a few points, and its length. */
function curve(points: Point[]) {
  let d = `M${points[0]!.join(' ')}`, length = 0
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(0, i - 1)]!, b = points[i]!, c = points[i + 1]!, e = points[Math.min(points.length - 1, i + 2)]!
    const p = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6] as const
    const q = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6] as const
    d += `C${[...p, ...q, ...c].map(whole).join(' ')}`
    let last: Point = b
    for (let step = 1; step <= 12; step++) {
      const t = step / 12, u = 1 - t
      const at = [0, 1].map((k) => u * u * u * b[k]! + 3 * u * u * t * p[k]! + 3 * u * t * t * q[k]! + t * t * t * c[k]!) as unknown as Point
      length += Math.hypot(at[0] - last[0], at[1] - last[1])
      last = at
    }
  }
  return { d, length: Math.round(length) }
}

const DEPOT: Point = [498, 372], PORT: Point = [606, 507], NORTH: Point = [680, 231], HARBOR: Point = [1113, 445], CUSTOMERS: Point = [1182, 322]

const toPort = [DEPOT, [522, 424], [560, 468], PORT] satisfies Point[]
const byRoad = [DEPOT, [530, 312], [600, 268], NORTH] satisfies Point[]
const byRail = [DEPOT, [476, 300], [492, 226], [548, 164], [580, 98], [664, 58], [782, 66], [884, 40], [1000, 60], [1082, 112], [1130, 168], [1178, 226], CUSTOMERS] satisfies Point[]
const crossing = [PORT, [690, 480], [800, 474], [920, 482], [1030, 474], HARBOR] satisfies Point[]
const northCrossing = [NORTH, [716, 262], [738, 344], [815, 380], [930, 374], [1030, 404], HARBOR] satisfies Point[]
const lastLeg = [HARBOR, [1162, 398], CUSTOMERS] satisfies Point[]

const legs: { id: string; routes: RouteId[]; kind: 'road' | 'sea' | 'rail'; d: string }[] = [
  { id: 'to-port', routes: ['planned'], kind: 'road', d: curve(toPort).d },
  { id: 'crossing', routes: ['planned'], kind: 'sea', d: curve(crossing).d },
  { id: 'by-road', routes: ['north'], kind: 'road', d: curve(byRoad).d },
  { id: 'north-crossing', routes: ['north'], kind: 'sea', d: curve(northCrossing).d },
  { id: 'last-leg', routes: ['planned', 'north'], kind: 'road', d: curve(lastLeg).d },
  { id: 'by-rail', routes: ['rail'], kind: 'rail', d: curve(byRail).d },
]

/** What moves on each route: `count` containers nose to tail, the six urgent ones first. */
const convoys: Partial<Record<RouteId, { d: string; length: number; size: number; gap: number; others: number }>> = {
  rail: { ...curve(byRail), size: 8, gap: 3, others: 0 },
  north: { ...curve([...byRoad, ...northCrossing.slice(1), ...lastLeg.slice(1)]), size: 5, gap: 2.5, others: 25 },
}
const dashes = (count: number, size: number, gap: number) => Array.from({ length: count }, (_, i) => `${size} ${i < count - 1 ? gap : 9999}`).join(' ')

/** The depot yard: 31 containers, the six urgent ones first. */
const yard = Array.from({ length: 31 }, (_, i) => ({ x: 416 + (i % 8) * 9, y: 384 + Math.floor(i / 8) * 9 }))

/**
 * The part of the map in view is a box: `--bx` and `--by` are its corner, `--bw` and `--bh` its size, in map units.
 * On a phone the full map is turned on its side, so that the journey runs down the screen.
 */
const views = {
  brief: 'aspect-[850/740] [--bx:390] [--by:0] [--bw:850] [--bh:740] sm:aspect-[3/2] sm:[--bx:400] sm:[--by:8] sm:[--bw:840] sm:[--bh:560]',
  full: 'aspect-[640/910] overflow-clip [--bx:16] [--by:380] [--bw:640] [--bh:910] sm:aspect-[3/2] sm:[--bx:330] sm:[--by:16] sm:[--bw:960] sm:[--bh:640]',
}
const place = 'left-[calc((var(--px)-var(--bx))/var(--bw)*100%)] top-[calc((var(--py)-var(--by))/var(--bh)*100%)]'

function Label({ at: [x, y], name, children, className, strong, turned }: { at: Point; name: string; children?: ReactNode; className?: string; strong?: boolean; turned?: boolean }) {
  return (
    <div style={{ '--x': x, '--y': y } as CSSProperties} className={clsx('absolute [--px:var(--x)] [--py:var(--y)]', turned && 'max-sm:[--px:var(--y)] max-sm:[--py:var(--x)]', place)}>
      <p className={clsx('absolute w-max text-sm leading-tight', className)}>
        <span className={clsx('block font-medium transition-colors duration-300', strong ? 'text-ink' : 'text-ink/80')}>{name}</span>
        {children && <span className="block text-soft">{children}</span>}
      </p>
    </div>
  )
}

const on = 'opacity-100', off = 'opacity-0'
const fade = 'transition-opacity duration-300'

/** An invented gulf with three ways across it. The chosen route is drawn in, and the containers move along it. `brief` names three places, and runs on past its box. */
export function RouteMap({ route, brief }: { route: RouteId; brief?: boolean }) {
  const still = useMedia(STILL)
  const convoy = convoys[route]
  const staying = route === 'planned' ? 31 : route === 'rail' ? 25 : 0

  return (
    <Live className={clsx('relative w-full', brief ? views.brief : views.full)}>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        className="absolute left-[calc(var(--bx)/var(--bw)*-100%)] top-[calc(var(--by)/var(--bh)*-100%)] w-[calc(1248/var(--bw)*100%)] max-w-none overflow-visible [&_path]:[vector-effect:non-scaling-stroke]"
      >
        <defs>
          <pattern id="route-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" strokeWidth="2.5" className="stroke-fox" /></pattern>
        </defs>
        <g className={brief ? undefined : 'max-sm:[transform:matrix(0,1,1,0,0,0)]'}>
          <g className="stroke-line" opacity="0.55">{heights.map((d, i) => <path key={i} d={d} />)}</g>
          <path d={sea} className="fill-[#121415]" />
          <g className="stroke-line">{depths.map((d, i) => <path key={i} d={d} opacity={whole(0.95 - i * 0.12)} />)}</g>
          <path d={islands} className="fill-paper" />
          <path d={sea + islands} strokeWidth="1.25" className="stroke-edge" />

          {/* The port is shut by wind */}
          <g className={clsx(fade, route === 'planned' ? on : 'opacity-60')}>
            <circle cx={PORT[0]} cy={PORT[1]} r="52" fill="url(#route-hatch)" opacity="0.5" />
            <circle cx={PORT[0]} cy={PORT[1]} r="52" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="stroke-fox" />
          </g>
          <path d={[[690, 556], [734, 520], [742, 600], [664, 590], [700, 640]].map(([x, y]) => `M${x} ${y}h22m-4 0 5-8m-10 8 5-8`).join('')} strokeWidth="1.25" className="stroke-soft" />

          {/* Every route, quietly */}
          {legs.map(({ id, kind, d, routes }) => (
            <g key={id} className={clsx(fade, routes.includes(route) ? off : 'opacity-70')}>
              <path d={d} strokeWidth="1.5" strokeDasharray={kind === 'sea' ? '2 6' : undefined} className="stroke-soft" />
              {kind === 'rail' && <path d={d} strokeWidth="7" strokeDasharray="1.5 9" className="stroke-soft" />}
            </g>
          ))}

          {/* The chosen one */}
          <g key={route}>
            {legs.filter(({ routes }) => routes.includes(route)).map(({ id, kind, d }) => {
              const blocked = route === 'planned' && id !== 'to-port'
              return (
                <motion.g key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                  <path d={d} strokeWidth={blocked ? 2 : 3} strokeDasharray={blocked ? '3 8' : undefined} className="stroke-fox" />
                  {kind === 'rail' && <path d={d} strokeWidth="9" strokeDasharray="2 9" className="stroke-fox" />}
                </motion.g>
              )
            })}
            {convoy && [{ count: 6, skip: 0, colour: 'stroke-fox' }, { count: convoy.others, skip: 6, colour: 'stroke-ink' }].filter(({ count }) => count).map(({ count, skip, colour }) => {
              const pitch = convoy.size + convoy.gap
              const tail = (head: number) => -whole(head - (skip + count) * pitch)
              return (
                <g key={skip}>
                  {['stroke-ground', colour].map((stroke, layer) => (
                    <motion.path
                      key={stroke}
                      d={convoy.d}
                      strokeWidth={layer ? 9 : 14}
                      strokeDasharray={layer ? dashes(count, convoy.size, convoy.gap) : `${count * pitch} 9999`}
                      style={{ vectorEffect: 'none' }}
                      className={stroke}
                      initial={{ strokeDashoffset: tail(0) }}
                      animate={{ strokeDashoffset: tail(convoy.length - 14) }}
                      transition={still ? { duration: 0 } : { duration: 1.6, ease: [0.45, 0, 0.15, 1] }}
                    />
                  ))}
                </g>
              )
            })}
          </g>

          {/* The yard */}
          {yard.map(({ x, y }, i) => {
            const here = i >= 31 - staying
            return <rect key={i} x={x} y={y} width="6.5" height="6.5" strokeWidth="1" vectorEffect="non-scaling-stroke" className={clsx('transition-[fill,stroke] duration-300', here ? (i < 6 ? 'fill-fox stroke-fox' : 'fill-ink stroke-ink') : 'fill-transparent stroke-soft')} />
          })}

          {[DEPOT, NORTH, HARBOR, CUSTOMERS].map(([x, y]) => <rect key={x} x={x - 6} y={y - 6} width="12" height="12" strokeWidth="2" vectorEffect="non-scaling-stroke" className="fill-ground stroke-ink" />)}
          <rect x={PORT[0] - 9} y={PORT[1] - 9} width="18" height="18" className="fill-fox" />
          <path d={`M${PORT[0] - 4} ${PORT[1] - 4}l8 8m0-8l-8 8`} strokeWidth="2" className="stroke-coal" />
        </g>
      </svg>

      {brief ? (
        <>
          <Label at={DEPOT} name="Depot" strong className="-right-0.5 top-6 sm:bottom-2 sm:right-3 sm:top-auto" />
          <Label at={PORT} name="Port" strong className="-top-2 right-8 lg:right-16" />
          <Label at={CUSTOMERS} name="Customers" strong className="-top-2 right-3 text-right" />
        </>
      ) : (
        <>
          <Label turned at={DEPOT} name="Depot" strong className="bottom-5 right-2 text-right sm:bottom-0 sm:right-5">{staying === 31 ? '31 containers' : staying ? '25 stay put' : 'All 31 leave'}</Label>
          <Label turned at={PORT} name="Port" strong className="bottom-9 -translate-x-1/2 text-center sm:-top-3 sm:bottom-auto sm:right-[3.2rem] sm:translate-x-0 sm:text-right">Shut<span className="max-sm:hidden"> until Thursday</span></Label>
          <Label turned at={NORTH} name="North port" strong={route === 'north'} className="bottom-3 left-0 sm:left-3">Open</Label>
          <Label turned at={HARBOR} name="Harbor" strong={route !== 'rail'} className="left-4 top-1" />
          <Label turned at={CUSTOMERS} name="Customers" strong className="-right-11 top-3 text-center sm:-top-2 sm:right-4 sm:text-right">Due Wed 18:00</Label>
          <Label turned at={[884, 40]} name="Night train" strong={route === 'rail'} className="left-4 top-0 sm:-left-8 sm:top-4">Eight places free</Label>
        </>
      )}
    </Live>
  )
}
