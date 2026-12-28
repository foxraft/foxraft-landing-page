'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { Box, flat, line, project, U, type Spot } from '@/components/drawing/iso'
import type { MomentId } from '@/data/stories'
import { STILL, useMedia } from '@/lib/use-media'
import styles from './story-plant.module.css'

export const VIEW = { x: -670, y: -262, w: 1290, h: 752 }

/** The top of the line that names the pump. */
export const CALLOUT = { x: project([7.75, 7.85]).x, y: -44 }

/** The plant runs from the stores, bottom left, to the road out, top right. Line 2 sits in the middle. */
const lanes = [1, 4.9, 10.2]
const order: MomentId[] = ['alarm', 'booked', 'repair', 'restart', 'ship']
const spring = { type: 'spring', bounce: 0, duration: 0.9 } as const

/** How far a move of (x, y) in the plant goes on the page. */
const by = (x: number, y: number) => { const p = project([x, y]); return { x: p.x, y: p.y } }

function Machine({ x, y, className }: { x: number; y: number; className?: string }) {
  return (
    <g className={className}>
      <Box x={x - 0.35} y={y} w={1.7} d={1.7} h={1.15} />
      <Box x={x} y={y + 0.35} z={1.15} w={1} d={1} h={0.35} />
      <path className="iso-mark" d={flat(x + 0.2, y + 0.55, 0.6, 0.6, 1.5)} />
    </g>
  )
}

function Line({ x, running, fresh, className }: { x: number; running: boolean; /** Just started again. */ fresh?: boolean; className?: string }) {
  return (
    <g className={className}>
      <Box x={x} y={1} w={1} d={15} h={0.35} />
      <path d={line([x + 0.5, 1, 0.35], [x + 0.5, 16, 0.35])} fill="none" strokeWidth="7" strokeDasharray="9 13" className={clsx('transition-[stroke] duration-300', fresh ? 'stroke-fox' : 'stroke-[#5d656a]', running && styles.belt)} />
      {[2, 6.6, 11.4].map((y) => <Machine key={y} x={x} y={y} />)}
    </g>
  )
}

function Cylinder({ at: [x, y, z = 0], r, h, className }: { at: Spot; r: number; h: number; className?: string }) {
  const { x: cx, y: cy } = project([x, y, z])
  const rx = Math.round(r * U * 14.142) / 10, ry = Math.round(r * U * 7.071) / 10, top = Math.round((cy - h * U) * 10) / 10
  return (
    <g className={className}>
      <path className="iso-left" d={`M${cx - rx} ${top}V${cy}a${rx} ${ry} 0 0 0 ${rx * 2} 0V${top}Z`} />
      <ellipse className="iso-top" cx={cx} cy={top} rx={rx} ry={ry} />
    </g>
  )
}

/** The cooling pump: a motor, a coupling and the pump body, with a pipe to Line 2. */
function Pump({ hot }: { hot: boolean }) {
  return (
    <g className={hot ? 'iso-fox' : undefined}>
      <path d={line([7.5, 8, 0.25], [6.4, 8, 0.25], [6.4, 7.4, 0.25], [6.1, 7.4, 0.25])} fill="none" strokeWidth="7" strokeLinejoin="round" className={clsx('transition-colors duration-300', hot ? 'stroke-fox' : 'stroke-ink')} />
      <Box x={6.9} y={7} w={1.7} d={3} h={0.22} />
      <Box x={7.2} y={7.3} z={0.22} w={1.1} d={1.1} h={1} />
      <Cylinder at={[7.75, 9.2, 0.22]} r={0.55} h={1.15} />
      <Cylinder at={[7.75, 9.2, 1.37]} r={0.24} h={0.45} />
    </g>
  )
}

function Technician({ at }: { at: Spot }) {
  const head = project([at[0], at[1], 1.55])
  return (
    <g>
      <Cylinder at={at} r={0.24} h={1.05} className={styles.person} />
      <circle cx={head.x} cy={head.y} r="6" className="fill-fox" />
    </g>
  )
}

