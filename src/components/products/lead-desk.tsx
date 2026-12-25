import clsx from 'clsx'
import { RotateCcw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/button'
import { Mark } from '@/components/mark'
import { Segmented } from '@/components/segmented'
import { exampleLeads, leadQuestions, type Lead, type LeadQuestion } from '@/content/products'

function Bubble({ mine, children }: { mine?: boolean; children: React.ReactNode }) {
  return (
    <motion.li initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }} className={clsx('max-w-[85%] px-5 py-3.5 text-lead leading-snug', mine ? 'self-end bg-black text-white' : 'self-start bg-black/8')}>
      <span className="sr-only">{mine ? 'You asked: ' : 'They said: '}</span>
      {children}
    </motion.li>
  )
}

export function LeadDesk() {
  const [lead, setLead] = useState<Lead>(exampleLeads[0]!)
  const [asked, setAsked] = useState<LeadQuestion[]>([])
  const [waiting, setWaiting] = useState(false)
  const thread = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  const answered = waiting ? asked.slice(0, -1) : asked
  const over = answered.length === leadQuestions.length
  const good = answered.filter((id) => lead.answers[id].good).length

  const open = (next: Lead) => {
    clearTimeout(timer.current)
    setLead(next)
    setAsked([])
    setWaiting(false)
  }
  const ask = (id: LeadQuestion) => {
    if (waiting || asked.includes(id)) return
    setAsked([...asked, id])
    setWaiting(true)
    timer.current = window.setTimeout(() => setWaiting(false), 750)
  }

  useEffect(() => () => clearTimeout(timer.current), [])
  // Keep the newest message in view, inside the thread only.
  useEffect(() => {
    thread.current?.scrollTo({ top: thread.current.scrollHeight, behavior: 'smooth' })
  }, [asked, waiting, lead])

  return (
    <div className="grid lg:grid-cols-[7fr_5fr]">
      <div data-tone="white" className="flex flex-col bg-bg text-fg">
        <Segmented label="Example enquiry" className="grid-cols-3 border-b border-line !p-0" options={exampleLeads.map(({ id, company }) => ({ value: id, label: company }))} value={lead.id} onChange={(id) => open(exampleLeads.find((one) => one.id === id)!)} />
        <div ref={thread} key={lead.id} role="log" tabIndex={0} aria-label={`Conversation with ${lead.company}`} className="h-100 overflow-y-auto -outline-offset-3">
          <ul className="flex flex-col gap-3 p-6 sm:p-9">
          <Bubble>{lead.opens}</Bubble>
          {asked.flatMap((id, i) => [
            <Bubble key={`${id}-q`} mine>{leadQuestions.find((question) => question.id === id)!.ask}</Bubble>,
            waiting && i === asked.length - 1
              ? <li key={`${id}-w`} className="flex gap-1.5 self-start bg-black/8 px-5 py-5" aria-label="They’re typing">{[0, 1, 2].map((dot) => <span key={dot} className="size-2 animate-bounce bg-black" style={{ animationDelay: `${dot * 110}ms` }} />)}</li>
              : <Bubble key={`${id}-a`}>{lead.answers[id].says}</Bubble>,
          ])}
          </ul>
        </div>
        <div className="border-t border-line p-5 sm:px-9">
          <p className="mb-3 font-medium">{over ? 'That’s all four.' : 'What would you ask next?'}</p>
          <div className="flex flex-wrap gap-2.5">
            {over ? <Button look="line" onClick={() => open(lead)}><RotateCcw className="size-4.5" aria-hidden="true" /> Ask again</Button>
              : leadQuestions.filter((question) => !asked.includes(question.id)).map((question) => <Button key={question.id} look="line" disabled={waiting} onClick={() => ask(question.id)}>{question.ask}</Button>)}
          </div>
        </div>
      </div>
      <div data-tone="black" className="flex flex-col bg-bg p-6 text-fg sm:p-9">
        <h3 className="text-big font-semibold">{lead.company}</h3>
        <p className="mt-1 text-soft">What sales would see</p>
        <ul className="mt-7">
          {leadQuestions.map(({ id, want }) => {
            const known = answered.includes(id)
            const answer = lead.answers[id]
            return (
              <li key={id} className="flex min-h-18 items-center gap-4 border-t border-line py-3">
                <Mark done={known && answer.good} className={clsx('w-7 transition-opacity', !known && 'opacity-25')} />
                <div>
                  <p className="font-semibold">{want}</p>
                  <p className="text-soft">{known ? answer.note : 'Not asked yet'}</p>
                </div>
              </li>
            )
          })}
        </ul>
        <div className="mt-auto pt-6" role="status">
          <AnimatePresence mode="wait" initial={false}>
            {over ? (
              <motion.div key="verdict" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={clsx('p-6', good === 4 ? 'bg-fox text-black' : 'bg-white text-black')}>
                <p className="text-big font-semibold">{lead.verdict.title}</p>
                <p className="mt-2 text-lead">{lead.verdict.text}</p>
              </motion.div>
            ) : (
              <motion.p key="count" exit={{ opacity: 0 }} className="border-t border-line pt-6 text-lead text-soft">{answered.length ? `${4 - answered.length} to go before sales hears about it.` : 'Ask the first question to fill this in.'}</motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
