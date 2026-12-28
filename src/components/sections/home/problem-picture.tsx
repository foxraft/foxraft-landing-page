'use client'

import clsx from 'clsx'
import { useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useMedia } from '@/lib/use-media'
import styles from './problem.module.css'
import { Sources } from './problem-sources'

/**
 * One picture in two states. It joins up by itself once, when it comes into view, unless someone has already chosen.
 * The server, and anyone who prefers less motion, gets the joined one.
 */
export function ProblemPicture() {
  const [joined, setJoined] = useState(false)
  const [used, setUsed] = useState(false)
  const moves = useMedia('(prefers-reduced-motion: no-preference)')
  const stage = useRef<HTMLDivElement>(null)
  const seen = useInView(stage, { amount: 0.55 })
  const on = moves || used ? joined : true

  useEffect(() => {
    if (!moves || !seen || used || joined) return
    const timer = setTimeout(() => setJoined(true), 2200)
    return () => clearTimeout(timer)
  }, [moves, seen, used, joined])

  return (
    <>
      <div ref={stage} data-joined={on} className={clsx(styles.stage, 'mt-12 lg:mt-20')}>
        <Sources />
        <span className={styles.bus} aria-hidden="true" />
        <p className={clsx(styles.question, 'text-balance text-title font-medium')}>So, what should we do? <span className="mt-2 block text-lead font-normal text-soft">No one system can say.</span></p>
        <p className={clsx(styles.answer, 'text-balance text-title font-medium')}>One picture, and an answer you can trace.</p>
      </div>
      <div role="group" aria-label="The information" className="mt-10 flex gap-8 border-t border-line lg:mt-14">
        {[[false, 'Scattered'] as const, [true, 'Connected'] as const].map(([state, name]) => (
          <button key={name} type="button" aria-pressed={on === state} onClick={() => { setUsed(true); setJoined(state) }} className={clsx('relative min-h-14 text-sub font-medium transition-colors duration-300', on === state ? 'text-ink' : 'text-soft hover:text-ink')}>
            <span aria-hidden="true" className={clsx('absolute -top-px left-0 h-0.5 w-full origin-left bg-fox transition-transform duration-500 ease-out', on !== state && 'scale-x-0')} />
            {name}
          </button>
        ))}
      </div>
    </>
  )
}
