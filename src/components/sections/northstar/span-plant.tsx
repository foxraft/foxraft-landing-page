import clsx from 'clsx'
import { Box, flat, line, project, U, type Spot } from '@/components/drawing/iso'
import type { SourceId } from '@/data/northstar'
import type { ItemId, ThingId, Trace } from './span-model'
import styles from './span-stage.module.css'

/** The drawing is 720 wide, so each of the six sources above it stands over 120 of it. */
export const WIDE = 720
export const TALL = 374
const SCALE = 1.08
const ORIGIN = { x: 332, y: 86 }

const round = (value: number) => Math.round(value * 10) / 10
/** Where a point of the plant falls on the drawing. */
const spot = (at: Spot) => { const p = project(at); return { x: round(ORIGIN.x + p.x * SCALE), y: round(ORIGIN.y + p.y * SCALE) } }

/** The middle of everything that can be selected, for centring a smaller window on it. */
const middles: Record<ThingId, Spot> = {
  p207: [5.3, 5.9, 0.7], line2: [2.3, 4.1, 0.6], line1: [2.3, 2.5, 0.6], bk44: [2.55, 10.65, 0.5], rig: [11.8, 1.95, 0.9], order: [11.3, 3.95, 0.2],
  plant: [4.5, 3.8, 0.4], stores: [3, 10.4, 0.4], test: [12.1, 3.1, 0.4],
}
/** Moves the drawing until `id` sits at `x`, `y`. */
export const centre = (id: ThingId, x: number, y: number, zoom: number) => { const at = spot(middles[id]); return `translate(${round(x - at.x * zoom)}px, ${round(y - at.y * zoom)}px) scale(${zoom})` }

/** Left to right as the parts travel: bought, stored, fitted, run, shipped. */
export const ports: SourceId[] = ['procurement', 'erp', 'email', 'maintenance', 'sensors', 'schedule']
export const portX = (id: SourceId) => (ports.indexOf(id) + 0.5) * (WIDE / ports.length)

/** Data cables: down from the source to `bend`, along one of the drawing's own axes to `x`, then down to `end`. */
export const cables: { from: SourceId; to: ItemId; x: number; bend: number; end: number }[] = [
  { from: 'procurement', to: 'bk44', x: 88, bend: 36, end: 242 },
  { from: 'erp', to: 'bk44', x: 105, bend: 36, end: 244 },
  { from: 'email', to: 'p207', x: 300, bend: 60, end: 201 },
  { from: 'maintenance', to: 'p207', x: 310, bend: 30, end: 206 },
  { from: 'sensors', to: 'p207', x: 320, bend: 30, end: 211 },
  { from: 'sensors', to: 'line2', x: 420, bend: 62, end: 211 },
  { from: 'schedule', to: 'line2', x: 432, bend: 24, end: 217 },
  { from: 'schedule', to: 'line1', x: 467, bend: 62, end: 189 },
  { from: 'schedule', to: 'order', x: 545, bend: 92, end: 284 },
  { from: 'schedule', to: 'rig', x: 606, bend: 122, end: 224 },
]
const cablePath = ({ from, x, bend, end }: (typeof cables)[number]) => {
  const start = portX(from)
  return `M${start} 0V${bend}L${x} ${bend + Math.abs(start - x) / 2}V${end}`
}

/** `still` shows the lit cables in full at once, for the first look. After that each one draws itself when it lights. */
export function Cables({ now, still }: { now: Trace; still: boolean }) {
  const lit = (cable: (typeof cables)[number]) => now.sources.includes(cable.from) && now.ends.includes(cable.to)
  // Lit cables go over the resting ones, so a grey one never crosses them.
  return (
    <g fill="none">
      {cables.map((cable) => (
        <g key={cable.from + cable.to}>
          <path d={cablePath(cable)} className="stroke-edge/45" strokeWidth="1" />
          <circle cx={cable.x} cy={cable.end} r="2" className="fill-edge" />
        </g>
      ))}
      {cables.map((cable, i) => lit(cable) && (
        <g key={cable.from + cable.to}>
          <path d={cablePath(cable)} pathLength="100" className={clsx('stroke-fox', !still && styles.draw)} strokeWidth="1.75" />
          <path d={cablePath(cable)} pathLength="100" className="pulse stroke-ink motion-reduce:hidden" strokeWidth="2.5" style={{ animationDelay: `${(i % 4) * -0.9}s` }} />
          <circle cx={cable.x} cy={cable.end} r="3.5" className="fill-fox stroke-ground" strokeWidth="1.5" />
        </g>
      ))}
    </g>
  )
}

/**
 * The plant itself. Orange is data: the selection is solid, and what a selected source or place describes is edged in it.
 * White is dependency: the equipment on either side of the selection, and the routes between. The rest sits back.
 */
