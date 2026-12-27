'use client'

import clsx from 'clsx'
import { Search } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Screen } from './screen'

interface Thing { id: string; kind: string; name: string; facts: [label: string, value: string, source: string][] }

const things: Thing[] = [
  { id: 'harbor', kind: 'Customer', name: 'Harbor Mills', facts: [['Customer ID', '40118', 'Billing'], ['Region', 'North', 'Sales'], ['Customer since', '2019', 'Contracts']] },
  { id: 'contract', kind: 'Contract', name: 'HM-40118', facts: [['Renews', '30 June', 'Contracts, page 2'], ['Late delivery', '2% for each day', 'Contracts, page 7'], ['Signed by', 'Both parties', 'Contracts, page 11']] },
  { id: 'order', kind: 'Order', name: 'Order 5521', facts: [['Quantity', '24 pumps', 'Sales'], ['Finished', '14 of 24', 'Production'], ['Due', '18 March', 'Sales']] },
  { id: 'invoice', kind: 'Invoice', name: 'Invoice 88213', facts: [['Amount', '12,400.00', 'Billing'], ['Due', '28 March', 'Billing'], ['Status', 'Sent, not paid', 'Billing']] },
  { id: 'site', kind: 'Site', name: 'North Plant', facts: [['Lines', '3', 'Production'], ['Shifts', '2 a day', 'HR'], ['Manager', 'On site', 'HR']] },
  { id: 'press', kind: 'Machine', name: 'Press P-207', facts: [['Vibration', '7.8 mm/s, above limit', 'Sensors'], ['Last service', '12 January', 'Maintenance'], ['Runs', 'Two shifts', 'Production']] },
  { id: 'work', kind: 'Work order', name: 'Work order 731', facts: [['Status', 'Waiting for a part', 'Maintenance'], ['Opened', '9 March', 'Maintenance'], ['Part', 'Main bearing', 'Stock']] },
  { id: 'supplier', kind: 'Supplier', name: 'Calder Parts', facts: [['Lead time', '9 days', 'Purchasing'], ['Contact', 'Purchasing desk', 'Email'], ['Open orders', '1', 'Purchasing']] },
  { id: 'policy', kind: 'Policy', name: 'Maintenance rules', facts: [['Stop above', '7 mm/s', 'Rulebook, page 4'], ['Who decides', 'Shift lead', 'Rulebook, page 4'], ['Reviewed', 'Every year', 'Rulebook, page 1']] },
]
const thing = (id: string) => things.find((entry) => entry.id === id)!

const links: [string, string, string][] = [
  ['harbor', 'contract', 'terms'], ['harbor', 'order', 'order'], ['harbor', 'invoice', 'bill'], ['order', 'contract', 'terms'], ['order', 'invoice', 'bill'], ['order', 'site', 'made at'],
  ['site', 'press', 'on site'], ['press', 'work', 'repair'], ['press', 'policy', 'rules'], ['press', 'order', 'needed for'], ['work', 'supplier', 'part from'], ['supplier', 'site', 'delivery'],
]

const questions = [
  { id: 'risk', ask: 'What does a stoppage at P-207 put at risk?', at: 'press', answer: 'Order 5521 for Harbor Mills. Ten of its 24 pumps aren’t finished, and the contract charges 2% for each late day.', from: ['order', 'contract'] },
  { id: 'open', ask: 'Why is work order 731 still open?', at: 'work', answer: 'It’s waiting for a main bearing. Calder Parts quotes nine days.', from: ['supplier'] },
  { id: 'owes', ask: 'What does Harbor Mills owe us?', at: 'harbor', answer: '12,400.00 on invoice 88213, due on 28 March.', from: ['invoice'] },
]

/** Where the neighbours sit around the middle, in percent. */
const seats: Record<number, [number, number][]> = {
  1: [[50, 16]],
  2: [[20, 24], [80, 24]],
  3: [[50, 13], [18, 80], [82, 80]],
  4: [[20, 17], [80, 17], [20, 83], [80, 83]],
  5: [[50, 11], [83, 34], [78, 85], [22, 85], [17, 34]],
}

