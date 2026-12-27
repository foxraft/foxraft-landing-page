'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { belief } from '@/data/about'
import { STILL, useMedia } from '@/lib/use-media'

const words = belief.split(' ')

/** The argument, read at the pace of the scroll: words brighten as they pass. */
export function Belief() {
  const ref = useRef<HTMLParagraphElement>(null)
  const still = useMedia(STILL)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.5'] })
  const progress = useTransform(scrollYProgress, (value) => (still ? 1 : value))
  return (
    <p ref={ref} className="max-w-[31ch] text-[clamp(1.75rem,1.1rem+2.6vw,3.5rem)] font-medium leading-[1.14] tracking-[-0.038em]">
      {words.map((word, i) => <Word key={i} progress={progress} at={i / words.length}>{word}</Word>)}
    </p>
  )
}

function Word({ progress, at, children }: { progress: MotionValue<number>; at: number; children: string }) {
  const color = useTransform(progress, [at, at + 0.06], ['#8a8e91', '#f4f4f2'])
  return <><motion.span style={{ color }}>{children}</motion.span>{' '}</>
}