export function Plant({ now, onPick }: { now: Trace; onPick: (id: ItemId) => void }) {
  const look = (id: ItemId) => (now.at === id ? 'iso-fox' : now.ends.includes(id) ? 'iso-lit' : now.items.includes(id) ? styles.near : styles.rest)
  // A mouse can point at the drawing itself. Every item also has a real button, its label.
  const item = (id: ItemId) => ({ className: clsx(styles.pick, look(id)), onClick: () => onPick(id) })
  const route = (from: ItemId, to: ItemId) => now.routes && now.items.includes(from) && now.items.includes(to)

  return (
    <g className="iso" transform={`translate(${ORIGIN.x} ${ORIGIN.y}) scale(${SCALE})`}>
      <Slab on={now.at === 'plant'} x={0} y={0} w={9} d={7} />
      <Slab on={now.at === 'stores'} x={1} y={8.4} w={4.5} d={4} />
      <Slab on={now.at === 'test'} x={10} y={0.8} w={4.3} d={4.6} />

      <Route lit={route('bk44', 'p207')} path={[[4.6, 8.4], [4.6, 6.7]]} />
      <Route lit={route('line2', 'order')} path={[[8.8, 4.1], [10.3, 4.1]]} />

      <g className={styles.ghost}><Machining y={0.5} /></g>
      <g {...item('line1')}><Machining y={2} /></g>
      <g {...item('line2')}><Machining y={3.6} /></g>
      <g {...item('p207')}><Pump /></g>
      <Pipe lit={route('p207', 'line2')} />

      <Shelves />
      <g {...item('bk44')}><Kit /></g>

      <g {...item('rig')}><Rig /></g>
      <g {...item('order')}><Crates /></g>
    </g>
  )
}

export function Slab({ on, x, y, w, d }: { on?: boolean; x: number; y: number; w: number; d: number }) {
  return (
    <g className={on ? styles.slabOn : styles.slab}>
      <Box x={x} y={y} z={-0.22} w={w} d={d} h={0.22} />
      <path d={flat(x + 0.18, y + 0.18, w - 0.36, d - 0.36)} fill="none" stroke="var(--edge)" strokeWidth="1" opacity="0.5" />
    </g>
  )
}

/** A dependency on the floor: whatever it points to relies on whatever it leaves. */
export function Route({ lit, path }: { lit: boolean; path: [Spot, Spot] }) {
  const [a, b] = path
  const [dx, dy] = [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])]
  const wing = (side: number): Spot => [b[0] - dx * 0.35 + (dy ? side * 0.22 : 0), b[1] - dy * 0.35 + (dx ? side * 0.22 : 0)]
  return (
    <g fill="none" className={clsx('transition-[stroke] duration-300', lit ? 'stroke-ink' : 'stroke-edge')} strokeWidth={lit ? 2.5 : 1.5}>
      <path d={line(a, b)} strokeDasharray="6 4" className={lit ? styles.flow : undefined} />
      <path d={line(wing(-1), b, wing(1))} />
    </g>
  )
}

/** One machining line: a bed with three machines standing on it. */
export function Machining({ y }: { y: number }) {
  return (
    <g>
      <Box x={0.5} y={y} w={8.3} d={1} h={0.28} />
      <path className="iso-mark" d={line([0.5, y + 0.28, 0.28], [8.8, y + 0.28, 0.28]) + line([0.5, y + 0.72, 0.28], [8.8, y + 0.72, 0.28])} />
      {[1, 3.7, 6.4].map((x, i) => (
        <g key={x}>
          <Box x={x} y={y + 0.08} z={0.28} w={1.5} d={0.84} h={[0.95, 0.75, 0.95][i]!} />
          <path className="iso-mark" d={`${line([x + 0.25, y + 0.92, 0.95], [x + 1, y + 0.92, 0.95], [x + 1, y + 0.92, 0.55], [x + 0.25, y + 0.92, 0.55])}Z`} />
        </g>
      ))}
      {[2.75, 5.45, 8.05].map((x) => <Box key={x} x={x} y={y + 0.32} z={0.28} w={0.36} d={0.36} h={0.26} />)}
    </g>
  )
}

