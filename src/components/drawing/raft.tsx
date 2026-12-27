import { Box, flat, line, project, type Spot } from './iso'

/** One plank of the raft, centred on its own middle: 2.6 wide, 12 long. The marks say what it carries. */
export function Plank({ kind }: { kind: number }) {
  return (
    <g>
      <Box x={-1.3} y={-6} w={2.6} d={12} h={0.7} />
      {marks[kind]}
    </g>
  )
}

const top = 0.7
const dots: Spot[] = [[-0.7, -5, top], [0.6, -3.9, top], [-0.4, -1.6, top], [0.8, -0.2, top], [-0.7, 1.2, top], [0.3, 4, top], [0.8, 5, top]]

const marks = [
  /* Tables */
  <g key="tables">
    {[-5.6, -1.7, 2.2].map((y) => (
      <g key={y}>
        <path className="iso-mark" d={flat(-0.95, y, 1.9, 3.3, top)} />
        <path className="iso-mark" d={[0.65, 1.3, 1.95, 2.6].map((at) => line([-0.95, y + at, top], [0.95, y + at, top])).join('') + line([-0.2, y, top], [-0.2, y + 3.3, top])} />
      </g>
    ))}
  </g>,
  /* Windows */
  <g key="windows">
    {[-5.5, -2.3, 3.4].map((y, i) => (
      <g key={y}>
        <Box x={-0.9} y={y} z={top} w={1.8} d={2} h={[0.5, 0.25, 0.35][i]!} />
        <path className="iso-mark" d={line([-0.5, y, top + [0.5, 0.25, 0.35][i]!], [-0.5, y + 2, top + [0.5, 0.25, 0.35][i]!])} />
      </g>
    ))}
  </g>,
  /* Linked facts */
  <g key="facts">
    <path className="iso-mark" d={[[0, 1], [0, 2], [2, 3], [3, 4], [5, 6]].map(([a, b]) => line(dots[a!]!, dots[b!]!)).join('')} />
    {dots.map((dot, i) => { const p = project(dot); return <circle key={i} cx={p.x} cy={p.y} r="5" className="iso-top" /> })}
  </g>,
  /* Racks */
  <g key="racks">{[-5.4, -4.2, -3, 2.7, 3.9].map((y) => <Box key={y} x={-0.95} y={y} z={top} w={1.9} d={0.5} h={1.1} />)}</g>,
  /* Hand-offs */
  <g key="handoffs">
    <path className="iso-mark" strokeDasharray="4 4" d={line([0, -5, top], [0, 5, top])} />
    {[-5.5, -3, -0.5, 2, 4.4].map((y) => <Box key={y} x={-0.5} y={y} z={top} w={1} d={1} h={0.18} />)}
  </g>,
]

export const PLANKS = 5
/** Where plank i sits when the raft is together. */
export const seat = (i: number): Spot => [-5.6 + i * 2.8, 0]

/** The two beams that hold the planks together. They pass over everything the planks carry. */
export const beams = [-1.55, 1.35]
export function Beam({ y }: { y: number }) {
  return <Box x={-7.3} y={y} z={top} w={14.6} d={0.75} h={0.5} className="iso-fox" />
}
