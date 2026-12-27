'use client'

import clsx from 'clsx'
import { ArrowDown } from 'lucide-react'
import { useId, useState, type CSSProperties, type ReactNode } from 'react'
import { Box, flat, Ground, line, project, shift, U, type Spot } from '@/components/drawing/iso'
import { Live } from '@/components/drawing/live'

type SystemId = 'data' | 'models' | 'knowledge' | 'agents' | 'execution'

const names: Record<SystemId, string> = {
  data: 'Data infrastructure',
  models: 'Model infrastructure',
  knowledge: 'Knowledge systems',
  agents: 'Agent orchestration',
  execution: 'Operational execution',
}

interface Plan {
  view: { x: number; y: number; w: number; h: number }
  /** In drawing order, back to front. */
  systems: { id: SystemId; at: Spot; route: Spot[]; label: 'above' | 'below'; /** On narrow screens, names near an edge line up with the text. */ pin?: 'left' | 'right' }[]
}

const wide: Plan = {
  view: { x: -740, y: -345, w: 1440, h: 690 },
  systems: [
    { id: 'knowledge', at: [2, -12], route: [[2, -9.5], [2, -4.5]], label: 'above' },
    { id: 'agents', at: [12, -8], route: [[9.5, -8], [7, -8], [7, -2], [4.5, -2]], label: 'below' },
    { id: 'data', at: [-6, 14], route: [[-6, 11.5], [-6, 2], [-4.5, 2]], label: 'below' },
    { id: 'models', at: [2, 13.5], route: [[2, 11], [2, 4.5]], label: 'below' },
    { id: 'execution', at: [13.5, 2.5], route: [[4.5, 2.5], [11, 2.5]], label: 'below' },
  ],
}

const tall: Plan = {
  view: { x: -420, y: -400, w: 840, h: 975 },
  systems: [
    { id: 'data', at: [-13, -1], route: [[-10.5, -1], [-4.5, -1]], label: 'above', pin: 'left' },
    { id: 'knowledge', at: [-1, -13], route: [[-1, -10.5], [-1, -4.5]], label: 'above', pin: 'right' },
    { id: 'models', at: [2, 13], route: [[2, 10.5], [2, 4.5]], label: 'below', pin: 'left' },
    { id: 'agents', at: [13, 2], route: [[10.5, 2], [4.5, 2]], label: 'below', pin: 'right' },
    { id: 'execution', at: [16, 16], route: [[4.5, 3.9], [7.2, 3.9], [7.2, 16], [13.5, 16]], label: 'below' },
  ],
}

/** The earlier hero drawing, before the film: five systems laid out around one shared layer. Hovering a system lights it; selecting it, or its name, opens what it does. */
export function PlatformSite() {
  const [on, setOn] = useState<SystemId | null>(null)
  return (
    <Live className="relative mx-auto max-w-[98rem] lg:-mt-[min(14.5rem,15.5vw)]">
      <Drawing plan={wide} on={on} setOn={setOn} className="max-lg:hidden" />
      <Drawing plan={tall} on={on} setOn={setOn} className="mt-12 lg:hidden" />
    </Live>
  )
}

function Drawing({ plan, on, setOn, className }: { plan: Plan; on: SystemId | null; setOn: (id: SystemId | null) => void; className?: string }) {
  const { view } = plan
  const fade = useId()
  const [used, setUsed] = useState(false)
  const place = (spot: Spot, dy = 0): CSSProperties => {
    const p = project(spot)
    return { left: `${((p.x - view.x) / view.w) * 100}%`, top: `${((p.y + dy - view.y) / view.h) * 100}%` }
  }
  return (
    <div className={clsx('relative', className)}>
      <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} className="iso block w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id={`${fade}-tone`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={view.y - 40} y2={view.y + 300}><stop stopColor="#000" /><stop offset="1" stopColor="#fff" /></linearGradient>
          <mask id={fade} maskUnits="userSpaceOnUse" x="-1800" y="-700" width="3600" height="1500"><rect x="-1800" y="-700" width="3600" height="1500" fill={`url(#${fade}-tone)`} /></mask>
        </defs>
        <g mask={`url(#${fade})`}><Ground /></g>
        {plan.systems.map((system) => <Route key={system.id} spots={system.route} lit={on === system.id} />)}
        {plan.systems.filter((system) => system.at[0] + system.at[1] < 0).map(draw)}
        <Core lit={on !== null} />
        {plan.systems.filter((system) => system.at[0] + system.at[1] >= 0).map(draw)}
      </svg>
      <ul>
        {plan.systems.map(({ id, at, label, pin }) => (
          <li
            key={id}
            className={clsx('absolute whitespace-nowrap', !pin && '-translate-x-1/2', label === 'above' && '-translate-y-full')}
            style={{ ...(label === 'above' ? place([at[0], at[1], 5.4]) : place([at[0] + 2.5, at[1] + 2.5], 8)), ...(pin && { left: pin === 'left' ? 'max(0.75rem, 2.5vw)' : 'auto', right: pin === 'right' ? 'max(0.75rem, 2.5vw)' : 'auto' }) }}
          >
            <a
              href={`#capability-${id}`}
              data-on={on === id}
              className={clsx('chip flex min-h-10 items-center gap-2 px-2.5 py-1.5 text-sm sm:px-3 sm:text-[0.9375rem]', id === 'agents' && !used && 'nudge')}
              onClick={() => setUsed(true)}
              onPointerEnter={() => setOn(id)}
              onPointerLeave={() => setOn(null)}
              onFocus={() => setOn(id)}
              onBlur={() => setOn(null)}
            >
              {names[id]} <ArrowDown size={15} aria-hidden="true" className="shrink-0 text-fox max-sm:hidden" />
            </a>
          </li>
        ))}
        <li className="absolute -translate-x-1/2 whitespace-nowrap px-2 py-1.5 text-[0.9375rem] font-medium text-fox sm:text-base" style={place([4.5, 4.5], 8)}>
          Intelligence layer
        </li>
      </ul>
    </div>
  )

  function draw({ id, at }: Plan['systems'][number]) {
    const Shape = shapes[id]
    return (
      <g key={id} transform={shift(at)} className={clsx('cursor-pointer', on === id && 'iso-lit')} onClick={() => { window.location.hash = `capability-${id}` }} onPointerEnter={() => setOn(id)} onPointerLeave={() => setOn(null)}>
        <Box x={-2.5} y={-2.5} w={5} d={5} h={0.3} />
        <Shape />
      </g>
    )
  }
}

