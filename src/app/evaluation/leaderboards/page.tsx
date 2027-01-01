import { Lock, RotateCcw, UserCheck } from 'lucide-react'
import { GetStarted } from '@/components/kit/get-started'
import { Block, Features, Head } from '@/components/kit/sections'
import { Board } from '@/components/sections/evals/board'
import { Page } from '@/components/ui/section'
import { Status } from '@/components/ui/status'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Frontier leaderboards',
  description: 'A preview of how Foxraft plans to rank AI models on private tests. Every model and score shown is made up.',
  path: '/evaluation/leaderboards',
})
const contact = '/contact/?about=/evaluation/leaderboards'

const rules = [
  ['Write the questions', 'People who do the work write new tasks, and agree on what a right answer is.'],
  ['Lock them away', 'Nobody outside the test team sees them, including the makers of the models.'],
  ['Run every model the same way', 'Same instructions, same tools, same time, and several tries at each task.'],
  ['Mark without names', 'Graders don’t know whose answer they’re reading. Hard ones get a second reader.'],
  ['Publish the range', 'A score comes with its margin. Where two margins overlap, it’s a tie.'],
  ['Retire old questions', 'A task that has been used too often leaves the test, and a new one comes in.'],
] as const

export default function LeaderboardsPage() {
  return (
    <Page>
      <section className="shell grid items-end gap-x-20 gap-y-12 pb-14 pt-14 lg:grid-cols-[3fr_2fr] lg:pb-20 lg:pt-24">
        <div>
          <h1 className="text-display font-normal">Rankings that can admit a tie</h1>
          <p className="mt-6 max-w-[46ch] text-lead text-soft">We’re planning leaderboards built on private tests. This is a working preview, filled with models we made up.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><GetStarted href="#board">See the preview</GetStarted><Status id="direction" label="In development" className="min-h-11" /></div>
        </div>
        <dl>
          {[['5', 'kinds of test, from using tools to staying in bounds'], ['8', 'invented models, so nobody’s real score is implied'], ['0', 'real results published so far']].map(([count, text]) => <div key={count} className="flex items-baseline gap-6 border-t border-line py-5"><dt className="w-14 shrink-0 text-title">{count}</dt><dd className="text-soft">{text}</dd></div>)}
        </dl>
      </section>
      <section id="board" aria-labelledby="board-title" className="shell scroll-mt-28 border-t border-line pb-16 pt-8 lg:pb-28"><h2 id="board-title" className="sr-only">Sample leaderboards</h2><Board /></section>
      <Block titled="rules-title" grey>
        <Head id="rules-title" left title="How a real one would be run" text="A ranking is only as good as the rules behind it. These are the ones we’d start from." />
        <ol className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {rules.map(([title, text], i) => <li key={title} className="border-t border-edge pb-10 pt-5 lg:pb-14"><span aria-hidden="true" className="text-soft">{i + 1}</span><h3 className="mt-4 text-sub font-medium">{title}</h3><p className="mt-2 max-w-[38ch] text-[1.0625rem] leading-relaxed text-soft">{text}</p></li>)}
        </ol>
      </Block>
      <Block titled="fair-title">
        <Head id="fair-title" title="What would keep it fair" />
        <Features items={[
          { icon: Lock, title: 'No paid places', text: 'Being ranked, or ranked higher, would never be for sale.' },
          { icon: RotateCcw, title: 'First try counts', text: 'A model’s first meeting with the test is the one on the board.' },
          { icon: UserCheck, title: 'Our interests, in the open', text: 'If we’ve worked with a model’s maker, the board would say so.' },
        ]} />
        <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-xl border border-edge p-7 sm:p-10 lg:mt-24 lg:flex-row lg:items-center lg:p-14">
          <div><h2 className="text-title font-normal">Have a model to test?</h2><p className="mt-3 max-w-[48ch] text-lead text-soft">Tell us what it’s for. Early conversations will shape what we test first.</p></div>
          <GetStarted href={contact}>Talk to us</GetStarted>
        </div>
      </Block>
    </Page>
  )
}
