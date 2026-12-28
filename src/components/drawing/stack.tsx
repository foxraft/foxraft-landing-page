import clsx from 'clsx'
import { capabilities, partNames, type CapabilityId } from '@/data/platform'
import { Box, flat, line, project, shift, U, type Spot } from './iso'

/** Top to bottom, the same as every list of the layers. */
const order = capabilities.map(({ id }) => id)
const last = order.length - 1

const HALF = 3.5
/** Governance is wider and thicker than the rest, because they stand on it. */
const BASE = 4.05
const GAP = 4
const PITCH = GAP * U

/** Posts at the two sides only. One in front would cut across what the plates carry. */
const posts: Spot[] = [[HALF, -HALF], [-HALF, HALF]]

const half = (id: CapabilityId) => (id === 'governance' ? BASE : HALF)
const rise = (id: CapabilityId) => (last - order.indexOf(id)) * GAP

/** The box around the plates in which each one is level with the middle of its own sixth, so a list of six equal rows beside it lines up. */
const REACH = 292
const levels = `${-BASE * 2 * U - 2} ${-(last + 0.5) * PITCH} ${BASE * 2 * U + 2 + REACH} ${order.length * PITCH}`

interface LayersProps {
  /** The layers that are lit. With none, the drawing rests in grey. */
  lit: CapabilityId[]
  /** Sends a signal along the lit connections. Needs a `Live` around it. */
  moving?: boolean
  /** For pointing at the plates themselves. A list beside the drawing does the same for the keyboard. */
  onPoint?: (id: CapabilityId) => void
  onPick?: (id: CapabilityId) => void
}

function Layers({ lit, moving, onPoint, onPick }: LayersProps) {
  const resting = lit.length === 0
  const lowest = Math.max(...lit.map((id) => order.indexOf(id)))
  const governed = lit.includes('governance')
  const post = clsx('transition-[stroke] duration-500', governed ? 'stroke-fox' : 'stroke-edge/60')
  const wire = (on: boolean) => clsx('transition-[stroke,opacity] duration-500', on ? 'stroke-fox' : resting ? 'stroke-edge' : 'stroke-edge/50')
  /**
   * Work goes down the left side, from each layer to the next, and comes back up the right. One lit layer lights what
   * reaches it and what leaves it. Several light the way between them. Governance isn't a step, so it lights its posts.
   */
  const steps = lit.filter((id) => id !== 'governance').map((id) => order.indexOf(id)).sort()
  const first = steps[0] ?? -1
  const end = steps.at(-1) ?? -1
  const hands = (from: number) => (first === end ? from === first || from + 1 === first : from >= first && from < end)
  const returns = first === end ? first === 0 || first === last - 1 : first === 0 && end === last - 1

  return (
    <>
      {[...order].reverse().map((id) => {
        const index = order.indexOf(id)
        const z = rise(id)
        const on = lit.includes(id)
        const h = id === 'governance' ? 0.9 : 0.35
        const size = half(id)
        return (
          <g key={id}>
            {/* What stands on the plate below, drawn before this one covers it. */}
            {index < last && posts.map(([x, y]) => (
              <path key={`${x}${y}`} d={line([x, y, z - GAP], [x, y, z])} fill="none" strokeWidth="1.25" className={post} />
            ))}
            {index < last - 1 && <Hand from={z - h} to={z - GAP} className={wire(hands(index))} live={moving && hands(index)} />}
            <g
              className={clsx('transition-opacity duration-500', on && 'iso-lit [&_path]:[stroke-width:1.3]!', !on && index < lowest && 'opacity-60 [&_ellipse]:[fill-opacity:0] [&_path]:[fill-opacity:0.05]', onPick && 'cursor-pointer')}
              onPointerEnter={onPoint && ((event) => event.pointerType === 'mouse' && onPoint(id))}
              onClick={onPick && (() => onPick(id))}
            >
              <Box x={-size} y={-size} z={z - h} w={size * 2} d={size * 2} h={h} />
              <Marks id={id} z={z} />
              <text transform={`${shift([size - 1.05, size - 0.3, z])} matrix(1 0.5 -1 0.5 0 0)`} className={clsx('text-[24px] font-medium transition-[fill] duration-500', on ? 'fill-fox' : resting ? 'fill-ink' : 'fill-soft')}>{index + 1}</text>
            </g>
          </g>
        )
      })}
      {/* What happened comes back to the top as new data. */}
      <path d={line([HALF, 0.8, rise('execution') - 0.18], [HALF, 0.8, rise('data') - 0.18])} fill="none" strokeWidth="1.5" className={wire(returns)} />
      {moving && returns && <path pathLength={100} d={line([HALF, 0.8, rise('execution') - 0.18], [HALF, 0.8, rise('data') - 0.18])} fill="none" strokeWidth="3" className="pulse stroke-ink motion-reduce:hidden" />}
    </>
  )
}

function Hand({ from, to, className, live }: { from: number; to: number; className: string; live?: boolean }) {
  const d = line([-0.8, HALF, from], [-0.8, HALF, to])
  return (
    <>
      <path d={d} fill="none" strokeWidth="1.5" className={className} />
      {live && <path pathLength={100} d={d} fill="none" strokeWidth="3" className="pulse stroke-ink motion-reduce:hidden" />}
    </>
  )
}

