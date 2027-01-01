import clsx from 'clsx'
import { CircleHelp, Gauge, Receipt } from 'lucide-react'
import type { ReactNode } from 'react'
import { Band, Hero } from '@/components/kit/hero'
import { Block, Features, Head } from '@/components/kit/sections'
import { BarScreen, DeployScreen, IterateScreen, MeasureScreen, ReviewScreen } from '@/components/sections/evals/enterprise-screens'
import { PassMark } from '@/components/sections/evals/pass-mark'
import { Reveal } from '@/components/ui/reveal'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'AI evaluation for enterprise',
  description: 'Test an AI system on your own past cases, decide what counts as good, and keep checking once it is live.',
  path: '/evaluation/enterprise',
})
const contact = '/contact/?about=/evaluation/enterprise'

const steps: { title: string; text: string; screen: ReactNode }[] = [
  { title: 'Measure', text: 'Start with cases your team has already settled. Their answers are the exam, and the score shows where you stand.', screen: <MeasureScreen /> },
  { title: 'Set the bar', text: 'Write down what a good answer is, in the words of the people who do the work. Some rules can bend. Others never do.', screen: <BarScreen /> },
  { title: 'Ask a person', text: 'Hard cases go to someone who knows. They see the source next to the answer and mark what’s right, line by line.', screen: <ReviewScreen /> },
  { title: 'Improve, then run it again', text: 'Change one thing at a time and repeat the same test. You can see which change helped, and which only felt like it did.', screen: <IterateScreen /> },
  { title: 'Go live and keep checking', text: 'Work changes, and so do the documents behind it. The same bar keeps running in service, and a dip becomes new test cases.', screen: <DeployScreen /> },
]

export default function EnterpriseEvaluationPage() {
  return (
    <Page>
      <Hero title="Know it works before it goes to work" text="Testing for AI systems inside a company, on the cases you already know the answers to." scene="tools" status="direction" href={contact} />
      <Block titled="problem-title">
        <Head id="problem-title" label="The problem" title="A good demo isn’t proof" text="A system can impress a meeting and still fail on an ordinary Tuesday. Without a test, three questions stay open." />
        <Features items={[
          { icon: Gauge, title: 'Is it right often enough?', text: 'A handful of good answers says little about the next thousand.' },
          { icon: CircleHelp, title: 'Is it better than today?', text: 'You need a score for how the work goes now, or there’s nothing to compare with.' },
          { icon: Receipt, title: 'What does a mistake cost?', text: 'A clumsy sentence and a wrong payment shouldn’t count the same.' },
        ]} />
      </Block>
      <Block titled="mark-title" className="pb-4">
        <Head id="mark-title" label="The pass mark" title="You decide how sure is sure enough" text="Move the mark. A low one lets mistakes through. A high one gives people more to read." />
        <div className="mt-12 grid items-center gap-x-16 gap-y-10 lg:mt-16 lg:grid-cols-[3fr_2fr]">
          <PassMark />
          <ul className="space-y-7">
            {[['Scores you can trace', 'Every score leads back to a case, its source and the rule it met or missed.'], ['Different marks for different work', 'A reply about opening hours and one about a payment don’t need the same certainty.'], ['A clear path to a person', 'Anything under the mark waits for someone, with what they need to decide.']].map(([title, text]) => (
              <li key={title} className="flex gap-4"><span aria-hidden="true" className="mt-2 size-2.5 shrink-0 bg-fox" /><div><h3 className="text-sub font-medium">{title}</h3><p className="mt-1.5 max-w-[42ch] text-[1.0625rem] leading-relaxed text-soft">{text}</p></div></li>
            ))}
          </ul>
        </div>
      </Block>
      <Block titled="steps-title">
        <Head id="steps-title" label="How it works" title="From first score to daily check" text="One assistant that answers suppliers’ emails, followed through its testing." />
        <div className="mt-12 space-y-16 lg:mt-24 lg:space-y-20">
          {steps.map(({ title, text, screen }, i) => (
            <Reveal key={title} className="grid items-center gap-x-16 gap-y-7 lg:grid-cols-2">
              <div className={clsx(i % 2 === 1 && 'lg:order-2 lg:pl-6')}><h3 className="text-title font-normal">{title}</h3><p className="mt-4 max-w-[44ch] text-lead text-soft">{text}</p></div>
              <div className="lg:h-[36rem] xl:h-[32rem]">{screen}</div>
            </Reveal>
          ))}
        </div>
      </Block>
      <Band title="Bring fifty cases you already know the answer to" text="That’s enough to talk about what a first test would look like." scene="storehouse" href={contact} />
    </Page>
  )
}
