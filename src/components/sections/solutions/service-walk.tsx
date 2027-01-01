'use client'

import clsx from 'clsx'
import { useState } from 'react'
import { Screen, Tag } from './screen'
import { StepButtons, StepList } from './step-list'

interface Side { title: string; lines: string[]; note: string; waiting?: boolean }
const steps: { name: string; text: string; resident: Side; office: Side }[] = [
  {
    name: 'Ask', text: 'In plain words, by web, phone or at the desk.',
    resident: { title: 'How can we help?', lines: ['“My heating bill doubled, and I live on a pension. Is there any support?”'], note: 'No form yet' },
    office: { title: 'New request', lines: ['Topic: support with heating costs', 'Language: as written by the resident'], note: 'Sorted' },
  },
  {
    name: 'Find', text: 'The rule that fits is found, and explained.',
    resident: { title: 'You may be able to get winter support', lines: ['It depends on your income and how you heat your home.', 'You’ll need two papers. We list them next.'], note: 'With a link to the rule' },
    office: { title: 'Rule that applies', lines: ['Winter support, section 3', 'Two conditions to check'], note: 'Source attached' },
  },
  {
    name: 'Gather', text: 'People are asked once, and only for what’s needed.',
    resident: { title: 'Two things, please', lines: ['Your last heating bill: received', 'Your pension letter: received'], note: 'Nothing else to send' },
    office: { title: 'File complete', lines: ['Both papers can be read', 'Address matches the register'], note: 'Ready for review' },
  },
  {
    name: 'Decide', text: 'An officer reads the page and makes the call.',
    resident: { title: 'An officer is reading your request', lines: ['You can add something at any time.'], note: 'In review' },
    office: { title: 'Proposal: grant support', lines: ['Income is under the limit in section 3.1', 'One doubt: the bill covers two homes'], note: 'Officer decides', waiting: true },
  },
  {
    name: 'Answer', text: 'The reply gives its reasons, and a way to object.',
    resident: { title: 'Your request was granted', lines: ['Why: your income is under the limit.', 'Not right? Ask for a second look by a person.'], note: 'With reasons' },
    office: { title: 'Closed', lines: ['Decision, reason and officer recorded', 'Counted in the monthly check for fairness'], note: 'On record' },
  },
]

function View({ who, side, dark }: { who: string; side: Side; dark?: boolean }) {
  return (
    <div className={clsx('rounded-xl p-4 sm:p-6 lg:p-8', dark ? 'night' : 'bg-paper')}>
      <h3 className="mb-4 text-sub font-medium">{who}</h3>
      <Screen name="City services" className="min-h-72">
        <div className="flex grow flex-col p-5 sm:p-7">
          <p className="text-head font-medium">{side.title}</p>
          <ul className="mt-4 space-y-2.5 leading-relaxed">{side.lines.map((line) => <li key={line} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-fox" />{line}</li>)}</ul>
          <p className="mt-auto pt-8"><Tag on={side.waiting}>{side.note}</Tag></p>
        </div>
      </Screen>
    </div>
  )
}

/** One request, seen from both sides of the counter at the same moment. */
export function ServiceWalk() {
  const [at, setAt] = useState(0)
  const { resident, office } = steps[at]!
  return (
    <div className="mt-12 lg:mt-16">
      <StepList across steps={steps} at={at} onGo={setAt} />
      <div className="mt-8 grid gap-3 lg:mt-12 lg:grid-cols-2"><View who="What the resident sees" side={resident} /><View dark who="What the office sees" side={office} /></div>
      <div className="mt-5"><StepButtons at={at} count={steps.length} onGo={setAt} /></div>
    </div>
  )
}
