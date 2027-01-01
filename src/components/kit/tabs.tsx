'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

/** A few uses of one thing, shown one at a time: pills on top, words on the left and a visual on the right. Arrow keys move between them. */
export function Tabs({ label, items }: { label: string; items: { name: string; title: string; text: string; visual: ReactNode }[] }) {
  const [at, setAt] = useState(0)
  const id = useId()
  const list = useRef<HTMLDivElement>(null)
  const onKey = (event: KeyboardEvent) => {
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: items.length - 1 }[event.key]
    if (to === undefined) return
    event.preventDefault()
    const next = (to + items.length) % items.length
    setAt(next)
    list.current?.querySelectorAll('button')[next]?.focus()
  }
  const item = items[at]!
  return (
    <div className="mt-10 lg:mt-14">
      <div ref={list} role="tablist" aria-label={label} onKeyDown={onKey} className="flex flex-wrap justify-center gap-2">
        {items.map(({ name }, i) => (
          <button key={name} type="button" role="tab" id={`${id}-${i}`} aria-selected={i === at} aria-controls={`${id}-panel`} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)} className={clsx('min-h-11 rounded-md px-4 font-medium transition-colors', i === at ? 'bg-ink text-white' : 'bg-paper text-ink hover:bg-line')}>{name}</button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${at}`} className="mt-4 grid overflow-hidden rounded-xl bg-paper lg:min-h-[32rem] lg:grid-cols-[2fr_3fr]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={at} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="contents">
            <div className="flex flex-col justify-end p-7 lg:p-10">
              <h3 className="text-title font-normal">{item.title}</h3>
              <p className="mt-4 max-w-[42ch] text-lead text-soft">{item.text}</p>
            </div>
            <div className="p-3">{item.visual}</div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
