import clsx from 'clsx'
import { partNames, type CapabilityId } from '@/data/platform'
import { Box, flat, line, project, type Spot } from './iso'

const SIZE = 7
const GAP = 3
const plates: CapabilityId[] = ['data', 'models', 'knowledge', 'agents', 'execution']
const posts: Spot[] = [[-3.9, -3.9], [3.9, -3.9], [-3.9, 3.9], [3.9, 3.9]]
const height = GAP * (plates.length - 1) + 1.4

/** The platform pulled apart into its layers. The ones in `parts` are lit; with none, the whole drawing rests in grey. Governance is the frame that holds the rest. */
export function Stack({ parts, className }: { parts: CapabilityId[]; className?: string }) {
  const resting = parts.length === 0
  const framed = parts.includes('governance')
  const frame = clsx('transition-[stroke] duration-500', framed ? 'stroke-fox' : resting ? 'stroke-edge' : 'stroke-line')
  const post = ([x, y]: Spot) => <path key={`${x}${y}`} d={line([x, y, -0.6], [x, y, height])} fill="none" strokeWidth="1.5" className={frame} />
  return (
    <svg viewBox="-212 -500 545 625" className={clsx('iso block', className)} role="img" aria-label={resting ? 'Five layers, held in a frame of governance' : `Uses ${parts.map((id) => partNames[id].toLowerCase()).join(', ')}`}>
      <path d={flat(-3.9, -3.9, 7.8, 7.8, -0.6)} fill="none" strokeWidth="1.5" className={frame} />
      {posts.slice(0, 1).map(post)}
      {plates.map((id, i) => {
        const on = parts.includes(id)
        const z = i * GAP
        const end = project([SIZE / 2, -SIZE / 2, z])
        return (
          <g key={id}>
            <g className={clsx('transition-opacity duration-500', on ? 'iso-lit' : !resting && 'opacity-45')}>
              <Box x={-SIZE / 2} y={-SIZE / 2} z={z} w={SIZE} d={SIZE} h={0.35} />
              <Marks id={id} z={z + 0.35} />
            </g>
            <text x={end.x + 34} y={end.y + 7} className={clsx('text-[21px] transition-[fill] duration-500', on || resting ? 'fill-ink font-medium' : 'fill-soft')}>{partNames[id]}</text>
          </g>
        )
      })}
      {posts.slice(1).map(post)}
      <path d={flat(-3.9, -3.9, 7.8, 7.8, height)} fill="none" strokeWidth="1.5" className={frame} />
      <text x="0" y="-474" textAnchor="middle" className={clsx('text-[21px] font-medium transition-[fill] duration-500', framed || resting ? 'fill-ink' : 'fill-soft')}>Governance</text>
    </svg>
  )
}

/** What each layer carries, seen from above. */
function Marks({ id, z }: { id: CapabilityId; z: number }) {
  if (id === 'data') return [-2.6, -0.9, 0.8].map((x) => <Box key={x} x={x} y={-2.6} z={z} w={1.3} d={5.2} h={0.25} />)
  if (id === 'models') return [-2.6, -1.4, -0.2, 1, 2.2].map((x) => <Box key={x} x={x} y={-2.2} z={z} w={0.4} d={4.4} h={1} />)
  if (id === 'knowledge') {
    const dots: Spot[] = [[-2.2, -1.8, z], [0.4, -2.3, z], [2.2, -0.4, z], [-0.6, 0.3, z], [-2.1, 2, z], [1.5, 2.2, z]]
    return (
      <>
        <path className="iso-mark" d={[[0, 1], [0, 3], [1, 2], [2, 3], [3, 4], [3, 5], [2, 5]].map(([a, b]) => line(dots[a!]!, dots[b!]!)).join('')} />
        {dots.map((dot, i) => { const p = project(dot); return <circle key={i} cx={p.x} cy={p.y} r="5" className="iso-top" /> })}
      </>
    )
  }
  if (id === 'agents')
    return [-2.4, -0.7, 1].map((y, i) => (
      <g key={y}>
        <path className="iso-mark" d={flat(-2.7, y, 5.4, 1.2, z)} />
        <Box x={-2.4 + i * 1.7} y={y + 0.2} z={z} w={0.9} d={0.8} h={0.8} />
      </g>
    ))
  return [2, 1.5, 1, 0.5].map((h, i) => <Box key={h} x={-2.5 + i * 1.3} y={-2.3} z={z} w={1.1} d={4.6} h={h} />)
}
