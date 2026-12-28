import { Outcome } from '@/components/sections/method/outcome'
import { Closing } from '@/components/sections/closing'
import { Divide } from '@/components/sections/method/divide'
import { PhaseList } from '@/components/sections/method/phase-list'
import { Plan } from '@/components/sections/method/plan'
import { Statuses } from '@/components/sections/method/statuses'
import { Questions } from '@/components/sections/questions'
import { Intro } from '@/components/ui/intro'
import { Note } from '@/components/ui/note'
import { NightPage, Section, SectionHead } from '@/components/ui/section'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Approach',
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
      <section className="shell pb-20 max-lg:pt-10 lg:pb-28" aria-label="The plan">
        <Plan />
        <Note className="mt-8">Typical timelines are indicative and depend on project scope, data readiness, integration complexity and stakeholder availability.</Note>
      </section>
      <section className="shell pb-10" aria-labelledby="phases-title">
        <h2 id="phases-title" className="sr-only">The phases in detail</h2>
        <PhaseList />
      </section>
      <Outcome />
      <Section id="foundation" titled="divide-title">
        <SectionHead id="divide-title" title="Shared engineering. Separate organizations."><p>The design reuses engineering and keeps each organization’s data apart.</p></SectionHead>
        <div className="mt-12 lg:mt-16"><Divide /></div>
      </Section>
      <Section id="status" titled="status-title">
        <SectionHead id="status-title" title="What exists, what we build, where it’s heading"><p>We’re early, so we label things. You’ll see these three marks across the site.</p></SectionHead>
        <div className="mt-12 lg:mt-20"><Statuses /></div>
      </Section>
      <Questions />
      <Closing title="The first phase is mostly listening." text="Tell us how your organization works today, and which problem you’d like settled." />
    </NightPage>
  )
}
