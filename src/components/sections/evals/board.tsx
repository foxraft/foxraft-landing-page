'use client'

import clsx from 'clsx'
import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react'
import { useRef, useState } from 'react'
import { Sim } from '@/components/ui/sim'

const tests = [
  { id: 'overall', name: 'Overall', text: 'The plain average of the other five tests.' },
  { id: 'tools', name: 'Using tools', text: 'Finish an office task with a calendar, a mailbox and a spreadsheet.' },
  { id: 'documents', name: 'Long documents', text: 'Answer from a 300-page file, and say when the answer isn’t there.' },
  { id: 'reasoning', name: 'Reasoning', text: 'Solve problems that take several steps and have one right answer.' },
  { id: 'limits', name: 'Staying in bounds', text: 'Do what was asked, and nothing that wasn’t.' },
  { id: 'languages', name: 'Languages', text: 'The same questions in twelve languages, compared pair by pair.' },
] as const
type TestId = (typeof tests)[number]['id']
type Kind = 'Open weights' | 'Hosted'

/* Made up, and named so that nobody mistakes them for real models. `give` is the range either side of a score. */
const sample: [string, Kind, number, number, number, number, number, number][] = [
  ['Model A', 'Hosted', 2.1, 71, 78, 84, 66, 73], ['Model B', 'Open weights', 2.6, 58, 69, 72, 81, 64], ['Model C', 'Hosted', 1.9, 79, 74, 81, 72, 70], ['Model D', 'Open weights', 3.2, 62, 80, 65, 59, 77],
  ['Model E', 'Hosted', 2.4, 66, 61, 76, 85, 68], ['Model F', 'Open weights', 2.8, 74, 66, 70, 63, 82], ['Model G', 'Hosted', 3.5, 49, 57, 68, 77, 59], ['Model H', 'Open weights', 3.9, 44, 52, 55, 70, 61],
]
const models = sample.map(([name, kind, give, tools, documents, reasoning, limits, languages]) => ({
  name, kind, give, scores: { overall: Math.round((tools + documents + reasoning + limits + languages) * 2) / 10, tools, documents, reasoning, limits, languages } as Record<TestId, number>,
}))
type Model = (typeof models)[number]
const ranked = (list: Model[], test: TestId) => [...list].sort((a, b) => b.scores[test] - a.scores[test])

function Score({ model, test, first }: { model: Model; test: TestId; first?: boolean }) {
  const score = model.scores[test]
  return (
    <span aria-hidden="true" className="relative block h-3 rounded-sm bg-line">
      <span className={clsx('absolute inset-y-0 left-0 rounded-sm', first ? 'bg-fox' : 'bg-edge')} style={{ width: `${score}%` }} />
      <span className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-ink" style={{ left: `${score - model.give}%`, width: `${model.give * 2}%` }} />
    </span>
  )
}

