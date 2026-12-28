import { Closing } from '@/components/sections/closing'
import { PhaseList } from '@/components/sections/method/phase-list'
import { Statuses } from '@/components/sections/method/statuses'
import { Questions } from '@/components/sections/questions'
import { Intro } from '@/components/ui/intro'
import { Note } from '@/components/ui/note'
import { NightPage, Section, SectionHead } from '@/components/ui/section'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'How we work',
  description: 'Understand, engineer, deploy, operate, expand. How Foxraft engineers an intelligence system around one business problem, with a decision at the end of each phase.',
  path: '/how-we-work',
})
export const viewport = nightViewport

export default function HowWeWorkPage() {
  return (
    <NightPage>
      <Intro title={<span className="block max-w-[18ch]">Five phases, with a decision at the end of each</span>}>
        <p>We start from a business problem, agree on the result, and engineer the system around it. At the end of each phase, you review the outcomes and decide whether to proceed. Deliverables, fees and any transition requirements are agreed upfront.</p>
      </Intro>
      <section className="shell pb-16 lg:pb-24" aria-labelledby="phases-title">
        <h2 id="phases-title" className="sr-only">The phases in detail</h2>
        <PhaseList />
        <Note className="border-t border-line pt-6">Typical timelines are indicative and depend on project scope, data readiness, integration complexity and stakeholder availability.</Note>
      </section>
      <Questions />
      <Section id="status" titled="status-title">
        <SectionHead id="status-title" title="What exists, what we build, where it’s heading"><p>We’re early, so we label things. You’ll see these three marks across the site.</p></SectionHead>
        <div className="mt-12 lg:mt-20"><Statuses /></div>
      </Section>
      <Closing title="The first phase is mostly listening." text="Tell us how your organization works today, and which problem you’d like settled." />
    </NightPage>
  )
}
