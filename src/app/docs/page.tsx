import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { GetStarted } from '@/components/kit/get-started'
import { CopyButton } from '@/components/sections/company/copy-button'
import { DocsFrame } from '@/components/sections/company/docs-frame'
import { PhaseList } from '@/components/sections/method/phase-list'
import { Statuses } from '@/components/sections/method/statuses'
import { Questions } from '@/components/sections/questions'
import { Page } from '@/components/ui/section'
import { Sim } from '@/components/ui/sim'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Documentation',
  description: 'How an engagement with Foxraft runs: the five phases, how to write a definition of done, how systems connect, and what our labels mean.',
  path: '/docs',
})

const starts = [
  { href: '#phases', title: 'How an engagement runs', text: 'Five phases, what you get in each, and the question that ends it.' },
  { href: '#done', title: 'Write a definition of done', text: 'A worked example you can copy and fill in yourself.' },
]

const parts = [
  { id: 'part-data', title: 'Data', href: '/data/environments', text: 'What a system learns from: records from your own systems, judgments from people who know the field, and environments where an agent can practice before it touches anything real.' },
  { id: 'part-applications', title: 'Applications', href: '/solutions/enterprise', text: 'Software around one decision. It gathers what the decision needs, proposes an answer with its reasons, and hands unusual cases to a person.' },
  { id: 'part-evaluation', title: 'Evaluation', href: '/evaluation/enterprise', text: 'A set of cases with known answers, run before launch and again after every change, so you can see what got better and what got worse.' },
]

const terms = [
  ['Outcome', 'The result you want, in words the people doing the work would use.'],
  ['Definition of done', 'The outcome with a number, a test and a date. Both sides sign it before building starts.'],
  ['Gate', 'The question that closes a phase. You answer it, and work goes on only if the answer is yes.'],
  ['Milestone', 'A point agreed in advance that deliverables and payments are tied to.'],
  ['Exception', 'A case the system shouldn’t settle alone. It goes to a named person with the facts attached.'],
  ['Record', 'The history of what the system saw, suggested and did, and who approved it.'],
] as const

const done = [
  ['Outcome', 'Every building permit gets a first check within one working day'],
  ['Today', 'Six working days on average'],
  ['Counts as checked', 'Documents complete, zone confirmed, missing items listed'],
  ['Tested on', '300 past permits with known results'],
  ['Passes when', '285 or more match the original decision'],
  ['Always goes to a person', 'Listed buildings and any refusal'],
  ['Who decides', 'The head of permits'],
] as const

const checks = ['Could someone outside the project tell whether it’s been met?', 'Do you have past cases to test it on?', 'Does it say which cases a person keeps?', 'Is one person named who can say yes?']

const steps = [
  { id: 'connections-read', title: 'Read first', text: 'The system looks at copies or read-only views. Nothing in your systems changes, and we learn where the data is thin.' },
  { id: 'connections-suggest', title: 'Then suggest', text: 'It proposes an action next to the person who would normally take it. Their corrections become test cases.' },
  { id: 'connections-act', title: 'Then act', text: 'It takes the actions you’ve approved, within limits you’ve set. Each connection can be paused without stopping the others.' },
]

const prose = 'max-w-[62ch] text-[1.0625rem] leading-relaxed text-soft'