/** The six plates and a rule from each to the right-hand edge, for a list that sits against it. */
export function StackLevels({ className, ...props }: LayersProps & { className?: string }) {
  return (
    <svg viewBox={levels} className={clsx('iso block overflow-visible', className)} aria-hidden="true">
      {order.map((id) => {
        const on = props.lit.includes(id)
        const start = project([half(id), -half(id), rise(id)])
        return <path key={id} d={`M${start.x} ${start.y}H${REACH}`} fill="none" strokeWidth="1.5" className={clsx('transition-[stroke] duration-300', on ? 'stroke-fox' : 'stroke-line')} />
      })}
      <Layers moving {...props} />
    </svg>
  )
}

/** The platform pulled apart into its six layers, named and numbered from the top. The ones in `parts` are lit; with none, the whole drawing rests in grey. */
export function Stack({ parts, className }: { parts: CapabilityId[]; className?: string }) {
  const resting = parts.length === 0
  return (
    <svg viewBox="-213 -640 610 772" className={clsx('iso block', className)} role="img" aria-label={resting ? `Six layers, from the top: ${order.map((id) => partNames[id]).join(', ')}` : `Uses ${parts.map((id) => partNames[id].toLowerCase()).join(', ')}`}>
      <Layers lit={parts} />
      {order.map((id, i) => {
        const on = resting || parts.includes(id)
        return (
          <text key={id} x={project([BASE, -BASE]).x + 12} y={-rise(id) * U + 8} className={clsx('text-[26px] transition-[fill] duration-500', on ? 'fill-ink font-medium' : 'fill-soft')}>
            <tspan className={on ? undefined : 'fill-soft'}>{i + 1}</tspan> <tspan dx="5">{partNames[id]}</tspan>
          </text>
        )
      })}
    </svg>
  )
}

/** One layer on its own, for a stack that's taken apart down the page. The box is a plate wide, with its corners at the sides. */
export function Plate({ id, lit, className }: { id: CapabilityId; lit?: boolean; className?: string }) {
  const h = id === 'governance' ? 0.9 : 0.35
  return (
    <svg viewBox="-184 -120 368 240" className={clsx('iso block', className)} aria-hidden="true">
      <g className={clsx(lit && 'iso-lit')}>
        <Box x={-HALF} y={-HALF} z={-h} w={HALF * 2} d={HALF * 2} h={h} />
        <Marks id={id} z={0} />
      </g>
    </svg>
  )
}

/** What each layer carries, seen from above. */
function Marks({ id, z }: { id: CapabilityId; z: number }) {
  // Six sources, and as many records in each as it happens to have.
  if (id === 'data') return [[-2.7, -2.4, 0.9], [-0.8, -2.4, 0.4], [1.1, -2.4, 0.65], [-2.7, 0, 0.3], [-0.8, 0, 0.75], [1.1, 0, 0.45]].map(([x, y, h]) => <Box key={`${x}${y}`} x={x!} y={y!} z={z} w={1.4} d={1.8} h={h!} />)
  if (id === 'models') return [-2.7, -1.6, -0.5, 0.6, 1.7].map((x) => <Box key={x} x={x} y={-2.5} z={z} w={0.55} d={4.4} h={1.05} />)
  if (id === 'knowledge') {
    const dots: Spot[] = [[-0.3, -0.3, z], [-2.5, -2.1, z], [0.4, -2.6, z], [2.5, -1, z], [-2.6, 0.7, z], [-0.9, 2.3, z], [1.6, 1.5, z]]
    return (
      <>
        <path className="iso-mark" d={[[0, 1], [0, 2], [0, 3], [0, 4], [0, 6], [4, 5], [5, 6], [2, 3]].map(([a, b]) => line(dots[a!]!, dots[b!]!)).join('')} />
        {dots.map((dot, i) => { const p = project(dot); return <ellipse key={i} cx={p.x} cy={p.y} rx={i ? 9 : 17} ry={i ? 4.5 : 8.5} className="iso-top" /> })}
      </>
    )
  }
  // Each agent has a track of its own.
  if (id === 'agents')
    return [-2.7, -1.1, 0.5].map((y, i) => (
      <g key={y}>
        <path className="iso-mark" d={flat(-2.7, y, 5.2, 1.1, z)} />
        <Box x={[-2.4, 0.9, -0.9][i]!} y={y + 0.15} z={z} w={0.9} d={0.8} h={0.8} />
      </g>
    ))
  if (id === 'execution') return [1.5, 1.15, 0.8, 0.45].map((h, i) => <Box key={h} x={-2.7 + i * 1.3} y={-2.5} z={z} w={1.1} d={4.4} h={h} />)
  // A line around everything, and the one way through it.
  return <path className="iso-mark" d={`${line([-2.9, 0.7, z], [-2.9, -2.9, z], [2.9, -2.9, z], [2.9, 2.9, z], [-2.9, 2.9, z], [-2.9, 1.9, z])}${flat(-1.6, -1.6, 3.2, 3.2, z)}`} />
}