/** Order 5521: 24 pumps on the floor of the Test Center, in the order they were finished, drawn from the back. */
const crates = Array.from({ length: 24 }, (_, i) => ({ i, x: 3 + Math.floor(i / 6) * 1.15, y: -9.2 + (i % 6) * 0.98 })).sort((a, b) => a.x + a.y - b.x - b.y)
const FINISHED = 14

export function PlantDrawing({ moment, className }: { moment: MomentId; className?: string }) {
  const still = useMedia(STILL)
  const now = order.indexOf(moment)
  const hot = now < 2, repairing = moment === 'repair', shipped = moment === 'ship'
  const move = still ? { duration: 0 } : spring

  return (
    <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} fill="none" aria-hidden="true" className={clsx('iso overflow-visible', className)}>
      {/* The road out */}
      <path d={line([3.4, -20.5], [3.4, -10]) + line([8, -20.5], [8, -10])} className="iso-mark" />
      <path d={line([5.7, -20.5], [5.7, -10.6])} className="iso-mark" strokeDasharray="10 9" />

      {/* Ground slabs */}
      <Box x={1.8} y={-10} z={-0.3} w={7.8} d={7} h={0.3} />
      <path d={line([5, -3], [5, -0.4]) + line([6.6, -3], [6.6, -0.4])} className="iso-mark" />
      <Box x={0} y={0} z={-0.3} w={12.4} d={17} h={0.3} />

      {/* The truck backs up once the order is ready */}
      <motion.g initial={false} animate={{ ...by(0, shipped ? 0 : -5), opacity: shipped ? 1 : 0 }} transition={move} className="iso-fox">
        <Box x={4.8} y={-16.6} z={0.3} w={1.7} d={1.3} h={1.2} />
        <Box x={4.8} y={-15.1} z={0.3} w={1.7} d={4.2} h={1.7} />
      </motion.g>

      {crates.map(({ i, x, y }) =>
        i < FINISHED || shipped
          ? <Box key={i} x={x} y={y} w={0.72} d={0.66} h={0.55} className={shipped ? 'iso-fox' : undefined} />
          : <path key={i} d={flat(x, y, 0.72, 0.66)} className="iso-mark" strokeDasharray="3 3" />,
      )}

      <Line x={lanes[0]!} running />
      <Line x={lanes[1]!} running={!repairing} fresh={moment === 'restart'} className={repairing ? 'opacity-45 transition-opacity duration-300' : 'transition-opacity duration-300'} />
      {repairing && <path d={flat(6.5, 6.6, 3, 5.2)} className="stroke-fox" strokeWidth="2.5" strokeDasharray="7 6" />}
      <Pump hot={hot} />

      {/* The stores, and the last kit */}
      <Box x={2.2} y={20.4} z={-0.3} w={7.6} d={6} h={0.3} />
      {[2.8, 4.6].map((x) => (
        <g key={x}>
          <Box x={x} y={21} w={0.9} d={4.8} h={1.7} />
          <path className="iso-mark" d={[0.55, 1.12].map((z) => line([x + 0.9, 21, z], [x + 0.9, 25.8, z])).join('') + [22.6, 24.2].map((y) => line([x + 0.9, y, 0], [x + 0.9, y, 1.7])).join('')} />
        </g>
      ))}
      <path d={line([7.75, 20.4], [7.75, 17])} className="iso-mark" strokeDasharray="5 5" />
      {now < 3 && (
        <motion.g initial={false} animate={by(0, [0, -1.6, -11.2][now]!)} transition={move}>
          <Box x={7.25} y={22} w={1} d={0.9} h={0.7} className={now ? 'iso-fox' : undefined} />
        </motion.g>
      )}

      {repairing && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <Technician at={[9, 7.6]} />
          <Technician at={[9, 9.6]} />
        </motion.g>
      )}

      <Line x={lanes[2]!} running />
      <path d={`M${CALLOUT.x} ${CALLOUT.y}V${project([7.75, 7.85, 1.35]).y}`} strokeWidth="2" className="stroke-fox" />
    </svg>
  )
}