export default function DocsPage() {
  return (
    <Page>
      <DocsFrame>
        <section id="overview" aria-labelledby="overview-title" className="pb-14 lg:pb-20">
          <h1 id="overview-title" className="text-plate font-normal">Documentation</h1>
          <p className="mt-6 max-w-[54ch] text-lead text-soft">How we work with an organization, from the first conversation to a system in daily use. Foxraft is early, so this describes the method and not a finished product.</p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {starts.map(({ href, title, text }) => (
              <li key={href}>
                <a href={href} className="group flex h-full flex-col rounded-xl border border-line p-6 transition-colors hover:border-ink">
                  <span className="text-sub font-medium">{title}</span>
                  <span className="mt-2 leading-relaxed text-soft">{text}</span>
                  <ArrowRight size={18} aria-hidden="true" className="mt-6 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <Chapter id="parts" title="What we build" text="Three parts. Each can stand alone, and each makes the next one easier.">
          {parts.map(({ id, title, href, text }) => (
            <div key={id} id={id} className="border-t border-line py-7 first:border-t-0 first:pt-0">
              <h3 className="text-sub font-medium">{title}</h3>
              <p className={`mt-2.5 ${prose}`}>{text}</p>
              <Link href={href} className="textlink mt-4 inline-block">More on {title.toLowerCase()}</Link>
            </div>
          ))}
        </Chapter>

        <Chapter id="terms" title="Words we use">
          <dl className="border-t border-line">
            {terms.map(([name, text]) => <div key={name} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[12rem_minmax(0,1fr)]"><dt className="text-[1.0625rem] font-medium">{name}</dt><dd className={prose}>{text}</dd></div>)}
          </dl>
        </Chapter>

        <Chapter id="phases" title="The five phases" text="Timings are indicative. The scope, deliverables and cost of a phase are agreed before it begins, and you decide at the end of it whether to go on.">
          <PhaseList />
        </Chapter>

        <Chapter id="done" title="A definition of done" text="One page that both sides can check. If it’s hard to write, that’s worth finding out before anything is built.">
          <div id="done-example">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
              <h3 className="text-sub font-medium">A worked example</h3>
              <Sim>Sample data, for an invented city office</Sim>
            </div>
            <div className="mt-4 rounded-xl bg-paper p-3">
              <dl className="px-3">
                {done.map(([name, text]) => <div key={name} className="grid gap-x-6 gap-y-0.5 border-b border-line py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)]"><dt className="text-soft">{name}</dt><dd className="font-medium">{text}</dd></div>)}
              </dl>
              <div className="pt-3"><CopyButton label="Copy as a blank form" text={done.map(([name]) => `${name}: `).join('\n')} /></div>
            </div>
          </div>
          <div id="done-check" className="mt-12">
            <h3 className="text-sub font-medium">Is yours clear enough?</h3>
            <ul className="mt-4 space-y-3 text-[1.0625rem]">{checks.map((check) => <li key={check} className="flex gap-3"><span aria-hidden="true" className="mt-[0.5em] size-2 shrink-0 bg-fox" />{check}</li>)}</ul>
          </div>
        </Chapter>

        <Chapter id="connections" title="Connecting systems" text="We expect to work with what you already run. Connections are made one at a time, and each one earns its next step.">
          <ol>
            {steps.map(({ id, title, text }, i) => (
              <li key={id} id={id} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-5 pb-9 last:pb-0">
                {i < steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-5 top-10 w-px bg-edge" />}
                <span aria-hidden="true" className={`grid size-10 place-items-center rounded-md font-medium ${i === steps.length - 1 ? 'bg-fox' : 'bg-paper'}`}>{i + 1}</span>
                <div><h3 className="pt-1.5 text-sub font-medium">{title}</h3><p className={`mt-2 ${prose}`}>{text}</p></div>
              </li>
            ))}
          </ol>
        </Chapter>

        <Chapter id="data-access" title="Data and access">
          <p className={prose}>Where the system runs, who can reach your data, how long it’s kept and who owns what comes out of it are agreed in each engagement, before any data is shared. We start with the smallest set that answers the question.</p>
          <Link href="/security" className="textlink mt-5 inline-block">Read about security</Link>
        </Chapter>

        <Chapter id="status" title="What the labels mean" text="Every offer on this site carries one of three labels, so you never have to guess how real something is.">
          <Statuses />
        </Chapter>

        <Questions />

        <section id="help" aria-labelledby="help-title" className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-xl bg-fox p-7 lg:p-10">
          <div>
            <h2 id="help-title" className="text-title font-normal">Get help</h2>
            <p className="mt-2 max-w-[40ch] text-lead">If something here is unclear, ask. The answer usually improves the page.</p>
          </div>
          <GetStarted href="/contact/?about=/docs">Ask a question</GetStarted>
        </section>
      </DocsFrame>
    </Page>
  )
}

/** One section of the documentation, with its heading. */
function Chapter({ id, title, text, children }: { id: string; title: string; text?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-14 lg:py-20">
      <h2 id={`${id}-title`} className="text-title font-normal">{title}</h2>
      {text && <p className="mt-4 max-w-[54ch] text-lead text-soft">{text}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}
