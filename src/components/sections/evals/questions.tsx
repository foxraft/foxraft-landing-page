'use client'

import clsx from 'clsx'
import { Plus } from 'lucide-react'
import { useState } from 'react'

const areas = ['Evaluation', 'Agents', 'Data', 'People', 'Physical world'] as const
const questions: { ask: string; area: (typeof areas)[number]; why: string; test: string }[] = [
  { ask: 'How many cases does a fair test need?', area: 'Evaluation', why: 'Too few and the score is luck. Too many and nobody has time to check the answers.', test: 'Draw smaller and smaller samples from one large test and see when the ranking of systems starts to change.' },
  { ask: 'When can one model grade another?', area: 'Evaluation', why: 'Automatic grading is fast, but a grader can share the blind spots of what it grades.', test: 'Compare its grades with those of two people who don’t see each other’s, and map where it drifts.' },
  { ask: 'How do you keep a test from leaking?', area: 'Evaluation', why: 'Once a model has seen the answers, a high score means nothing.', test: 'Keep two matched sets, publish one, and watch for a gap between them over time.' },
  { ask: 'What should an agent do when it isn’t sure?', area: 'Agents', why: 'Stopping too often wastes time. Carrying on can cost more.', test: 'Give it tasks with a missing fact and measure when it asks, guesses or stops.' },
  { ask: 'Does practice in a copy carry over to the real system?', area: 'Agents', why: 'A training copy is always a little cleaner than the system people use every day.', test: 'Add the mess back one piece at a time and see which piece breaks the agent.' },
  { ask: 'How do you undo what an agent did?', area: 'Agents', why: 'A wrong answer can be ignored. A wrong action has to be reversed.', test: 'Plant mistakes halfway through a task and count how many can be rolled back without help.' },
  { ask: 'What makes one expert answer better than another?', area: 'Data', why: 'Experts disagree, and averaging them can erase the reason.', test: 'Collect answers with the reasoning attached, then train on each kind separately.' },
  { ask: 'Can a small, careful set beat a large, rough one?', area: 'Data', why: 'Most organizations have hundreds of good examples, not millions.', test: 'Hold the cost fixed and trade size against checking.' },
  { ask: 'When do reviewers stop paying attention?', area: 'People', why: 'If a system is nearly always right, people start to approve without reading.', test: 'Mix known mistakes into the queue and see how many are caught as the day goes on.' },
  { ask: 'Which explanation helps someone say no?', area: 'People', why: 'A smooth explanation can make a wrong answer more convincing.', test: 'Show the same wrong answer with different explanations and count who spots it.' },
  { ask: 'How should a machine act when the view is blocked?', area: 'Physical world', why: 'Dust, glare and people in the way are normal at work and rare in test footage.', test: 'Cover part of the picture, bit by bit, and note when it slows down and when it should have.' },
]

/** Open questions, filtered by area. Each row opens, with or without scripts. */
export function Questions() {
  const [area, setArea] = useState<string>('All')
  const list = questions.filter((question) => area === 'All' || question.area === area)
  return (
    <div>
      <div role="group" aria-label="Filter by area" className="flex flex-wrap gap-2">
        {['All', ...areas].map((name) => <button key={name} type="button" aria-pressed={name === area} onClick={() => setArea(name)} className={clsx('min-h-11 rounded-md px-4 font-medium transition-colors', name === area ? 'bg-ink text-white' : 'bg-paper hover:bg-line')}>{name}</button>)}
      </div>
      <p aria-live="polite" className="mt-8 border-b border-ink pb-3 text-[0.9375rem] text-soft">{list.length} open {list.length === 1 ? 'question' : 'questions'}</p>
      {list.map(({ ask, area: name, why, test }) => (
        <details key={ask} className="group border-b border-line">
          <summary className="relative grid gap-x-8 gap-y-1 py-5 pr-10 sm:grid-cols-[1fr_8rem] sm:items-baseline [&::-webkit-details-marker]:hidden">
            <h2 className="text-sub font-medium">{ask}</h2>
            <span className="text-[0.9375rem] text-soft">{name}</span>
            <Plus size={20} aria-hidden="true" className="absolute right-1 top-6 transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <dl className="grid max-w-[60rem] gap-x-10 gap-y-5 pb-8 pr-10 text-[1.0625rem] leading-relaxed sm:grid-cols-2">
            <div><dt className="font-medium">Why it matters</dt><dd className="mt-1 text-soft">{why}</dd></div>
            <div><dt className="font-medium">How we’d find out</dt><dd className="mt-1 text-soft">{test}</dd></div>
          </dl>
        </details>
      ))}
    </div>
  )
}
