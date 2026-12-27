'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'
import { Choices } from '@/components/ui/choices'
import { Hint } from '@/components/ui/hint'
import { RangeField } from '@/components/ui/range-field'

const Prompt = ({ children }: { children: ReactNode }) => <Hint className="mb-5 sm:mb-7">{children}</Hint>

/* ---------- 1. Data: many names for one thing ---------- */

const sources = [
  { system: 'Billing system', fields: [['cust_no', '40118'], ['bal_open', '12,400.00']] },
  { system: 'Sales system', fields: [['Account', 'Harbor Mills'], ['Terr.', 'North']] },
  { system: 'Signed contract', fields: [['Client ref.', 'HM-40118'], ['Renews', '30 June']] },
] as const
const record = [
  { name: 'Customer ID', value: '40118', from: [0, 4] },
  { name: 'Name', value: 'Harbor Mills', from: [2] },
  { name: 'Open balance', value: '12,400.00', from: [1] },
  { name: 'Region', value: 'North', from: [3] },
  { name: 'Contract renews', value: '30 June', from: [5] },
]
/* Rows on the left are 40px high under a 28px heading; rows on the right are 64px, 4px apart, 16px down. */
const leftY = (i: number) => Math.floor(i / 2) * 120 + 28 + (i % 2) * 40 + 20
const rightY = (i: number) => i * 68 + 32 + 16

