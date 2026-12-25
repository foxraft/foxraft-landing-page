'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { StageArt } from '@/components/brand/stage-art'
import { processSteps } from '@/data/process'

/** Five panels. The open one takes the room. */
export function ProcessPanels() {
  const [active, setActive] = useState(0)
  return (
    <section className="shell band">
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
        <h2 className="max-w-[20ch] text-title lg:col-span-7">How we turn your problem into a result you can measure</h2>
        <div className="lg:col-span-5">
          <p className="max-w-[46ch] text-lead text-soft">We agree what “done” means before we build anything. Then we run the work, check it against that standard and bill only for what meets it.</p>
          <Link href="/how-we-work" className="textlink mt-5 inline-block">Walk through the method</Link>
        </div>
      </div>
      <ol className="mt-12 flex flex-col gap-2 lg:mt-16 lg:h-[27rem] lg:flex-row">
        {processSteps.map((step, index) => {
          const open = index === active
          return (
            <li
              key={step.number}
              className={clsx(
                'relative overflow-hidden rounded-lg border transition-[flex-grow,background-color,border-color] duration-500 ease-out lg:min-w-0 lg:basis-0',
                open ? 'border-fox bg-fox lg:grow-[4]' : 'border-line bg-paper hover:border-ink/40 lg:grow',
              )}
            >
              <h3>
                <button type="button" aria-expanded={open} aria-controls={`step-${step.number}`} onClick={() => setActive(index)} className="flex w-full items-baseline gap-4 p-5 text-left outline-offset-[-4px] after:absolute after:inset-0 lg:flex-col lg:gap-1 lg:p-4 lg:pt-5 xl:p-6">
                  <span className="font-display text-sub font-medium tabular-nums">{step.number}</span>
                  <span className={clsx('font-display font-medium', open ? 'text-head' : 'text-sub')}>{step.name}</span>
                </button>
              </h3>
              <StageArt stage={index} className={clsx('pointer-events-none absolute max-lg:hidden', open ? 'right-6 top-6 size-44 [&_[fill="#f47735"]]:fill-white [&_[stroke="#f47735"]]:stroke-white' : 'inset-x-4 bottom-5 w-[calc(100%-2rem)]')} />
              <motion.div
                id={`step-${step.number}`}
                initial={false}
                animate={open ? { height: 'auto', opacity: 1, visibility: 'visible' } : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }}
                transition={{ duration: 0.35, opacity: { duration: open ? 0.4 : 0.1, delay: open ? 0.15 : 0 } }}
                className="relative lg:absolute lg:bottom-0 lg:left-0"
              >
                <div className="px-5 pb-6 lg:w-[25rem] lg:p-4 xl:w-[30rem] xl:p-6">
                  <p className="text-lead font-medium">{step.line}</p>
                  <p className="mt-3 text-[1.0625rem] leading-normal">{step.text}</p>
                </div>
              </motion.div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
