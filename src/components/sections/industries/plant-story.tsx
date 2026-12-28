'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Live } from '@/components/drawing/live'
import { PlantView } from '@/components/sections/home/story-plant-view'
import { StoryFrame } from '@/components/sections/industries/story-frame'
import { Hint } from '@/components/ui/hint'
import { lanes, moments, plant, type LaneId, type MomentId } from '@/data/stories'

/** The name, the track and the state of a lane, side by side from `sm`. */
const row = 'sm:grid sm:grid-cols-[6.5rem_minmax(0,1fr)_9.5rem] sm:items-center sm:gap-x-4'

/** Manufacturing: the pump from the products section, seen as five moments across a whole plant. */
export function PlantStory() {
  const [id, setId] = useState<MomentId>('alarm')
  const [used, setUsed] = useState(false)
  const index = moments.findIndex((moment) => moment.id === id)
  const now = moments[index]!

  return (
    <StoryFrame story={plant}>
      <PlantView moment={id} className="h-[22rem] overflow-clip sm:h-auto" />
      <Live className="px-5 pt-8 sm:px-8">
        <Hint>Select a moment</Hint>
        <div className={clsx(row, 'mt-4')}>
          <div role="group" aria-label="Moment" className="col-start-2 grid grid-cols-5">
            {moments.map((moment, i) => (
              <button key={moment.id} type="button" aria-pressed={moment.id === id} aria-label={`${moment.when}: ${moment.name}`} onClick={() => { setUsed(true); setId(moment.id) }} className={clsx('chip relative -ml-px flex min-h-14 flex-col justify-center px-1 py-2 text-left text-sm first:ml-0 aria-pressed:z-10 lg:px-2.5', i === 2 && !used && 'nudge')}>
                {moment.day}
                <span className="font-normal text-soft">{moment.time}</span>
              </button>
            ))}
          </div>
        </div>
        <Lanes index={index} />
        <div aria-live="polite" className="mt-8 min-h-[11rem] max-w-[34rem] sm:min-h-[8rem]">
          <p className="text-soft">{now.when}</p>
          <motion.div key={id} initial={index ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            <p className="mt-1 text-head font-medium">{now.name}</p>
            <p className="mt-2 text-soft">{now.text}</p>
          </motion.div>
        </div>
      </Live>
    </StoryFrame>
  )
}

/** Each lane as a line through the five moments, on a strip 500 wide. A gap means it has stopped. */
const tracks: Record<LaneId, { d: string; look?: 'fox' | 'dashed' }[]> = {
  pump: [
    { d: 'M0 13L8 10 14 14 21 9 29 13 36 8 45 12 52 7 60 13 66 9 75 12 83 6 91 12 98 8 106 13 113 7 121 11 129 6 138 12 145 7 153 13 160 6 168 11 176 5 185 11 192 6 200 9V36H300', look: 'fox' },
    { d: 'M300 36V25L309 27 318 24 329 26 338 24 349 27 358 25 369 26 380 24 391 27 402 25 413 26 424 24 436 27 447 25 458 26 470 24 481 26 491 25 500 26' },
  ],
  work: [{ d: 'M100 20H200', look: 'dashed' }, { d: 'M200 20H300', look: 'fox' }, { d: 'M300 20H400', look: 'dashed' }],
  kit: [{ d: 'M0 20H200' }, { d: 'M200 20H300', look: 'fox' }, { d: 'M300 20H500', look: 'dashed' }],
  line: [{ d: 'M0 20H200' }, { d: 'M300 20H500' }],
  order: [{ d: 'M0 20H400' }, { d: 'M400 20H500', look: 'fox' }],
}

function Lanes({ index }: { index: number }) {
  return (
    <div>
      {lanes.map((lane) => (
        <div key={lane.id} className={clsx(row, 'relative border-b border-line text-[0.9375rem] max-sm:py-3')}>
          <span className="font-medium max-sm:float-left">{lane.name}</span>
          <div className="relative max-sm:clear-both max-sm:pt-2 sm:py-4">
            <span aria-hidden="true" style={{ transform: `translateX(${index * 100}%)` }} className="absolute inset-y-0 left-0 w-1/5 bg-white transition-transform duration-500 ease-out" />
            <svg aria-hidden="true" viewBox="0 0 500 40" preserveAspectRatio="none" fill="none" className={clsx('relative w-full [&_path]:[vector-effect:non-scaling-stroke]', lane.id === 'pump' ? 'h-10' : 'h-6')}>
              {lane.id === 'pump' && <path d="M0 18H500" strokeWidth="1" strokeDasharray="4 4" className="stroke-soft" />}
              {tracks[lane.id].map(({ d, look }) => <path key={d} d={d} strokeWidth={look === 'dashed' ? 2 : lane.id === 'pump' ? 2 : 8} strokeDasharray={look === 'dashed' ? '3 5' : undefined} className={look === 'fox' ? 'stroke-fox' : 'stroke-ink'} />)}
            </svg>
          </div>
          <span className="text-soft max-sm:absolute max-sm:right-0 max-sm:top-3">{moments[index]!.is[lane.id]}</span>
        </div>
      ))}
    </div>
  )
}
