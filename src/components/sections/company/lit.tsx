'use client'

import clsx from 'clsx'
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { useRef, useState } from 'react'

/** A paragraph whose words darken one by one as it moves up the screen. Until a script runs, every word is dark. */
export function Lit({ text, className }: { text: string; className?: string }) {
  const words = text.split(' ')
  const ref = useRef<HTMLParagraphElement>(null)
  const still = useReducedMotion()
  const [lit, setLit] = useState(words.length)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  useMotionValueEvent(scrollYProgress, 'change', (at) => !still && setLit(Math.ceil(at * words.length)))
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => <span key={i} className={clsx('transition-colors duration-300', i < lit ? 'text-ink' : 'text-mute')}>{word}{i < words.length - 1 && ' '}</span>)}
    </p>
  )
}
