'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { DemoFrame } from './demo-frame'

const files = {
  travel: { name: 'Travel policy, page 4', text: '“Hotels are covered up to $210 a night in major cities. Higher rates need approval from a department head.”' },
  expenses: { name: 'Expenses guide, page 2', text: '“Submit claims within 30 days of the trip, with itemised receipts.”' },
  contract: { name: 'Halden Freight agreement, clause 9', text: '“Either party may end this agreement with 60 days’ written notice.”' },
  renewal: { name: 'Halden Freight agreement, clause 3', text: '“The term renews for one year on 1 March unless notice is given.”' },
}
type FileId = keyof typeof files

const questions: { ask: string; answer: { text: string; source: FileId }[] }[] = [
  { ask: 'How much can I spend on a hotel?', answer: [{ text: 'Up to $210 a night in major cities, or more with approval from your department head.', source: 'travel' }, { text: 'Send the itemised receipt within 30 days of the trip.', source: 'expenses' }] },
  { ask: 'Can we leave the Halden contract?', answer: [{ text: 'Yes, with 60 days’ written notice from either side.', source: 'contract' }, { text: 'If nobody gives notice, it renews for a year on 1 March.', source: 'renewal' }] },
  { ask: 'Will we open an office in Lisbon?', answer: [] },
]

export function IntelligenceDemo() {
  const [asked, setAsked] = useState(0)
  const [open, setOpen] = useState<FileId>('travel')
  const current = questions[asked]!

  return (
    <DemoFrame name="Intelligence">
      <div className="p-4 lg:p-6">
        <p className="text-[0.9375rem] text-soft">Ask something</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {questions.map((question, index) => (
            <button key={question.ask} type="button" aria-pressed={index === asked} onClick={() => { setAsked(index); if (question.answer[0]) setOpen(question.answer[0].source) }} className={clsx('min-h-11 rounded-md px-3.5 py-2 text-left text-[0.9375rem] leading-snug transition-colors', index === asked ? 'bg-ink text-white' : 'ring-1 ring-inset ring-ink/15 hover:ring-ink')}>
              {question.ask}
            </button>
          ))}
        </div>
        <div className="mt-6 min-h-[21rem] sm:min-h-[17.5rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={asked} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {current.answer.length ? (
                <>
                  <p className="text-lead">
                    {current.answer.map((line, index) => (
                      <span key={line.source}>
                        <button type="button" aria-pressed={open === line.source} onClick={() => setOpen(line.source)} className={clsx('box-decoration-clone inline rounded-sm px-1 text-left transition-colors', open === line.source ? 'bg-fox' : 'bg-fox/15 hover:bg-fox/35')}>
                          {line.text} <sup className="font-medium">{index + 1}</sup>
                        </button>{' '}
                      </span>
                    ))}
                  </p>
                  <div className="mt-6 border-t border-ink pt-4">
                    <p className="font-medium">{files[open].name}</p>
                    <p className="mt-1.5 text-[1.0625rem] text-soft">{files[open].text}</p>
                  </div>
                </>
              ) : (
                <div className="border-t border-ink pt-4">
                  <p className="text-lead">I can’t find anything about that in your files, so I won’t guess.</p>
                  <p className="mt-2 text-[1.0625rem] text-soft">Searched 1,284 documents you can open. The nearest match, “Office locations”, doesn’t mention Lisbon.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </DemoFrame>
  )
}