/** Top three per test, and under them the whole table, which sorts by any test. */
export function Board() {
  const [kind, setKind] = useState<'All' | Kind>('All')
  const [sort, setSort] = useState<{ test: TestId; up: boolean }>({ test: 'overall', up: false })
  const table = useRef<HTMLHeadingElement>(null)
  const list = models.filter((model) => kind === 'All' || model.kind === kind)
  const best = ranked(list, sort.test)
  const rows = sort.up ? [...best].reverse() : best
  const [one, two] = best as [Model, Model]
  const name = tests.find(({ id }) => id === sort.test)!.name
  const tie = one.scores[sort.test] - one.give <= two.scores[sort.test] + two.give
  const by = (test: TestId) => setSort((now) => ({ test, up: now.test === test && !now.up }))
  const show = (test: TestId) => {
    setSort({ test, up: false })
    table.current?.focus({ preventScroll: true })
    table.current?.scrollIntoView()
  }
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Show models" className="flex flex-wrap gap-1 rounded-md bg-paper p-1">
          {(['All', 'Open weights', 'Hosted'] as const).map((option) => <button key={option} type="button" aria-pressed={option === kind} onClick={() => setKind(option)} className={clsx('min-h-11 rounded-sm px-4 font-medium transition-colors', option === kind ? 'bg-ink text-white' : 'hover:bg-line')}>{option}</button>)}
        </div>
        <Sim>Sample data. None of these models exist.</Sim>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tests.map(({ id, name, text }) => (
          <li key={id} className="flex flex-col rounded-xl bg-paper p-6">
            <h3 className="text-sub font-medium">{name}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-soft">{text}</p>
            <ol className="mb-5 mt-auto space-y-4 pt-7">
              {ranked(list, id).slice(0, 3).map((model, i) => (
                <li key={model.name}><p className="mb-1.5 flex justify-between gap-4 text-[0.9375rem]"><span>{model.name}</span><span>{model.scores[id].toFixed(1)}<span className="text-soft"> ±{model.give}</span></span></p><Score model={model} test={id} first={i === 0} /></li>
              ))}
            </ol>
            <button type="button" onClick={() => show(id)} className="group flex min-h-11 items-center gap-2 self-start font-medium">Full ranking<span className="sr-only">: {name}</span><ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></button>
          </li>
        ))}
      </ul>

      <h2 ref={table} tabIndex={-1} id="table-title" className="mt-20 text-title font-normal outline-none lg:mt-28">Full table: {name.toLowerCase()}</h2>
      <p aria-live="polite" className="mt-4 max-w-[62ch] text-lead text-soft">{tie ? `${one.name} and ${two.name} are close enough that their ranges overlap. A real board would call first place a tie.` : `${one.name} leads, and its range stays clear of ${two.name}.`}</p>
      {/* Small screens show one score at a time, so they pick it here. */}
      <div role="group" aria-label="Rank by" className="mt-6 flex flex-wrap gap-2 lg:hidden">
        {tests.map((test) => <button key={test.id} type="button" aria-pressed={test.id === sort.test} onClick={() => setSort({ test: test.id, up: false })} className={clsx('min-h-11 rounded-md px-3.5 text-[0.9375rem] font-medium', test.id === sort.test ? 'bg-ink text-white' : 'bg-paper')}>{test.name}</button>)}
      </div>
      <table className="mt-6 w-full text-left lg:table-fixed">
        <caption className="sr-only">Made-up scores out of 100 for eight models that don’t exist</caption>
        <thead>
          <tr className="border-b border-ink align-bottom">
            <th scope="col" className="py-3 pr-4 font-medium lg:w-[18%]">Model</th>
            {tests.map(({ id, name }) => {
              const on = id === sort.test
              const Arrow = on && sort.up ? ArrowUp : ArrowDown
              return <th key={id} scope="col" aria-sort={on ? (sort.up ? 'ascending' : 'descending') : undefined} className={clsx('font-medium', on ? 'w-[55%] lg:w-[24%]' : 'max-lg:hidden')}><button type="button" onClick={() => by(id)} className="group flex min-h-12 w-full items-center gap-1.5 text-left">{name}<Arrow size={16} aria-hidden="true" className={clsx('shrink-0', !on && 'opacity-0 group-hover:opacity-50 group-focus-visible:opacity-50')} /></button></th>
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((model) => (
            <tr key={model.name} className="border-b border-line">
              <th scope="row" className="py-4 pr-4 font-medium">{model.name}<span className="block text-sm font-normal text-soft">{model.kind}</span></th>
              {tests.map(({ id }) => id === sort.test
                ? <td key={id} className="pr-4 lg:pr-8"><span className="mb-1.5 block">{model.scores[id].toFixed(1)}<span className="text-soft"> ±{model.give}</span></span><Score model={model} test={id} first={model === one} /></td>
                : <td key={id} className="text-soft max-lg:hidden">{model.scores[id].toFixed(1)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
