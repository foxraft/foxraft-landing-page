'use client'

import clsx from 'clsx'
import { Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { useId, useState } from 'react'
import type { Faq } from '@/types'

/** Answers stay in the HTML when closed, so search engines and Ctrl+F can reach them. */
export function Accordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()
  return (
    <div className="border-t border-ink/15">
      {items.map((item, index) => {
        const isOpen = open === index
        return (
          <div key={item.question} className="border-b border-ink/15">
            <h3>
              <button
                type="button"
                className="group flex w-full items-center justify-between gap-6 py-5 text-left font-display text-sub font-medium"
                aria-expanded={isOpen}
                aria-controls={`${id}-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                {item.question}
                <span className={clsx('grid size-9 shrink-0 place-items-center rounded-md transition-colors', isOpen ? 'bg-fox' : 'bg-paper ring-1 ring-inset ring-line group-hover:ring-ink/40')}>
                  <Plus size={18} aria-hidden="true" className={clsx('transition-transform duration-300', isOpen && 'rotate-45')} />
                </span>
              </button>
            </h3>
            <motion.div
              id={`${id}-${index}`}
              initial={false}
              animate={isOpen ? { height: 'auto', opacity: 1, visibility: 'visible' } : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              className="overflow-hidden"
            >
              <p className="max-w-[62ch] pb-7 text-[1.0625rem] leading-relaxed text-soft">{item.answer}</p>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}
