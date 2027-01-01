import { Bug, ClipboardList, FileBarChart, History, Layers, RefreshCw, ShieldCheck, Target, Users } from 'lucide-react'
import { Band, Hero } from '@/components/kit/hero'
import { Block, Features, Head } from '@/components/kit/sections'
import { ImageScreen, LanguageScreen } from '@/components/sections/evals/public-screens'
import { Walkthrough } from '@/components/sections/evals/walkthrough'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'AI test and evaluation for the public sector',
  description: 'Test AI for public services against your own rules, with a record that an auditor or a citizen can follow.',
  path: '/evaluation/public-sector',
})
const contact = '/contact/?about=/evaluation/public-sector'

export default function PublicSectorEvaluationPage() {
  return (
    <Page>
      <Hero title="Test it before the public does" text="Evaluation for AI in public services, against the rules you already answer to." scene="government" status="direction" href={contact} />
      <Block titled="kinds-title">
        <Head id="kinds-title" label="What can be tested" title="Systems that see, and systems that write" text="They fail in different ways, so they need different tests." />
        <ul className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-2">
          {[
            { title: 'Images and video', text: 'What did it find, what did it miss, and does it hold up in bad light or bad weather?', screen: <ImageScreen /> },
            { title: 'Language', text: 'Is the answer right, does it follow the rule, and would a citizen understand it?', screen: <LanguageScreen /> },
          ].map(({ title, text, screen }) => (
            <li key={title} className="flex flex-col rounded-xl bg-paper p-3"><div className="grow">{screen}</div><div className="p-4 pt-6 lg:p-5 lg:pt-7"><h3 className="text-sub font-medium">{title}</h3><p className="mt-2 max-w-[48ch] text-[1.0625rem] leading-relaxed text-soft">{text}</p></div></li>
          ))}
        </ul>
      </Block>
      <Block titled="why-title" className="[&>div]:pt-4 lg:[&>div]:pt-8">
        <Head id="why-title" label="Why it matters" title="People can’t choose another government" text="When a public system gets it wrong, the person affected has nowhere else to go." />
        <Features items={[
          { icon: ShieldCheck, title: 'Start with evidence', text: 'Show what the system was tested on, and how it did, before it meets a real case.' },
          { icon: RefreshCw, title: 'Test again when rules change', text: 'A new regulation or a new model version means the old result no longer counts.' },
          { icon: Bug, title: 'Look for the worst case', text: 'Try the unusual, the unfair and the hostile on purpose, while nobody can be hurt.' },
        ]} />
      </Block>
      <Block titled="walk-title" grey>
        <Head id="walk-title" label="How a test runs" title="Follow one case through" text="Five steps, from a citizen’s question to a caseworker’s decision." />
        <Walkthrough />
      </Block>
      <Block titled="parts-title">
        <Head id="parts-title" label="What we’re building" title="Everything a fair test needs" text="The parts we plan to bring together, shaped around each service." />
        <Features cards items={[
          { icon: Layers, title: 'Tests made for the service', text: 'Questions drawn from your own work, and kept out of any model’s reach.' },
          { icon: Target, title: 'A close look at weak spots', text: 'Extra cases wherever the first round shows trouble.' },
          { icon: Users, title: 'Reviewers who agree', text: 'Two people mark each hard case. Where they differ, the rule gets clearer.' },
          { icon: History, title: 'A full record', text: 'Who tested what, when, on which version, and what they decided.' },
          { icon: FileBarChart, title: 'Reports you can compare', text: 'The same layout every time, for one system over years or several side by side.' },
          { icon: ClipboardList, title: 'Planned attacks', text: 'Testers try to mislead the system and write down every way that worked.' },
        ]} />
      </Block>
      <Band title="Start with one service and its rules" text="Tell us which decision matters most, and who answers for it today." scene="rail" href={contact} />
    </Page>
  )
}
