import type { ReactNode } from 'react'
import { Box, flat, line, project, type Spot } from '@/components/drawing/iso'

/** One small drawing per phase. They share a plot of ground, so the five read as one site being built. */
export function PhaseArt({ phase, className }: { phase: string; className?: string }) {
  return (
    <svg viewBox="-215 -215 430 345" className={`iso block ${className ?? ''}`} aria-hidden="true">
      <path className="iso-mark" strokeDasharray="4 5" style={{ stroke: 'var(--color-soft)' }} d={flat(-4, -4, 8, 8)} />
      {art[phase]}
    </svg>
  )
}

const slots = [[-3, -3], [0.5, -3], [-3, 0.5], [0.5, 0.5]] as const
const base = <Box x={-3.6} y={-3.6} w={7.2} d={7.2} h={0.3} />
const heights = [1.6, 1, 0.7, 1.9]
const Blocks = ({ lit = [] as number[] }) => slots.map(([x, y], i) => <Box key={i} x={x} y={y} z={0.3} w={2.5} d={2.5} h={heights[i]!} className={lit.includes(i) ? 'iso-fox' : undefined} />)

/** Survey stakes with sight lines between them. */
const stakes: Spot[] = [[-3, -2.6], [2.4, -3], [3, 1.6], [-0.4, 0.2], [-2.6, 3]]

const art: Record<string, ReactNode> = {
  understand: (
    <>
      <path className="iso-mark" d={Array.from({ length: 7 }, (_, i) => line([-3 + i, -4], [-3 + i, 4]) + line([-4, -3 + i], [4, -3 + i])).join('')} opacity="0.5" />
      <path d={line(stakes[0]!, stakes[1]!, stakes[2]!, stakes[4]!, stakes[0]!, stakes[3]!, stakes[2]!)} fill="none" className="stroke-fox" strokeWidth="1.5" />
      {stakes.map((stake, i) => { const [x, y] = stake; const p = project([x, y, 1.6]); return <g key={i}><path className="iso-mark" style={{ stroke: 'var(--color-ink)' }} d={line(stake, [x, y, 1.6])} /><circle cx={p.x} cy={p.y} r="5" className="fill-ink" /></g> })}
    </>
  ),
  engineer: (
    <>
      {base}
      {slots.map(([x, y], i) => (
        <g key={i}>
          <path className="iso-mark" strokeDasharray="3 4" d={flat(x, y, 2.5, 2.5, 0.3)} />
          {i !== 2 && <path className="iso-mark" strokeDasharray="2 4" d={line([x + 2.5, y + 2.5, 0.3], [x + 2.5, y + 2.5, 2.4])} />}
        </g>
      ))}
      <Box x={-3} y={-3} z={3.2} w={2.5} d={2.5} h={1.6} />
      <Box x={0.5} y={-3} z={2.8} w={2.5} d={2.5} h={1} className="iso-fox" />
      <Box x={-3} y={0.5} z={0.3} w={2.5} d={2.5} h={0.7} />
      <Box x={0.5} y={0.5} z={2.4} w={2.5} d={2.5} h={1.9} />
    </>
  ),
  deploy: (
    <>
      <path d={`${line([-4, 4, 2.4], [-4, -4, 2.4], [4, -4, 2.4])}M${line([-4, -4], [-4, -4, 2.4]).slice(1)}`} fill="none" className="stroke-fox" strokeWidth="1.5" />
      {base}
      <Blocks />
      <path d={`${flat(-4, -4, 8, 8)}${line([-4, 4], [-4, 4, 2.4], [4, 4, 2.4], [4, -4, 2.4], [4, -4])}${line([4, 4], [4, 4, 2.4])}`} fill="none" className="stroke-fox" strokeWidth="1.5" />
    </>
  ),
  operate: (
    <>
      {base}
      <Blocks lit={[3]} />
      <path d={line([-7.5, 1.7], [-4, 1.7])} pathLength={100} fill="none" strokeWidth="4" className="pulse stroke-fox" />
      <path d={line([-7.5, 1.7], [-4, 1.7])} fill="none" className="stroke-fox" strokeWidth="1.5" />
      <path d={line([4, 1.7], [7.5, 1.7])} fill="none" className="stroke-fox" strokeWidth="1.5" />
      <path d={line([4, 1.7], [7.5, 1.7])} pathLength={100} fill="none" strokeWidth="4" className="pulse stroke-fox" />
    </>
  ),
  expand: (
    <g transform="scale(0.48)">
      {([[-4.6, -4.6], [4.6, -4.6], [-4.6, 4.6], [4.6, 4.6]] as const).map(([x, y], i) => {
        const p = project([x, y])
        return (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            {i === 3 ? <path className="iso-mark" strokeDasharray="4 5" style={{ stroke: 'var(--color-fox)' }} d={flat(-3.6, -3.6, 7.2, 7.2)} /> : <>{base}<Blocks lit={i === 0 ? [] : [i]} /></>}
          </g>
        )
      })}
    </g>
  ),
}
