'use client'

import { useInView } from 'motion/react'
import { useRef, type ReactNode } from 'react'

/** Runs the looping parts of a drawing only while it's on screen. */
export function Live({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const live = useInView(ref)
  return <div ref={ref} data-live={live} className={className}>{children}</div>
}