export function FieldMap() {
  const [at, setAt] = useState(0)
  const [used, setUsed] = useState(false)
  const from: readonly number[] = record[at]!.from
  return (
    <div>
      <Prompt>Three systems, three sets of names. Select a field to see where it comes from.</Prompt>
      <div className="grid h-[348px] grid-cols-[1fr_12%_1fr] sm:grid-cols-[1fr_20%_1fr]">
        <div>
          {sources.map((source, s) => (
            <div key={source.system} className="h-[120px]">
              <p className="h-7 text-sm text-soft">{source.system}</p>
              {source.fields.map(([name, value], f) => {
                const on = from.includes(s * 2 + f)
                return (
                  <p key={name} className={clsx('flex h-10 items-center justify-between gap-2 border-b border-r-2 border-b-seam pr-2.5 text-sm transition-colors sm:pr-3.5 sm:text-[0.9375rem]', on ? 'border-r-fox text-ink' : 'border-r-seam text-soft')}>
                    <span className="truncate">{name}</span>
                    <span className="truncate tabular-nums max-sm:hidden">{value}</span>
                  </p>
                )
              })}
            </div>
          ))}
        </div>
        <svg viewBox="0 0 100 348" preserveAspectRatio="none" className="size-full" fill="none" aria-hidden="true">
          {record.flatMap((field, r) => field.from.map((f) => ({ r, f }))).sort((a, b) => Number(a.r === at) - Number(b.r === at)).map(({ r, f }) => (
            <path key={`${r}-${f}`} d={`M0 ${leftY(f)}H${20 + f * 12}V${rightY(r)}H100`} vectorEffect="non-scaling-stroke" strokeWidth={r === at ? 2 : 1} className={clsx('transition-[stroke]', r === at ? 'stroke-fox' : 'stroke-line')} />
          ))}
        </svg>
        <div className="grid content-start gap-1 pt-4">
          {record.map((field, i) => (
            <button key={field.name} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setUsed(true) }} className={clsx('chip flex h-16 flex-col justify-center px-3 text-left sm:px-4', i === 2 && !used && 'nudge')}>
              <span className="text-sm text-soft">{field.name}</span>
              <span className="mt-1 font-medium tabular-nums">{field.value}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- 2. Models: each request to the one that fits ---------- */

const requests = [
  { id: 'classify', name: 'Sort incoming forms', to: 0, why: 'Simple and frequent, so it goes to the smallest private model.' },
  { id: 'scan', name: 'Read a scanned contract', to: 2, why: 'Needs to see the page, so it goes to the model trained on scans.' },
  { id: 'report', name: 'Draft a board report', to: 1, why: 'Hard and confidential, so it goes to the largest model inside the boundary.' },
  { id: 'translate', name: 'Translate a public notice', to: 3, why: 'Already public, so an open-source general model is enough.' },
] as const
type RequestId = (typeof requests)[number]['id']
const models = [
  { name: 'Small private model', kind: 'Private', busy: 5 },
  { name: 'Large private model', kind: 'Private', busy: 9 },
  { name: 'Document reader', kind: 'Adapted to your documents', busy: 3 },
  { name: 'General model', kind: 'Open-source', busy: 6 },
]
const SLOTS = 12

export function Router() {
  const [id, setId] = useState<RequestId>('report')
  const request = requests.find((entry) => entry.id === id)!
  return (
    <div>
      <Prompt>Select a request to see which model takes it.</Prompt>
      <Choices nudge label="Request" options={requests} value={id} onChange={setId} />
      <ul className="mt-6 border-t border-line">
        {models.map((model, index) => {
          const on = request.to === index
          return (
            <li key={model.name} className="relative grid grid-cols-[1fr_auto] items-center gap-x-6 border-b border-line py-2.5 pl-4">
              {on && <motion.span layoutId="routed" className="absolute inset-y-0 left-0 w-1 bg-fox" transition={{ type: 'spring', bounce: 0, duration: 0.45 }} />}
              <span className="leading-tight">
                <span className={clsx('block font-medium transition-colors', !on && 'text-soft')}>{model.name}</span>
                <span className="text-sm text-soft">{model.kind}</span>
              </span>
              <span className="flex gap-[3px]" aria-hidden="true">
                {Array.from({ length: SLOTS }, (_, slot) => (
                  <span key={slot} className={clsx('h-6 w-1.5 transition-colors duration-300 sm:w-3', slot < model.busy ? 'bg-[#4a5156]' : on && slot === model.busy ? 'bg-fox' : 'bg-white')} />
                ))}
              </span>
            </li>
          )
        })}
      </ul>
      <p className="mt-5 min-h-12" aria-live="polite">{request.why}</p>
    </div>
  )
}

/* ---------- 3. Knowledge: facts and how they connect ---------- */

const facts = [
  { name: 'Supplier', x: 120, y: 80 },
  { name: 'Contract', x: 330, y: 50 },
  { name: 'Policy', x: 560, y: 90 },
  { name: 'Site', x: 90, y: 230 },
  { name: 'Invoice', x: 350, y: 190 },
  { name: 'Inspection', x: 260, y: 300 },
  { name: 'Approver', x: 560, y: 250 },
] as const
const relations = [
  [0, 1, 'signed'], [2, 1, 'limits'], [4, 1, 'is billed under'], [0, 3, 'delivers to'], [5, 3, 'covers'], [5, 0, 'rates'], [6, 4, 'signs off'], [2, 6, 'appoints'],
] as const

export function Graph() {
  const [at, setAt] = useState(1)
  const [used, setUsed] = useState(false)
  const near = relations.filter(([a, b]) => a === at || b === at)
  const close = new Set<number>(near.flatMap(([a, b]) => [a, b]))
  const lower = (i: number) => facts[i]!.name.toLowerCase()
  const said = near.map(([a, b, how], i) => `${i === 0 ? 'The' : i === near.length - 1 ? 'and the' : 'the'} ${lower(a)} ${how} the ${lower(b)}`).join(', ')
  return (
    <div>
      <Prompt>Select a fact to see what the platform knows is attached to it.</Prompt>
      <div className="relative mx-auto aspect-[660/350] w-full max-w-[36rem]">
        <svg viewBox="0 0 660 350" className="absolute inset-0 size-full" aria-hidden="true">
          {relations.map(([a, b]) => {
            const on = a === at || b === at
            return <line key={`${a}${b}`} x1={facts[a].x} y1={facts[a].y} x2={facts[b].x} y2={facts[b].y} strokeWidth={on ? 2 : 1} vectorEffect="non-scaling-stroke" className={clsx('transition-[stroke] duration-200', on ? 'stroke-fox' : 'stroke-[#4a5156]')} />
          })}
        </svg>
        {facts.map((fact, i) => (
          <button
            key={fact.name}
            type="button"
            aria-pressed={i === at}
            onClick={() => {
              setAt(i)
              setUsed(true)
            }}
            className={clsx('absolute -translate-x-1/2 -translate-y-1/2 border px-2 py-2 text-sm font-medium transition-colors duration-200 sm:px-3.5 sm:py-2.5 sm:text-base', i === at ? 'border-fox bg-fox' : close.has(i) ? 'border-fox bg-paper hover:bg-white' : 'border-edge bg-white hover:border-ink', i === 4 && !used && 'nudge')}
            style={{ left: `${(fact.x / 660) * 100}%`, top: `${(fact.y / 350) * 100}%` }}
          >
            {fact.name}
          </button>
        ))}
      </div>
      <p className="mt-5 min-h-12" aria-live="polite">{said}.</p>
    </div>
  )
}

/* ---------- 4. Agents: a plan with a stopping point ---------- */

const plan = [
  { who: 'Planner', does: 'Breaks the request into steps', from: 0, to: 14 },
  { who: 'Research agent', does: 'Collects three quotes', from: 14, to: 44 },
  { who: 'Checking agent', does: 'Compares them with policy', from: 34, to: 60 },
  { who: 'You', does: 'Approve the choice', from: 60, to: 70 },
  { who: 'Ordering agent', does: 'Places the order', from: 70, to: 100 },
]

export function AgentPlan() {
  const [approved, setApproved] = useState(false)
  return (
    <div>
      <Prompt>Replace a worn conveyor belt before Friday. Select Approve when the plan reaches you.</Prompt>
      <ol className="border-t border-line">
        {plan.map((step, i) => {
          const person = step.who === 'You'
          const held = i === plan.length - 1 && !approved
          return (
            <li key={step.who} className="grid items-center gap-x-6 border-b border-line py-2.5 sm:grid-cols-[13.5rem_1fr]">
              <p className="leading-tight">
                <span className={clsx('block font-medium', person && 'text-fox', held && 'text-soft')}>{step.who}</span>
                <span className="text-sm text-soft">{step.does}</span>
              </p>
              <div className="relative h-3 bg-white max-sm:mt-2 sm:h-6" aria-hidden="true">
                <motion.span
                  className={clsx('absolute inset-y-0 origin-left', person ? 'bg-fox' : 'bg-ash')}
                  style={{ left: `${step.from}%`, width: `${step.to - step.from}%` }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: held ? 0 : 1 }}
                  transition={{ duration: 0.5, delay: i < 4 ? step.from * 0.012 : 0, ease: 'easeOut' }}
                />
              </div>
            </li>
          )
        })}
      </ol>
      <div className="mt-5 flex min-h-12 flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={() => setApproved(!approved)} className={clsx('min-h-11 rounded-md px-4 font-medium transition-colors', approved ? 'ring-1 ring-inset ring-ink/30 hover:ring-ink' : 'bg-fox hover:bg-ember')}>
          {approved ? 'Start again' : 'Approve'}
        </button>
        <p aria-live="polite">{approved ? 'Approved. The order goes out and the reason is on file.' : 'Four steps in, the plan stops and waits for you.'}</p>
      </div>
    </div>
  )
}

/* ---------- 5. Execution: where the line falls ---------- */

/** Sixty cases by confidence, 50 to 99, most of them high. */
const cases = Array.from({ length: 60 }, (_, i) => 99 - Math.floor((i * i * 49) / 3600))
const columns = Array.from({ length: 25 }, (_, i) => ({ from: 50 + i * 2, count: cases.filter((score) => score >= 50 + i * 2 && score < 52 + i * 2).length }))

export function Threshold() {
  const [line, setLine] = useState(80)
  const done = columns.filter((column) => column.from >= line).reduce((sum, column) => sum + column.count, 0)
  return (
    <div>
      <Prompt>Sixty claims came in overnight. Drag the line to set how sure the platform must be to finish one by itself.</Prompt>
      <div className="flex h-44 items-end gap-[3px] border-b border-line" aria-hidden="true">
        {columns.map((column) => (
          <div key={column.from} className="flex flex-1 flex-col-reverse gap-[3px] pb-[3px]">
            {Array.from({ length: column.count }, (_, i) => <span key={i} className={clsx('h-2.5 transition-colors duration-200', column.from >= line ? 'bg-fox' : 'bg-[#6b7276]')} />)}
          </div>
        ))}
      </div>
      <div className="mt-4"><RangeField label="Confidence needed" value={line} min={50} max={100} step={2} onChange={setLine} text={`${line}%`} /></div>
      <dl className="mt-5 grid grid-cols-2 gap-6" aria-live="polite">
        <div><dt className="text-soft">Finished automatically</dt><dd className="text-title tabular-nums text-fox">{done}</dd></div>
        <div><dt className="text-soft">Sent to a person</dt><dd className="text-title tabular-nums">{cases.length - done}</dd></div>
      </dl>
    </div>
  )
}

/* ---------- 6. Governance: one set of rules for everyone ---------- */

const roles = [
  { id: 'analyst', name: 'Analyst', can: ['Read', 'Read', 'Read', 'No'] },
  { id: 'agent', name: 'Ordering agent', can: ['Read', 'Write', 'No', 'No'] },
  { id: 'auditor', name: 'Auditor', can: ['Read', 'Read', 'Read', 'Read'] },
  { id: 'model', name: 'Outside model', can: ['Read', 'No', 'No', 'No'] },
] as const
type RoleId = (typeof roles)[number]['id']
const classes = ['Public data', 'Purchase orders', 'Customer records', 'Board papers']

export function Matrix() {
  const [id, setId] = useState<RoleId>('agent')
  const role = roles.find((entry) => entry.id === id)!
  const refused = classes[(role.can as readonly string[]).indexOf('No')]
  return (
    <div>
      <Prompt>People, agents and models answer to the same rules. Select who is asking.</Prompt>
      <Choices nudge label="Who is asking" options={roles} value={id} onChange={setId} />
      <table className="mt-6 w-full border-t border-line text-left">
        <caption className="sr-only">What {role.name} can do</caption>
        <tbody>
          {classes.map((name, i) => {
            const can = role.can[i]!
            return (
              <tr key={name} className="border-b border-line">
                <th scope="row" className={clsx('py-3.5 pr-4 font-medium transition-colors', can === 'No' && 'text-soft')}>{name}</th>
                <td className="w-[45%]">
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className="flex gap-1">
                      <span className={clsx('h-4 w-6 transition-colors duration-200', can === 'No' ? 'bg-white' : 'bg-fox')} />
                      <span className={clsx('h-4 w-6 transition-colors duration-200', can === 'Write' ? 'bg-fox' : 'bg-white')} />
                    </span>
                    <span className={clsx(can === 'No' && 'text-soft')}>{can === 'No' ? 'No access' : can === 'Write' ? 'Read and write' : 'Read only'}</span>
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="mt-5 min-h-12" aria-live="polite">
        {refused ? `${role.name} asks for ${refused.toLowerCase()}. Refused, and written to the record.` : `${role.name} can see everything and change nothing. Each look is written to the record.`}
      </p>
    </div>
  )
}
