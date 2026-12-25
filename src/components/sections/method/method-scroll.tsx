'use client'

import clsx from 'clsx'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { useRef, useState } from 'react'
import { StageArt } from '@/components/brand/stage-art'
import { FoxHead } from '@/components/brand/logo'
import { processSteps } from '@/data/process'

/** The five steps, with a fox that comes together beside them. */
export function MethodScroll() {
  const ref = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.5', 'end 0.5'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  useMotionValueEvent(scrollYProgress, 'change', (value) => setActive(Math.min(processSteps.length - 1, Math.max(0, Math.floor(value * processSteps.length)))))

  return (
    <section className="border-t border-line">
      <div className="shell grid gap-x-16 lg:grid-cols-12">
        <div className="max-lg:sticky max-lg:top-18 max-lg:z-10 max-lg:-mx-5 max-lg:border-b max-lg:border-line max-lg:bg-white max-lg:px-5 lg:col-span-5">
          <div className="flex items-center gap-5 py-3 lg:sticky lg:top-18 lg:h-[calc(100dvh-4.5rem)] lg:flex-col lg:items-stretch lg:justify-center lg:gap-8 lg:py-10">
            <StageArt stage={active} className="size-24 shrink-0 lg:mx-auto lg:h-[min(26rem,52vh)] lg:w-auto" />
            <ol className="flex flex-1 gap-1.5 lg:flex-none" aria-label="Jump to a step">
              {processSteps.map((step, index) => (
                <li key={step.number} className="flex-1">
                  <a href={`#${step.name.toLowerCase()}`} aria-current={index === active ? 'step' : undefined} className="block py-2 text-[0.9375rem]">
                    <span className={clsx('block h-1.5 rounded-[2px] transition-colors duration-300', index <= active ? 'bg-fox' : 'bg-ink/12')} />
                    <span className={clsx('mt-2 block transition-colors max-sm:hidden', index === active ? 'font-medium' : 'text-soft')}>{step.name}</span>
                    <span className="sr-only sm:hidden">{step.name}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ol ref={ref} className="relative lg:col-span-7 lg:pl-16">
          <li aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-px bg-line lg:block">
            <motion.span className="absolute inset-0 origin-top bg-ink" style={{ scaleY: progress }} />
          </li>
          {processSteps.map((step, index) => (
            <li key={step.number} id={step.name.toLowerCase()} className={clsx('flex scroll-mt-48 flex-col justify-center border-line py-14 lg:min-h-[88vh] lg:scroll-mt-18 lg:py-20', index > 0 && 'border-t')}>
              <p className="font-display text-head font-medium tabular-nums text-mute">{step.number}</p>
              <h2 className="mt-1 text-title">{step.name}</h2>
              <p className="mt-4 text-lead font-medium">{step.line}</p>
              <p className="mt-3 max-w-[54ch] text-lead text-soft">{step.text}</p>
              <ul className="mt-8 border-t border-ink/15">
                {step.youGet.map((item) => (
                  <li key={item} className="flex items-center gap-3.5 border-b border-ink/15 py-3.5 text-[1.0625rem]"><FoxHead className="h-3.5 w-auto fill-fox" />{item}</li>
                ))}
              </ul>
              <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                <div><dt className="text-[0.9375rem] text-soft">What we need from you</dt><dd className="mt-0.5 font-medium">{step.yourPart}</dd></div>
                <div><dt className="text-[0.9375rem] text-soft">How long it might take</dt><dd className="mt-0.5 font-medium">{step.typical}</dd></div>
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