/** A drum lying along x. The 2:1 projection maps its end to a circle under a fixed matrix, so the drawing needs no trigonometry. */
function Drum({ x, y, z, r, l }: { x: number; y: number; z: number; r: number; l: number }) {
  const [a, b] = [project([x, y, z]), project([x + l, y, z])]
  // The two edges you see, and the line where the light stops.
  const [ex, ey, sy] = [round(0.7071 * r * U), round(1.0607 * r * U), round(0.3536 * r * U)]
  const end = (at: { x: number; y: number }, className: string) => <circle r={r * U} transform={`matrix(-1 0.5 0 -1 ${at.x} ${at.y})`} className={className} />
  return (
    <g>
      {end(a, 'iso-left')}
      <path fill="var(--left)" d={`M${a.x + ex} ${a.y - ey}L${b.x + ex} ${b.y - ey}L${b.x - ex} ${b.y + ey}L${a.x - ex} ${a.y + ey}Z`} />
      <path fill="var(--top)" d={`M${a.x + ex} ${a.y - ey}L${b.x + ex} ${b.y - ey}L${b.x - ex} ${b.y - sy}L${a.x - ex} ${a.y - sy}Z`} />
      <path className="iso-mark" d={`M${a.x + ex} ${a.y - ey}L${b.x + ex} ${b.y - ey}M${b.x - ex} ${b.y + ey}L${a.x - ex} ${a.y + ey}`} />
      {end(b, 'iso-right')}
    </g>
  )
}

/** P-207: a motor and its pump on one base. It shakes, because that's the whole story. */
export function Pump() {
  return (
    <g>
      <path d={flat(3.6, 4.95, 3.5, 1.9)} fill="none" className={styles.ring} />
      <Box x={3.9} y={5.25} w={2.8} d={1.3} h={0.2} />
      <g className={styles.shake}>
        <Box x={4.3} y={5.55} z={0.2} w={1.3} d={0.7} h={0.25} />
        <Drum x={4.1} y={5.9} z={0.86} r={0.44} l={0.16} />
        {[4.26, 4.52, 4.78, 5.04, 5.3].map((x) => <Drum key={x} x={x} y={5.9} z={0.86} r={0.4} l={0.26} />)}
        <Drum x={5.56} y={5.9} z={0.86} r={0.17} l={0.26} />
        <Drum x={5.82} y={5.9} z={0.86} r={0.6} l={0.36} />
        <Drum x={6.18} y={5.9} z={0.86} r={0.24} l={0.3} />
      </g>
    </g>
  )
}

/** The cooling pipe: up out of the pump, over, and down into Line 2. */
export function Pipe({ lit }: { lit: boolean }) {
  const d = line([6, 5.9, 1.46], [6, 5.9, 2], [6, 4.1, 2], [6, 4.1, 0.28])
  return (
    <g fill="none" strokeLinejoin="round">
      <path d={d} strokeWidth="6.5" className={lit ? 'stroke-ink' : 'stroke-edge'} />
      <path d={d} strokeWidth="4" className="stroke-paper" />
    </g>
  )
}

function Shelves() {
  return (
    <g className={styles.rest}>
      <Box x={1.4} y={8.65} w={2.8} d={0.8} h={1.7} />
      <path className="iso-mark" d={[0.45, 0.9, 1.35].map((z) => line([1.4, 9.45, z], [4.2, 9.45, z])).join('') + [2.33, 3.27].map((x) => line([x, 9.45, 0], [x, 9.45, 1.7])).join('')} />
    </g>
  )
}

/** The one bearing kit, on its pallet. */
function Kit() {
  const p = project([2.55, 10.65, 0.98])
  return (
    <g>
      <Box x={1.7} y={9.95} w={1.7} d={1.4} h={0.14} />
      <Box x={1.9} y={10.1} z={0.14} w={1.3} d={1.1} h={0.84} />
      <ellipse cx={p.x} cy={p.y} rx="14" ry="7" className="iso-mark" />
      <ellipse cx={p.x} cy={p.y} rx="6" ry="3" className="iso-mark" />
    </g>
  )
}

/** Test rig 3: a bench under a gantry. */
function Rig() {
  return (
    <g>
      <Box x={10.6} y={1.3} w={2.4} d={1.3} h={0.4} />
      <Box x={10.75} y={1.45} z={0.4} w={0.3} d={0.3} h={1.3} />
      <Box x={10.75} y={2.15} z={0.4} w={0.3} d={0.3} h={1.3} />
      <Box x={11.4} y={1.6} z={0.4} w={1} d={0.7} h={0.5} />
      <Box x={10.75} y={1.45} z={1.7} w={1.9} d={1} h={0.22} />
    </g>
  )
}

/** Order 5521: 24 places, with a crate on each of the 14 that are finished. */
export function Crates() {
  const cells = Array.from({ length: 24 }, (_, i) => ({ x: 10.55 + (i % 6) * 0.46, y: 3.2 + Math.floor(i / 6) * 0.46, done: (i % 6) * 4 + Math.floor(i / 6) < 14 }))
  return (
    <g>
      {cells.map(({ x, y, done }) => done
        ? <Box key={`${x}${y}`} x={x} y={y} w={0.38} d={0.38} h={0.36} />
        : <path key={`${x}${y}`} d={flat(x, y, 0.38, 0.38)} className="iso-mark" opacity="0.45" />)}
    </g>
  )
}
