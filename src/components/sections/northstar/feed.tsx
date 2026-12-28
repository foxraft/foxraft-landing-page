'use client'

import { AnimatePresence, motion } from 'motion/react'
import { stages } from '@/data/northstar'
import { useNorthstar } from './state'

/** The latest events, newest first. */
export function Feed({ limit = 6 }: { limit?: number }) {
  const { events } = useNorthstar()
  return (
    <div>
      <p className="flex items-baseline justify-between gap-4 text-[0.9375rem]"><span className="font-medium">Event feed</span><span className="text-sm text-soft">Simulated</span></p>
      <ol className="mt-3 border-t border-line" aria-live="polite" aria-relevant="additions">
        <AnimatePresence initial={false}>
        {events.slice(-limit).reverse().map((event, i) => (
          <motion.li key={event.key} layout="position" initial={{ opacity: 0, y: -8 }} animate={{ opacity: i > 3 ? 0.7 : 1, y: 0 }} transition={{ duration: 0.3 }} className="flex gap-3 border-b border-line py-2.5 text-[0.9375rem] leading-snug">
            <span className="shrink-0 tabular-nums text-soft">{event.time}</span>
            <span><span className="sr-only">{stages.find(({ id }) => id === event.stage)!.name}: </span>{event.text.replaceAll('P-207', 'P‑207')}</span>
          </motion.li>
        ))}
        </AnimatePresence>
      </ol>
    </div>
  )
}
