'use client'

import { UserRound } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { Live } from '@/components/drawing/live'
import { BedKey, WardPlan } from '@/components/sections/home/story-ward-plan'
import { StoryFrame } from '@/components/sections/industries/story-frame'
import { Choices } from '@/components/ui/choices'
import { hospital, responses, type ResponseId } from '@/data/hospital'
import { beds as story, evening, readyAt } from '@/data/stories'

const oclock = (hour: number) => `${Math.floor(hour)}:${hour % 1 ? '30' : '00'}`
/** Patients still without a bed at an hour. */
const short = (id: ResponseId, hour: number) => Math.max(0, hospital.short - readyAt[id].filter((at) => at <= hour).length)
/** Hours the five spend waiting, added together. */
const spent = (id: ResponseId) => readyAt[id].slice(0, hospital.short).reduce((sum, at) => sum + at - evening.from, 0)

const key = [['taken', 'Taken'], ['free', 'Free at 18:00'], ['soon', 'Freed later'], ['ready', 'Freed by now']] as const

/** Healthcare: five beds short on a Friday evening, drawn as the wards themselves. */
export function WardStory() {
  const [id, setId] = useState<ResponseId>('rides')
  const [hour, setHour] = useState<number>(evening.start)
  const response = responses.find((entry) => entry.id === id)!
  const waiting = short(id, hour)

  return (
    <StoryFrame story={story}>
      <Live className="px-5 sm:px-8">
        <p className="flex items-start gap-2.5 font-medium"><UserRound size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-fox" />The charge nurse decides. Select a response.</p>
        <Choices label="Response" options={responses} value={id} onChange={setId} nudge className="mt-4" />
        <div className="mt-9"><WardPlan response={id} hour={hour} waiting={waiting} /></div>
        <BedKey looks={key} className="mt-6" />

        <div className="mt-10 grid gap-x-10 gap-y-8 border-t border-line pt-8 xl:grid-cols-[13rem_minmax(0,1fr)]">
          <div aria-live="polite">
            <p className="flex items-center gap-4"><span className="text-plate font-medium tabular-nums">{waiting}</span><span className="leading-snug text-soft">still without<br />a bed at {oclock(hour)}</span></p>
            <p className="mt-5 text-[0.9375rem]"><span className="text-soft">Needs </span>{response.needs}</p>
            <p className="mt-1 text-[0.9375rem]"><span className="text-soft">Trade-off </span>{response.tradeoff}</p>
          </div>
          <Evening id={id} hour={hour} onHour={setHour} />
        </div>
      </Live>
    </StoryFrame>
  )
}

const X = (hour: number) => Math.round(((hour - evening.from) / (evening.to - evening.from)) * 600)
/** Patients without a bed through the evening, as steps down from five. */
const steps = (id: ResponseId) => `M0 0${readyAt[id].slice(0, hospital.short).map((at, i) => `H${X(at)}V${(i + 1) * 20}`).join('')}`

/** The evening on one line. The slider sits right under the chart, and its handle marks the hour. */
function Evening({ id, hour, onHour }: { id: ResponseId; hour: number; onHour: (hour: number) => void }) {
  return (
    <div>
      <p className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[0.9375rem]"><span className="font-medium">Patients without a bed</span><span className="text-soft">{spent(id)} hours of waiting between them</span></p>
      <div className="relative mx-3 mt-4">
        <svg viewBox="0 0 600 100" preserveAspectRatio="none" fill="none" aria-hidden="true" className="block h-28 w-full overflow-visible [&_path]:[vector-effect:non-scaling-stroke]">
          <path d="M0 0V100M100 0V100M200 0V100M300 0V100M400 0V100M500 0V100M600 0V100" className="stroke-line" />
          <path d={`${steps(id)}H0Z`} className="fill-fox" />
          {responses.filter((entry) => entry.id !== id).map((entry) => <path key={entry.id} d={steps(entry.id)} strokeWidth="1.5" strokeDasharray="4 4" className="stroke-ink" />)}
          <path d="M0 100H600" className="stroke-edge" />
        </svg>
        <span aria-hidden="true" style={{ left: `${Math.round(X(hour) / 6 * 10) / 10}%` }} className="absolute -bottom-2 -top-2 w-0.5 -translate-x-1/2 bg-ink" />
      </div>
      <input type="range" aria-label="Hour of the evening" aria-valuetext={oclock(hour)} min={evening.from} max={evening.to} step={evening.step} value={hour} onChange={(event) => onHour(Number(event.target.value))} style={{ '--at': `${X(hour) / 6}%` } as CSSProperties} className="range -mt-1 block h-11!" />
      <div aria-hidden="true" className="mx-3 flex justify-between text-sm tabular-nums text-soft">
        {[18, 20, 22, 24].map((at) => <span key={at} className="w-0 whitespace-nowrap"><span className="inline-block -translate-x-1/2">{at}:00</span></span>)}
      </div>
      <p className="mt-3 text-sm text-soft">Dashed lines show the other two responses.</p>
    </div>
  )
}
