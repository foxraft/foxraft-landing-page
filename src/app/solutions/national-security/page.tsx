import { FileSearch, Route, Truck } from 'lucide-react'
import { GetStarted } from '@/components/kit/get-started'
import { Band } from '@/components/kit/hero'
import { Picture, type Scene } from '@/components/kit/picture'
import { Block, Features, Head, LinkCards } from '@/components/kit/sections'
import { Brief } from '@/components/sections/solutions/brief'
import { Supply } from '@/components/sections/solutions/supply'
import { Accordion } from '@/components/ui/accordion'
import { Page } from '@/components/ui/section'
import { Status } from '@/components/ui/status'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'National Security',
  description: 'AI systems for sourced briefs, logistics and planning. A support role, with a person who decides.',
  path: '/solutions/national-security',
})
const contact = '/contact/?about=/solutions/national-security'

const panels: { scene: Scene; place: string }[] = [
  { scene: 'servers', place: 'left-[62%] top-0' },
  { scene: 'rail', place: 'left-[31%] top-[9%]' },
  { scene: 'dock', place: 'left-0 top-[18%]' },
]

const limits = [
  { title: 'Support work only', text: 'What we describe here is briefs, supplies and planning. Nothing on this page acts by itself.' },
  { title: 'Sources stay attached', text: 'A claim without a source is marked as one, and never dressed up as a finding.' },
  { title: 'No silent decisions', text: 'A named person decides, sees the sources first, and can always stop the system.' },
]

export default function NationalSecurityPage() {
  return (
    <Page>
      <section className="night overflow-hidden">
        <div className="grid items-center gap-y-6 lg:min-h-[min(52rem,calc(100svh-4.5rem))] lg:grid-cols-[1fr_1.15fr]">
          <div className="px-5 pb-4 pt-16 sm:px-8 lg:py-24 lg:pl-[max(3rem,calc(50vw-39rem))] lg:pr-10">
            <h1 className="text-display font-normal">Clear facts for hard days</h1>
            <p className="mt-6 max-w-[40ch] text-lead text-soft">Systems for briefs, logistics and planning, for the people who keep a country supplied and safe.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><GetStarted light href={contact} /><Status id="engagement" className="min-h-11" /></div>
          </div>
          <div>
            {/* Three leaning sheets, one behind the other, running off the edge. */}
            <div aria-hidden="true" className="relative mx-5 aspect-[5/4] lg:mx-0 lg:-mr-16">
              {panels.map(({ scene, place }) => (
                <div key={scene} className={`absolute h-[62%] w-[44%] translate-y-[10%] skew-y-[24deg] overflow-hidden rounded-xl border-4 border-night ${place}`}>
                  <div className="absolute inset-x-0 -inset-y-[45%] -skew-y-[24deg]"><Picture scene={scene} first /><div className="absolute inset-0 bg-coal/30" /></div>
                </div>
              ))}
            </div>
            <p className="px-5 pb-6 text-right text-sm text-soft">Some pictures made with AI</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="brief-title" className="night"><div className="shell pb-20 pt-16 lg:pb-32 lg:pt-24">
        <Head id="brief-title" title="Every sentence shows its source." text="Many reports become one short brief. Where sources disagree, the brief says so." />
        <div className="mt-12 lg:mt-16"><Brief /></div>
      </div></section>

      <Block titled="jobs-title">
        <Head id="jobs-title" title="Three jobs, all of them support." />
        <Features cards items={[
          { icon: FileSearch, title: 'Sourced briefs', text: 'Scattered reports, in several languages, gathered into a page that can be checked line by line.' },
          { icon: Truck, title: 'Logistics', text: 'What is where, what runs out next, and what a closed road would change.' },
          { icon: Route, title: 'Planning', text: 'Several plans side by side, each with its assumptions written out, for storms, outages and evacuations.' },
        ]} />
      </Block>

      <Block grey titled="supply-title">
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.3fr_1fr]">
          <h2 id="supply-title" className="text-plate font-normal">Close a road. See who runs short.</h2>
          <p className="max-w-[46ch] text-lead text-soft">A flood has closed the bridge. Change which roads are open, and the plan is worked out again.</p>
        </div>
        <div className="mt-10 lg:mt-14"><Supply /></div>
      </Block>

      <section aria-labelledby="limits-title" className="night"><div className="shell py-20 lg:py-32">
        <h2 id="limits-title" className="max-w-[14em] text-plate font-normal">Where the system stops.</h2>
        <ul className="mt-12 border-t border-line lg:mt-20">{limits.map(({ title, text }) => <li key={title} className="grid gap-x-16 gap-y-2 border-b border-line py-7 lg:grid-cols-[1fr_1.4fr] lg:py-10"><h3 className="text-title font-normal">{title}</h3><p className="max-w-[46ch] text-lead text-soft">{text}</p></li>)}</ul>
      </div></section>

      <Block grey titled="start-title">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
          <div><h2 id="start-title" className="text-title font-normal">How work would begin</h2><p className="mt-4 max-w-[34ch] text-lead text-soft">Slowly, in the open, and without sensitive material.</p></div>
          <Accordion items={[
            { question: 'Do you hold clearances or certifications?', answer: 'No. Foxraft is an early-stage company. If your work calls for either, tell us in the first conversation, so that nobody loses time.' },
            { question: 'What would a first step look like?', answer: 'A trial on public or made-up material, such as a flood exercise. You see how the system handles sources, doubt and mistakes before anything real is discussed.' },
            { question: 'Where would it run?', answer: 'That’s agreed in each engagement, together with who can reach it, what is recorded and how it can be switched off.' },
          ]} />
        </div>
      </Block>

      <Block titled="more-title">
        <Head id="more-title" title="Read on." />
        <LinkCards items={[
          { href: '/evaluation/public-sector', title: 'Testing a system before people depend on it', label: 'Test & Evals', scene: 'government' },
          { href: '/security', title: 'How we think about security', label: 'Company', scene: 'skyline' },
        ]} />
      </Block>

      <Band scene="servers" title="Start with a question, not a secret." text="Please don’t send sensitive material through this site." href={contact} />
    </Page>
  )
}
