'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'

const lines = ['We don’t just deliver software.', 'We deliver the outcome the software was supposed to achieve.']

/** The central idea, inked in word by word as it's scrolled through. */
export function Statement() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const words = lines.flatMap((line, index) => line.split(' ').map((word) => ({ word, line: index })))

  return (
    <section className="border-y border-line bg-paper">
      <div className="shell band grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div ref={ref} className="lg:col-span-7">
          <h2 className="sr-only">{lines.join(' ')}</h2>
          <p aria-hidden="true" className="font-display text-[clamp(2.1rem,1.3rem+2.6vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.038em] lg:max-w-[19ch]">
            {words.map((item, index) => (
              <Word key={index} progress={scrollYProgress} from={index / words.length} to={(index + 2) / words.length} breakBefore={index > 0 && item.line !== words[index - 1]!.line}>
                {item.word}
              </Word>
            ))}
          </p>
        </div>
        <div className="space-y-5 text-lead text-soft lg:col-span-5 lg:max-w-[42ch] lg:self-center lg:justify-self-end">
          <p>Most companies already own enough software. What’s missing is someone who takes the last few steps, until the invoice is paid or the customer has an answer.</p>
          <p>Foxraft puts the right mix of technology and people behind one result. We aren’t tied to an industry or a product, so we start with your problem.</p>
        </div>
      </div>
    </section>
  )
}

function Word({ children, progress, from, to, breakBefore }: { children: string; progress: MotionValue<number>; from: number; to: number; breakBefore: boolean }) {
  const opacity = useTransform(progress, [from, Math.min(to, 1)], [0.2, 1])
  return (
    <>
      {breakBefore && <br />}
      <motion.span data-reveal style={{ opacity }}>{children}</motion.span>{' '}
    </>
  )
}
