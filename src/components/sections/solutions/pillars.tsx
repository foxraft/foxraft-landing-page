'use client'

import clsx from 'clsx'
import { useState, type ReactNode } from 'react'

const pillars: { title: string; text: string; art: ReactNode }[] = [
  {
    title: 'What your people know', text: 'The rule nobody wrote down, the customer who always pays late, the machine that hums before it stops. We sit with the people who know, and write it into the system with them.',
    art: <><path d="M70 90h80v100H70zM250 60h80v100h-80zM90 250h80v100H90zM240 230h80v100h-80z" /><path d="M86 120h48M86 140h48M86 160h30M266 90h48M266 110h48M266 130h30M106 280h48M106 300h48M256 260h48M256 280h48" opacity=".5" /><path d="M150 140 200 200 250 110M170 300 200 200 240 280" className="stroke-fox" strokeWidth="3" /><rect x="186" y="186" width="28" height="28" className="fill-fox" stroke="none" /></>,
  },
  {
    title: 'What your systems show', text: 'The system reads from the tools you already run and shows where every figure came from. When two records disagree, it says so and does not pick one in silence.',
    art: <><path d="M60 100h280M60 200h280M60 300h280" /><path d="M60 100h40l20-36 30 72 20-36h170M60 200h110l20-36 30 72 20-36h100M60 300h180l20-36 30 72 20-36h30" strokeWidth="3" /><path d="M200 50v300" strokeDasharray="6 6" opacity=".6" /><rect x="188" y="188" width="24" height="24" className="fill-fox" stroke="none" /></>,
  },
  {
    title: 'What can be proven', text: 'Before anything goes live it is tested on cases you chose. After that the same test keeps running, so a slip shows up as a number and not as a complaint.',
    art: <><path d="M70 110V70h40M290 70h40v40M330 290v40h-40M110 330H70v-40" strokeWidth="3" /><path d="M120 270 160 230 200 246 240 180 280 130" className="stroke-fox" strokeWidth="4" /><path d="M110 280h180M110 280V120" /><path d="M110 200h180" strokeDasharray="6 6" opacity=".6" />{[[160, 230], [200, 246], [240, 180]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" className="fill-ground" />)}<rect x="270" y="120" width="20" height="20" className="fill-fox" stroke="none" /></>,
  },
]

/** Three reasons the system holds, with one drawing that follows the one you choose. */
export function Pillars() {
  const [at, setAt] = useState(0)
  return (
    <div className="grid gap-x-20 gap-y-10 lg:grid-cols-2">
      <div className="flex flex-col gap-10 lg:sticky lg:top-28 lg:self-start">
        <h2 id="pillars-title" className="text-plate font-normal">Three things hold it up.</h2>
        <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="w-full max-w-72 rounded-xl border border-ink sm:max-w-96">
          {pillars.map(({ title, art }, i) => <g key={title} className={clsx('transition-opacity duration-300', i !== at && 'opacity-0')}>{art}</g>)}
        </svg>
      </div>
      <ol>
        {pillars.map(({ title, text }, i) => (
          <li key={title} className="border-b border-line first:border-t">
            <button type="button" aria-pressed={i === at} onClick={() => setAt(i)} onPointerEnter={() => setAt(i)} className="flex w-full gap-5 py-8 text-left lg:py-12">
              <span aria-hidden="true" className={clsx('mt-1.5 size-4 shrink-0 border transition-colors', i === at ? 'border-fox bg-fox' : 'border-edge')} />
              <span><span className="block text-head font-medium">{title}</span><span className="mt-3 block max-w-[46ch] text-[1.0625rem] leading-relaxed text-soft">{text}</span></span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