/** A conduit in the ground with a signal moving along it. */
function Route({ spots, lit }: { spots: Spot[]; lit: boolean }) {
  const d = line(...spots)
  return (
    <g fill="none" strokeLinejoin="round">
      <path d={d} strokeWidth="11" className={clsx('transition-[stroke] duration-300', lit ? 'stroke-fox' : 'stroke-[#4a5156]')} />
      <path d={d} strokeWidth="9" className="stroke-night" />
      <path d={d} strokeWidth="3" pathLength={100} className="pulse stroke-fox" />
    </g>
  )
}

/* The cells of the top plate: 0 flat, 1 raised, 2 orange. */
const cells = ['010010', '102001', '010120', '021010', '100102', '010010']

function Core({ lit }: { lit: boolean }) {
  return (
    <g>
      <Box x={-4.5} y={-4.5} w={9} d={9} h={0.35} />
      <Box x={-4.5} y={-4.5} z={0.95} w={9} d={9} h={0.35} />
      <Box x={-4.5} y={-4.5} z={1.9} w={9} d={9} h={0.35} className={clsx(lit && 'iso-lit')} />
      {cells.flatMap((row, i) =>
        [...row].map((kind, j) => {
          const x = -4.05 + i * 1.38
          const y = -4.05 + j * 1.38
          if (kind === '0') return <path key={`${i}${j}`} className="iso-mark" opacity="0.7" d={flat(x, y, 1.2, 1.2, 2.25)} />
          return <Box key={`${i}${j}`} x={x} y={y} z={2.25} w={1.2} d={1.2} h={kind === '2' ? 0.5 : 0.28} className={clsx(kind === '2' && 'iso-fox')} />
        }),
      )}
    </g>
  )
}

/* ---------- The five systems, each drawn around its own centre ---------- */

function Stores() {
  const towers = [[-2, -2, 5], [0.2, -2, 3], [-2, 0.2, 4], [0.2, 0.2, 2]] as const
  return towers.flatMap(([x, y, count]) =>
    Array.from({ length: count }, (_, level) => <Box key={`${x}${y}${level}`} x={x} y={y} z={0.3 + level * 0.78} w={1.8} d={1.8} h={0.56} />),
  )
}

function Blades() {
  return Array.from({ length: 5 }, (_, i) => {
    const x = -2.1 + i * 0.92
    return (
      <g key={i}>
        <Box x={x} y={-2} z={0.3} w={0.46} d={4} h={2.9} />
        <path className="iso-mark" d={[0.9, 1.5, 2.1].map((z) => line([x + 0.46, -1.6, z], [x + 0.46, 1.6, z])).join('')} />
        <path d={line([x + 0.46, -1.6, 2.75], [x + 0.46, -1, 2.75])} className="blink stroke-fox" strokeWidth="2" style={{ animationDelay: `${i * -0.9}s` }} />
      </g>
    )
  })
}

const nodes: Spot[] = [[-1.7, -1.7, 3.4], [1.2, -1.8, 2.3], [-0.2, 0, 4.3], [-1.8, 1.6, 2.1], [1.7, 1.2, 3], [0.2, 2, 1.4]]
const links = [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5], [1, 4]] as const

function Graph() {
  return (
    <g>
      {nodes.map(([x, y, z], i) => <path key={i} className="iso-mark" strokeDasharray="2 3" d={line([x, y, 0.3], [x, y, z])} />)}
      <path className="iso-mark" style={{ stroke: 'var(--color-ash)' }} d={links.map(([a, b]) => line(nodes[a]!, nodes[b]!)).join('')} />
      {nodes.map((node, i) => {
        const p = project(node)
        return <circle key={i} cx={p.x} cy={p.y} r={i === 2 ? 8 : 5.5} className={i === 2 ? 'fill-fox' : 'fill-ink'} />
      })}
    </g>
  )
}

function Tracks() {
  return [-2, -0.95, 0.1, 1.15].map((y, i) => (
    <g key={y}>
      <path className="iso-mark" d={flat(-2.2, y, 4.4, 0.8, 0.3)} />
      <g className="glide" style={{ '--run-x': `${3.4 * U}px`, '--run-y': `${1.7 * U}px`, animationDelay: `${i * -1.7}s` } as CSSProperties}>
        <Box x={-2.1} y={y + 0.1} z={0.3} w={0.7} d={0.6} h={0.75} className={clsx(i === 1 && 'iso-fox')} />
      </g>
    </g>
  ))
}

function Steps() {
  return [2.9, 2.3, 1.7, 1.1, 0.5].map((h, i) => <Box key={h} x={-2.1 + i * 0.86} y={-2} z={0.3} w={0.72} d={4} h={h} />)
}

const shapes: Record<SystemId, () => ReactNode> = { data: Stores, models: Blades, knowledge: Graph, agents: Tracks, execution: Steps }
