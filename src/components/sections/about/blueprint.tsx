'use client'

import { motion } from 'motion/react'
import { FOX_HEAD_PATH, FOX_LEGS_PATH } from '@/components/brand/logo'

/** The mark on its drawing board, with the lines it was set out from. */
const guides = ['M-30 0H130', 'M-30 23.6H130', 'M-30 85.4H130', 'M-30 112.7H130', 'M0 -22V135', 'M50 -22V135', 'M100 -22V135', 'M-24 -18.3L50 38.2L124 -18.3', 'M-30 -6L88.6 132.9', 'M130 -6L11.4 132.9']

export function Blueprint({ className }: { className?: string }) {
  return (
    <svg viewBox="-34 -26 168 165" className={className} fill="none" aria-hidden="true">
      {guides.map((d, i) => (
        <motion.path key={d} d={d} vectorEffect="non-scaling-stroke" className="stroke-edge" strokeWidth="1" opacity="0.55" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, delay: i * 0.06, ease: 'easeInOut' }} />
      ))}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.7 }}>
        <path d={FOX_LEGS_PATH} className="fill-ink" />
        <path d={FOX_HEAD_PATH} className="fill-fox" />
      </motion.g>
      {[[0, 0], [100, 0], [30.9, 23.6], [69.1, 23.6], [50, 85.4]].map(([x, y]) => <rect key={`${x}${y}`} x={x! - 1.3} y={y! - 1.3} width="2.6" height="2.6" className="fill-night stroke-ink" strokeWidth="0.6" />)}
    </svg>
  )
}