/** Records as a map you can walk. Whatever you select moves to the middle, and its neighbours gather around it. */
export function SpanScreen() {
  const [at, setAt] = useState('press')
  const [asked, setAsked] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [used, setUsed] = useState(false)
  const middle = thing(at)
  const near = links.filter(([a, b]) => a === at || b === at).map(([a, b, label]) => ({ id: a === at ? b : a, label }))
  const spots = seats[near.length]!
  const question = questions.find(({ id }) => id === asked)
  const found = things.filter(({ name, kind }) => `${name} ${kind}`.toLowerCase().includes(query.trim().toLowerCase()))

  const go = (id: string) => {
    setAt(id)
    setUsed(true)
  }

  return (
    <Screen id="span" place="A pump maker">
      <div className="border-b border-line p-4">
        <p className="text-sm text-soft">Ask a question</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {questions.map(({ id, ask, at: start }) => (
            <button key={id} type="button" aria-pressed={asked === id} onClick={() => { setAsked(id); go(start) }} className="chip min-h-11 px-3.5 py-2 text-left text-[0.9375rem]">{ask}</button>
          ))}
        </div>
        <div aria-live="polite">
          {question && (
            <div className="mt-4 flex flex-col gap-x-8 gap-y-3 border-l-2 border-fox pl-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-[60ch] text-[1.0625rem]">{question.answer}</p>
              <p className="flex shrink-0 flex-wrap items-center gap-x-4 text-[0.9375rem] text-soft">From {question.from.map((id) => <button key={id} type="button" onClick={() => go(id)} className="min-h-8 font-medium text-ink underline decoration-fox decoration-2 underline-offset-4">{thing(id).name}</button>)}</p>
            </div>
          )}
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[14rem_minmax(0,1fr)_17rem]">
        <div className="border-line p-4 max-lg:hidden lg:border-r">
          <label className="flex min-h-10 items-center gap-2 border border-edge px-3 focus-within:border-ink">
            <Search size={16} aria-hidden="true" className="text-soft" />
            <span className="sr-only">Find a record</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a record" className="w-full bg-transparent text-[0.9375rem] outline-none placeholder:text-soft" />
          </label>
          <ul className="mt-3">
            {found.map((entry) => (
              <li key={entry.id}>
                <button type="button" aria-pressed={entry.id === at} onClick={() => go(entry.id)} className={clsx('w-full border-l-2 px-3 py-1.5 text-left text-[0.9375rem] transition-colors', entry.id === at ? 'border-fox bg-white' : 'border-transparent text-soft hover:text-ink')}>{entry.name}</button>
              </li>
            ))}
            {found.length === 0 && <li className="px-3 py-2 text-[0.9375rem] text-soft">Nothing by that name.</li>}
          </ul>
        </div>

        <div className="relative h-[25rem] overflow-hidden lg:h-[30rem]">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
            {near.map(({ id }, i) => <motion.line key={`${at}-${id}`} x1="50" y1="50" x2={spots[i]![0]} y2={spots[i]![1]} vectorEffect="non-scaling-stroke" strokeWidth="1.5" className={question?.from.includes(id) ? 'stroke-fox' : 'stroke-edge'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.3 }} />)}
          </svg>
          {near.map(({ id, label }, i) => <span key={`${at}-${id}`} aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 bg-paper px-1.5 text-sm text-soft" style={{ left: `${(50 + spots[i]![0]) / 2}%`, top: `${(50 + spots[i]![1]) / 2}%` }}>{label}</span>)}
          {things.filter(({ id }) => id === at || near.some((entry) => entry.id === id)).map((entry) => {
            const [x, y] = entry.id === at ? [50, 50] : spots[near.findIndex(({ id }) => id === entry.id)]!
            const on = entry.id === at
            return (
              <motion.div key={entry.id} initial={{ left: '50%', top: '50%', opacity: 0 }} animate={{ left: `${x}%`, top: `${y}%`, opacity: 1 }} transition={{ type: 'spring', bounce: 0.1, duration: 0.6 }} className={clsx('absolute', on && 'z-10')}>
                <button type="button" aria-pressed={on} onClick={() => go(entry.id)} className={clsx('chip w-[8.25rem] -translate-x-1/2 -translate-y-1/2 px-3 py-2.5 text-left text-[0.9375rem] sm:w-40', on && 'bg-fox text-coal', !used && !on && near[0]!.id === entry.id && 'nudge')}>
                  <span className={clsx('block text-sm font-normal', on ? 'text-coal' : 'text-soft')}>{entry.kind}</span>
                  {entry.name}
                </button>
              </motion.div>
            )
          })}
        </div>

        <div className="border-line p-5 max-lg:border-t lg:border-l" aria-live="polite">
          <p className="text-[0.9375rem] text-soft">{middle.kind}</p>
          <p className="mt-1 text-head font-medium">{middle.name}</p>
          <dl className="mt-5 border-t border-line">
            {middle.facts.map(([label, value, source]) => (
              <div key={label} className="border-b border-line py-3">
                <dt className="text-sm text-soft">{label}</dt>
                <dd className="mt-0.5 font-medium">{value}</dd>
                <dd className="mt-0.5 text-sm text-soft">Source: {source}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[0.9375rem] text-soft">Linked to {near.length} other {near.length === 1 ? 'record' : 'records'}</p>
        </div>
      </div>
    </Screen>
  )
}
