'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { phases, tracks } from '@/data/engagement'

const looks = { line: 'bg-white ring-1 ring-inset ring-edge', fox: 'bg-fox', soft: 'bg-line' }
const share = (at: number) => `${(at / phases.length) * 100}%`

/** The whole engagement on one plan. Time runs across on wide screens and down on narrow ones; diamonds are decision points. */
export function Plan() {
  return (
    <div className="relative max-lg:grid max-lg:grid-cols-[5rem_1fr] max-lg:gap-x-2">
      <ol className="max-lg:grid max-lg:h-[44rem] max-lg:grid-rows-5 lg:ml-44 lg:grid lg:grid-cols-5">
        {phases.map((phase, i) => (
          <li key={phase.id} className={clsx('relative max-lg:border-t max-lg:border-line max-lg:pt-3 lg:border-l lg:border-line lg:pb-8 lg:pl-4', i === 0 && 'max-lg:border-soft lg:border-soft')}>
            <a href={`#${phase.id}`} className="text-[0.9375rem] font-medium underline-offset-4 hover:underline lg:text-sub">{phase.name}</a>
            <p className="mt-1 text-sm text-soft max-lg:hidden">{phase.length.split(',')[0]}</p>
            {i > 0 && <span aria-hidden="true" className="absolute size-3 rotate-45 bg-fox ring-4 ring-night max-lg:-right-3.5 max-lg:-top-1.5 lg:-left-1.5 lg:bottom-1" />}
          </li>
        ))}
      </ol>
      <div className="max-lg:relative max-lg:grid max-lg:h-[44rem] max-lg:grid-cols-3 max-lg:gap-x-1.5 max-lg:pl-2">
        {/* Phase lines carry on behind the bars. */}
        <div aria-hidden="true" className="pointer-events-none absolute grid max-lg:inset-0 max-lg:grid-rows-5 lg:bottom-0 lg:left-44 lg:right-0 lg:top-20 lg:grid-cols-5">
          {phases.map(({ id }) => <span key={id} className="border-line max-lg:border-t lg:border-l" />)}
        </div>
        {tracks.map((track) => (
          <div key={track.name} className="relative lg:flex lg:h-20 lg:items-center lg:border-t lg:border-line">
            <p className="text-[0.8125rem] font-medium leading-tight max-lg:absolute max-lg:bottom-full max-lg:pb-3 lg:w-44 lg:shrink-0 lg:text-base">{track.name}</p>
            <ul className="relative max-lg:h-full lg:h-11 lg:flex-1">
              {track.bars.map((bar) => (
                <motion.li
                  key={bar.name}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 * bar.from }}
                  style={{ '--from': share(bar.from), '--size': share(bar.to - bar.from) } as CSSProperties}
                  className={clsx('absolute flex items-start p-1.5 text-xs font-medium leading-tight max-lg:inset-x-0 max-lg:top-(--from) max-lg:h-(--size) lg:inset-y-0 lg:left-(--from) lg:w-(--size) lg:items-center sm:p-2 sm:text-sm lg:px-4 lg:text-[0.9375rem]', looks[track.look])}
                >
                  {bar.name}
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
