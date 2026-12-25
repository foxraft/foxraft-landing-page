'use client'

import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

const format = (value: number) => Math.round(value).toLocaleString('en-US')

/** Counts up when it comes into view. The finished number is in the HTML from the start. */
export function Counter({ value, prefix = '', suffix = '', from = 0 }: { value: number; prefix?: string; suffix?: string; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const still = useReducedMotion()

  useEffect(() => {
    if (!seen || still || !ref.current) return
    const node = ref.current
    const run = animate(from, value, {
      duration: 1.4,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (now) => (node.textContent = prefix + format(now) + suffix),
    })
    return () => {
      run.stop()
      node.textContent = prefix + format(value) + suffix
    }
  }, [seen, still, value, from, prefix, suffix])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix + format(value) + suffix}
    </span>
  )
}
