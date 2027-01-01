'use client'

import clsx from 'clsx'
import { PenLine } from 'lucide-react'
import { useState } from 'react'
import { Sim } from '@/components/ui/sim'

interface Field { name: string; /** How it reads at the end of the headline. */ said: string; who: string; checks: string; work: string; task: string; /** The model's answer, with the part that was marked in the middle. */ answer: [string, string, string]; note: string }

const fields: Field[] = [
  { name: 'Finance', said: 'finance', who: 'Analysts, auditors and people who close the books', checks: 'Statements, forecasts and the assumptions under them', work: 'Ranking two analyses, writing the steps, finding the wrong line', task: 'Why did cash fall when profit rose?', answer: ['Profit rose by 8 percent. Cash fell because ', 'the company paid more tax', '.'], note: 'Tax barely moved. Customers paid later, so the money is still owed.' },
  { name: 'Law', said: 'the law', who: 'Lawyers and paralegals who draft and review', checks: 'Clauses, deadlines and which source applies', work: 'Marking up drafts, checking sources, comparing two readings', task: 'Can the tenant leave early?', answer: ['Yes. The lease allows it with ', 'one month’s notice', '.'], note: 'Only after the first year. The answer skipped that condition.' },
  { name: 'Medicine', said: 'medicine', who: 'Clinicians, nurses and pharmacists', checks: 'Whether a summary is complete, careful and clear', work: 'Reviewing summaries, flagging gaps, rating how answers are put', task: 'Summarize this visit for the next shift.', answer: ['The patient is stable and ', 'has no allergies', '.'], note: 'The record says “not asked”. That isn’t the same as none.' },
  { name: 'Software', said: 'software', who: 'Engineers who maintain code for a living', checks: 'Whether it runs, and whether it’s the right fix', work: 'Writing tests, reviewing changes, explaining a bug', task: 'Stop the page from loading twice.', answer: ['I fixed it by ', 'hiding the second load', '.'], note: 'The request still goes out twice. Remove the cause, not the sign of it.' },
  { name: 'Engineering', said: 'engineering', who: 'Civil, mechanical and electrical engineers', checks: 'Units, loads, tolerances and safety margins', work: 'Checking calculations, reading drawings, setting hard problems', task: 'Will this bracket hold the pump?', answer: ['Yes. It carries the pump’s ', 'weight at rest', ' with room to spare.'], note: 'It also shakes when it runs. Check that load before saying yes.' },
  { name: 'Science', said: 'science', who: 'Researchers and lab technicians', checks: 'Methods, controls and what a result can support', work: 'Writing new questions, grading reasoning, reading figures', task: 'What does this trial show?', answer: ['The new coating ', 'makes parts last longer', '.'], note: 'In six samples, at one temperature. Say that, or don’t claim it.' },
  { name: 'Languages', said: 'language', who: 'Translators, editors and native speakers', checks: 'Meaning, tone and how people really say it', work: 'Comparing translations, correcting speech, writing natural examples', task: 'Translate the notice for residents.', answer: ['The water will be ', 'closed', ' on Tuesday morning.'], note: 'Correct word, wrong phrase. Water is “turned off”.' },
  { name: 'Operations', said: 'daily operations', who: 'Planners, dispatchers and shift leads', checks: 'Whether a plan would survive a normal Monday', work: 'Judging plans, adding what goes wrong, setting priorities', task: 'Plan tomorrow’s deliveries.', answer: ['All nine stops fit if the driver ', 'starts at 5 a.m.', ''], note: 'She finished at nine last night. The plan breaks the rest rule.' },
]

/** Eight fields. Choosing one changes who would do the work, what they'd look at, and a marked-up sample of it. */
export function FieldSwitcher() {
  const [at, setAt] = useState(0)
  const field = fields[at]!
  const facts = [['Who we’d look for', field.who], ['What they’d check', field.checks], ['The work itself', field.work]] as const
  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
      <div>
        <h2 id="fields" className="text-plate font-normal" aria-live="polite">Taught by people who know <span className="underline decoration-fox decoration-4 underline-offset-[0.12em]">{field.said}</span></h2>
        <div role="group" aria-label="Field" className="mt-9 flex flex-wrap gap-2">
          {fields.map(({ name }, i) => <button key={name} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={clsx('min-h-11 rounded-md px-4 font-medium transition-colors', i === at ? 'bg-ink text-white' : 'bg-white hover:bg-line')}>{name}</button>)}
        </div>
        <dl className="mt-9">
          {facts.map(([name, text]) => <div key={name} className="border-t border-ink/15 py-5"><dt className="text-[0.9375rem] text-soft">{name}</dt><dd className="mt-1.5 max-w-[40ch] text-sub">{text}</dd></div>)}
        </dl>
      </div>
      <div className="flex flex-col rounded-xl bg-white p-6 sm:p-9 lg:min-h-[38rem]">
        <p className="text-[0.9375rem] text-soft">The question</p>
        <p className="mt-2 text-head">{field.task}</p>
        <p className="mt-9 border-t border-line pt-6 text-[0.9375rem] text-soft">What a model wrote</p>
        <p className="mt-2 text-head">{field.answer[0]}<mark className="bg-fox px-1 text-coal">{field.answer[1]}</mark>{field.answer[2]}</p>
        <svg viewBox="0 0 40 64" className="ml-6 mt-3 h-16 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 0V34C4 48 12 54 36 54M28 46 36 54 28 62" /></svg>
        <div className="-mt-4 ml-16 rounded-lg bg-ink p-5 text-white sm:p-6">
          <p className="flex items-center gap-2 text-[0.9375rem]"><PenLine size={16} aria-hidden="true" />The specialist’s note</p>
          <p className="mt-3 text-sub">{field.note}</p>
        </div>
        <Sim className="mt-auto pt-8">Sample data</Sim>
      </div>
    </div>
  )
}
