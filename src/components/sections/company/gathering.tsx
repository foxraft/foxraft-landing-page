'use client'

import clsx from 'clsx'
import { Coffee, Hammer, MonitorPlay, Presentation, Route, SearchCheck } from 'lucide-react'
import { useState } from 'react'
import { GetStarted } from '@/components/kit/get-started'
import { Sim } from '@/components/ui/sim'

const formats = [
  { icon: Hammer, name: 'Workshop', size: '8 to 15 people', text: 'Bring one decision your team makes every week. Leave with a page that says what “done” would mean.' },
  { icon: SearchCheck, name: 'Test clinic', size: '4 to 8 people', text: 'We take a system you already run and look for the cases that catch it out.' },
  { icon: Coffee, name: 'Small table', size: '6 to 10 people', text: 'An unrecorded conversation between people who have the same problem in different trades.' },
  { icon: Route, name: 'Site walk', size: 'Up to 6 people', text: 'An hour following the work from start to finish, then an hour on what we noticed.' },
  { icon: MonitorPlay, name: 'Online demo', size: 'Open to anyone', text: 'Something we’re building, shown as it is, with the unfinished parts left in.' },
  { icon: Presentation, name: 'Guest talk', size: 'Your event', text: 'A short, practical talk for your team or meetup, with plenty of time for questions.' },
]
const topics = ['Testing AI before launch', 'Getting data ready', 'People in the loop', 'Where to start']

/** Pick a format and a topic, and an invitation fills itself in. The button carries the idea into the contact form. */
export function Gathering() {
  const [at, setAt] = useState(0)
  const [topic, setTopic] = useState(0)
  const format = formats[at]!
  const idea = `An event idea: ${format.name.toLowerCase()}, about “${topics[topic]}”. Who it’s for: `
  return (
    <>
      <fieldset>
        <legend className="text-title">Formats we’d like to run</legend>
        <p className="mt-3 text-lead text-soft">Choose the one you’d come to.</p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {formats.map(({ icon: Icon, name, size, text }, i) => {
            const on = i === at
            return (
              <label key={name} className={clsx('flex flex-col rounded-xl p-6 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink lg:min-h-[23rem] lg:p-8', on ? 'bg-fox' : 'bg-paper hover:bg-line')}>
                <span className="flex items-start justify-between">
                  <span className={clsx('grid size-14 place-items-center rounded-md', on ? 'bg-coal text-[#ffffff]' : 'bg-white')}><Icon size={24} strokeWidth={1.75} aria-hidden="true" /></span>
                  <input type="radio" name="format" checked={on} onChange={() => setAt(i)} className="sr-only" aria-label={name} />
                  <span aria-hidden="true" className={clsx('grid size-6 place-items-center rounded-full border', on ? 'border-coal' : 'border-edge')}>{on && <span className="size-3 rounded-full bg-coal" />}</span>
                </span>
                <span className={clsx('mt-auto pt-10 text-[0.9375rem]', !on && 'text-soft')}>{size}</span>
                <span className="mt-2 text-head font-medium">{name}</span>
                <span className={clsx('mt-3 text-[1.0625rem] leading-relaxed', !on && 'text-soft')}>{text}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="night mt-3 grid gap-x-16 gap-y-10 rounded-xl p-6 lg:grid-cols-2 lg:p-12">
        <div>
          <h2 className="text-title font-normal">Suggest one</h2>
          <p className="mt-3 max-w-[44ch] text-lead text-soft">If enough people want the same thing, that’s the first one we’ll plan.</p>
          <fieldset className="mt-8">
            <legend className="font-medium">What should it be about?</legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {topics.map((name, i) => (
                <label key={name} className={clsx('inline-flex min-h-11 items-center rounded-md px-4 font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-fox', i === topic ? 'bg-fox' : 'bg-white hover:bg-line')}>
                  <input type="radio" name="topic" checked={i === topic} onChange={() => setTopic(i)} className="sr-only" />{name}
                </label>
              ))}
            </div>
          </fieldset>
          <GetStarted light className="mt-10" href={`/contact/?about=/events&problem=${encodeURIComponent(idea)}`}>Send this idea</GetStarted>
        </div>
        {/* An invitation with a stub, made of text so it can be read out as it changes. */}
        <div className="min-w-0 self-center">
          <div aria-live="polite" className="day grid rounded-xl sm:grid-cols-[1fr_9rem]">
            <div className="p-6 lg:p-8">
              <p className="text-soft">{format.name}</p>
              <p className="mt-10 min-h-[2.2em] text-balance text-title lg:mt-16">{topics[topic]}</p>
            </div>
            <dl className="flex flex-wrap justify-between gap-x-5 gap-y-4 border-line p-6 text-[0.9375rem] max-sm:border-t-2 max-sm:border-dashed sm:flex-col sm:border-l-2 sm:border-dashed">
              <div><dt className="text-soft">For</dt><dd className="font-medium">{format.size}</dd></div>
              <div><dt className="text-soft">When</dt><dd className="font-medium">No date yet</dd></div>
              <div><dt className="text-soft">Where</dt><dd className="font-medium">Undecided</dd></div>
            </dl>
          </div>
          <Sim className="mt-4">Sample invitation, not a scheduled event</Sim>
        </div>
      </div>
    </>
  )
}
