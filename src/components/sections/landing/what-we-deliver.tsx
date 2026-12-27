'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { Reveal } from '@/components/ui/reveal'
import { outcomes, type OutcomeShape } from '@/data/landing'

interface Block { x: number; y: number; w: number; h: number; r?: number; tone: 'ink' | 'fox' | 'pale' }

const COUNT = 48
const range = Array.from({ length: COUNT }, (_, index) => index)
const tones = { ink: '#171717', fox: '#f47735', pale: '#dededa' }

/** Four drawings made from the same 48 blocks, on a 480 square. */
const shapes: Record<OutcomeShape, Block[]> = {
  // The same task going round and round, and the one block that replaces it.
  loop: range.map((index) => {
    if (index >= 28) return { x: 180, y: 180, w: 120, h: 120, tone: 'fox' }
    const angle = (index / 28) * Math.PI * 2
    // Rounded, because sine and cosine can differ in their last digits between the server and the browser.
    const at = (value: number) => Math.round((227 + value * 196) * 10) / 10
    return { x: at(Math.cos(angle)), y: at(Math.sin(angle)), w: 26, h: 26, r: Math.round((index / 28) * 3600) / 10, tone: 'ink' }
  }),
  // A page of text with the facts picked out.
  page: range.map((index) => {
    const row = Math.floor(index / 6)
    const col = index % 6
    const fact = [2, 3, 13, 22, 23, 31, 42, 43].includes(index)
    return { x: 36 + col * 69, y: 40 + row * 52, w: 63, h: fact ? 34 : 14, tone: fact ? 'fox' : col === 5 && row % 3 === 1 ? 'pale' : 'ink' }
  }),
  bars: [2, 3, 4, 5, 6, 8, 9, 11].flatMap((height, col) =>
    Array.from({ length: height }, (_, level): Block => ({ x: 22 + col * 56, y: 416 - level * 38, w: 48, h: 32, tone: col === 7 ? 'fox' : 'ink' })),
  ),
  // Two sides that didn't connect, and the deck that joins them.
  bridge: [
    ...Array.from({ length: 28 }, (_, index): Block => {
      const side = index < 14 ? 0 : 1
      const n = index % 14
      return { x: (side ? 338 : 54) + (n % 2) * 46, y: 164 + Math.floor(n / 2) * 40, w: 42, h: 36, tone: 'ink' }
    }),
    ...Array.from({ length: 20 }, (_, index): Block => ({ x: 8 + (index % 10) * 46.5, y: 84 + Math.floor(index / 10) * 40, w: 42, h: 36, tone: 'fox' })),
  ],
}

export function WhatWeDeliver() {
  const [active, setActive] = useState(0)
  const blocks = shapes[outcomes[active]!.shape]

  return (
    <section className="shell pb-24 pt-24 lg:pb-36 lg:pt-36" aria-labelledby="deliver-title">
      <Reveal><h2 id="deliver-title" className="max-w-[13ch] text-display">Whatever the challenge, focus on the outcome.</h2></Reveal>
      <div className="mt-12 grid items-start gap-x-16 gap-y-10 lg:mt-20 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:order-2 lg:col-span-5">
          <svg viewBox="0 0 480 480" className="mx-auto w-full max-w-[17rem] sm:max-w-[22rem] lg:max-w-none" aria-hidden="true">
            {blocks.map((block, index) => (
              <motion.rect
                key={index}
                rx="3"
                initial={false}
                animate={{ x: block.x, y: block.y, width: block.w, height: block.h, rotate: block.r ?? 0, fill: tones[block.tone] }}
                transition={{ type: 'spring', bounce: 0.14, duration: 0.9, delay: (index % 12) * 0.018 }}
              />
            ))}
          </svg>
        </div>

        <ul className="lg:order-1 lg:col-span-7">
          {outcomes.map((outcome, index) => {
            const open = index === active
            return (
              <li key={outcome.name} className="border-b border-line first:border-t" onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`outcome-${outcome.shape}`}
                    onClick={() => setActive(index)}
                    className={clsx('w-full py-5 text-left text-[clamp(1.9rem,1.1rem+2.7vw,3.75rem)] font-medium leading-none tracking-[-0.045em] transition-[color,translate] duration-300 lg:py-7', open ? 'text-ink lg:translate-x-3' : 'text-mute')}
                  >
                    {outcome.name}
                  </button>
                </h3>
                <motion.div
                  id={`outcome-${outcome.shape}`}
                  initial={false}
                  animate={open ? { height: 'auto', opacity: 1, visibility: 'visible' } : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }}
                  transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-x-10 gap-y-5 pb-8 sm:grid-cols-2 lg:pb-10 lg:pl-3">
                    <div>
                      <p className="max-w-[32ch] text-lead">{outcome.line}</p>
                      <Link href={outcome.href} className="textlink mt-5 inline-block">{outcome.link}</Link>
                    </div>
                    <ul className="space-y-2 text-[1.0625rem] text-soft">
                      {outcome.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                </motion.div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
