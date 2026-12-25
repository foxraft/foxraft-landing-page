'use client'

import { motion } from 'motion/react'
import { FOX_HEAD_PATH, FOX_LEGS_PATH } from './logo'

type Point = [number, number]

/** The seven corners of the fox head, then four for the legs. */
const shape: Point[] = [[0, 0], [30.9, 23.6], [69.1, 23.6], [100, 0], [100, 29.1], [50, 85.4], [0, 29.1], [-1.8, 112.7], [22.7, 112.7], [77.3, 112.7], [101.8, 112.7]]
/** Where the same corners sit before anyone has made sense of them. */
const scattered: Point[] = [[18, 14], [62, -4], [38, 44], [96, 20], [70, 60], [14, 74], [-10, 40], [42, 104], [-6, 104], [104, 88], [78, 112]]
const outline = [0, 1, 2, 3, 4, 5, 6, 0]
const facets: [number, number, number][] = [[6, 0, 1], [6, 1, 5], [1, 2, 5], [2, 4, 5], [2, 3, 4]]
const guesses: [number, number][] = [[0, 2], [1, 3], [4, 9], [5, 7], [6, 8], [2, 10]]

const move = { type: 'spring', bounce: 0.18, duration: 0.9 } as const

/**
 * The fox put together over the five steps of the method:
 * loose points, a plan, a build, a running system, a measured one.
 */
export function StageArt({ stage, className }: { stage: number; className?: string }) {
  const points = stage === 0 ? scattered : shape
  const line = (from: number, to: number) => {
    const [x1, y1] = points[from]!
    const [x2, y2] = points[to]!
    return { x1, y1, x2, y2 }
  }
  return (
    <svg viewBox="-26 -22 152 152" className={className} aria-hidden="true">
      {/* Measure: a ruler and a level that everything has to reach */}
      <motion.g initial={false} animate={{ opacity: stage === 4 ? 1 : 0 }} transition={{ duration: 0.4, delay: stage === 4 ? 0.2 : 0 }} stroke="#171717" strokeWidth="1">
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={i % 3 === 0 ? 111 : 114} x2="118" y1={i * 10.25} y2={i * 10.25} />
        ))}
        <path d="M118 0V112.7" />
        <motion.g initial={false} animate={{ y: stage === 4 ? 0 : 112 }} transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}>
          <path d="M-18 0H118" strokeDasharray="2.5 2.5" />
          <path d="M118 0l6 -4v8z" fill="#171717" stroke="none" />
        </motion.g>
      </motion.g>

      {/* Discover: hunches between loose points */}
      <motion.g initial={false} animate={{ opacity: stage === 0 ? 0.35 : 0 }} transition={{ duration: 0.3 }} stroke="#171717" strokeWidth="0.8" strokeDasharray="2 2.5">
        {guesses.map(([a, b]) => <line key={`${a}${b}`} x1={scattered[a]![0]} y1={scattered[a]![1]} x2={scattered[b]![0]} y2={scattered[b]![1]} />)}
      </motion.g>

      <motion.path d={FOX_LEGS_PATH} initial={false} animate={{ fillOpacity: stage >= 3 ? 1 : 0, strokeOpacity: stage === 0 ? 0 : 1 }} transition={{ duration: 0.4 }} fill="#171717" stroke="#171717" strokeWidth="1" strokeDasharray={stage === 1 ? '2.5 2.5' : 'none'} strokeLinejoin="round" />

      {/* Build: the head goes in piece by piece */}
      {facets.map((facet, index) => (
        <motion.path
          key={index}
          d={`M${facet.map((point) => shape[point]!.join(' ')).join('L')}Z`}
          initial={false}
          animate={{ opacity: stage >= 3 || (stage === 2 && index < 3) ? 1 : 0 }}
          transition={{ duration: 0.25, delay: stage === 2 ? 0.15 + index * 0.18 : 0 }}
          fill="#f47735"
          stroke={stage === 2 ? '#171717' : '#f47735'}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      ))}

      <motion.path d={FOX_HEAD_PATH} initial={false} animate={{ opacity: stage >= 3 ? 1 : 0 }} transition={{ duration: 0.3 }} fill="#f47735" />

      <motion.g initial={false} animate={{ opacity: stage === 1 || stage === 2 ? 1 : 0 }} transition={{ duration: 0.3 }} stroke="#171717" strokeWidth="1" strokeDasharray={stage === 1 ? '2.5 2.5' : 'none'}>
        {outline.slice(0, -1).map((from, index) => <motion.line key={from} initial={false} animate={line(from, outline[index + 1]!)} transition={move} />)}
      </motion.g>

      <motion.g initial={false} animate={{ opacity: stage <= 2 ? 1 : 0 }} transition={{ duration: 0.3 }}>
        {shape.map((_, index) => (
          <motion.rect key={index} width="5" height="5" rx="1" fill="#171717" initial={false} animate={{ x: points[index]![0] - 2.5, y: points[index]![1] - 2.5 }} transition={{ ...move, delay: index * 0.02 }} />
        ))}
      </motion.g>

      {/* Operate: work goes in at the top, results drop out below */}
      {stage === 3 &&
        [0, 1, 2].map((index) => (
          <g key={index}>
            <motion.rect width="5" height="5" rx="1" x={40 + index * 7.5} fill="#171717" initial={{ y: -20, opacity: 0 }} animate={{ y: [-20, 19], opacity: [0, 1, 1, 0] }} transition={{ duration: 1.1, delay: index * 0.5, repeat: 5, repeatDelay: 0.4, ease: 'easeIn' }} />
            <motion.path d="M46 0l2.5 1.9h3L54 0v2.3L50 6.8 46 2.3z" fill="#f47735" initial={{ y: 84, opacity: 0 }} animate={{ y: [84, 122], opacity: [0, 1, 1, 0] }} transition={{ duration: 0.9, delay: 1 + index * 0.5, repeat: 5, repeatDelay: 0.6, ease: 'easeOut' }} />
          </g>
        ))}
    </svg>
  )
}
