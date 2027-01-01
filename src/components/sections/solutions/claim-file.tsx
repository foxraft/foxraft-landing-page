'use client'

import clsx from 'clsx'
import { Check, CircleHelp } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Screen, Tag } from './screen'
import { StepButtons, StepList } from './step-list'

const steps = [
  { name: 'The file arrives', text: 'A letter, four photos and a plumber’s bill, in one email.' },
  { name: 'It gets read', text: 'Dates, causes and amounts are picked out, each tied to the line it came from.' },
  { name: 'It meets the policy', text: 'Every fact is held against the clause that applies to it.' },
  { name: 'Gaps become questions', text: 'What’s missing turns into one clear question, ready to send.' },
  { name: 'An adjuster decides', text: 'The proposal, its reasons and its doubts arrive on one page.' },
]

/** A phrase in the letter that lights up once the system has read it. */
function Found({ on, children }: { on: boolean; children: ReactNode }) {
  return <mark className={clsx('rounded-[2px] text-inherit transition-colors duration-500', on ? 'bg-fox text-coal' : 'bg-transparent')}>{children}</mark>
}

const Row = ({ name, children }: { name: string; children: ReactNode }) => <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3 last:border-0"><dt className="text-soft">{name}</dt><dd>{children}</dd></div>
const Line = ({ ok = true, children }: { ok?: boolean; children: ReactNode }) => <li className="flex gap-3 border-b border-line py-3 last:border-0">{ok ? <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0" /> : <CircleHelp size={20} aria-hidden="true" className="mt-0.5 shrink-0" />}<span>{children}</span></li>

const results: { title: string; body: ReactNode }[] = [
  { title: 'In the email', body: <ul><Line>Letter from the policyholder, 1 page</Line><Line>Photos of the storeroom, 4</Line><Line>Bill from a plumber, 1 page</Line></ul> },
  { title: 'Found in the letter', body: <dl><Row name="When">March 3, at night</Row><Row name="Cause">Burst pipe above the storeroom</Row><Row name="Lost">40 bags of flour, one mixer</Row><Row name="Repaired">March 4, by a plumber</Row></dl> },
  { title: 'Held against the policy', body: <ul><Line>Burst pipes are covered. Clause 4.2</Line><Line>Stock is covered up to the agreed limit. Clause 6.1</Line><Line>Reported within 14 days. Clause 9.3</Line><Line ok={false}>Machines are covered by age. Clause 6.4 needs the year.</Line></ul> },
  { title: 'One thing is missing', body: <div className="rounded-md bg-paper p-5"><p className="text-[0.9375rem] text-soft">Draft to the policyholder</p><p className="mt-2">Thank you for your letter. To finish, we need to know how old the mixer was. A photo of its plate or the receipt is enough.</p></div> },
  { title: 'Proposed decision', body: <><p className="text-head font-medium">Pay the stock. Pay the mixer by age.</p><ul className="mt-3"><Line>The cause and the stock are clear, with sources.</Line><Line ok={false}>The receipt shows 2021, but the photo is blurred.</Line></ul><p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2"><Tag on>Waiting for the adjuster</Tag><span className="text-[0.9375rem] text-soft">Accept, change or send back</span></p></> },
]

/** One claim, from an email to a decision. The letter stays in view while the page beside it changes. */
export function ClaimFile() {
  const [at, setAt] = useState(0)
  const read = at > 0
  const { title, body } = results[at]!
  return (
    <div className="mt-12 grid items-start gap-x-14 gap-y-10 lg:mt-16 lg:grid-cols-[21rem_1fr]">
      <div><StepList steps={steps} at={at} onGo={setAt} /></div>
      <div className="lg:sticky lg:top-28">
        <Screen name="Claim 0418, storeroom" className="lg:min-h-[32rem]">
          <div className="grid grow lg:grid-cols-2">
            <div className="bg-paper p-5 sm:p-8 lg:p-10">
              <div className="h-full bg-white p-6 text-[1.0625rem] leading-relaxed ring-1 ring-inset ring-line sm:p-7">
                <p className="text-[0.9375rem] text-soft">Letter, page 1</p>
                <p className="mt-5">Hello,</p>
                <p className="mt-3"><Found on={read}>On the night of March 3</Found> a <Found on={read}>pipe above our storeroom burst</Found>. We found it when we came in to bake.</p>
                <p className="mt-3">We lost <Found on={read}>40 bags of flour</Found> and <Found on={read}>the big mixer</Found> no longer starts. The plumber came <Found on={read}>the next morning</Found>. His bill is attached.</p>
                <p className="mt-3">Please tell us what you need.</p>
              </div>
            </div>
            <div className="min-h-[21rem] p-5 sm:p-8 lg:p-10"><h3 className="mb-3 text-sub font-medium">{title}</h3>{body}</div>
          </div>
        </Screen>
        <div className="mt-5"><StepButtons at={at} count={steps.length} onGo={setAt} /></div>
      </div>
    </div>
  )
}
