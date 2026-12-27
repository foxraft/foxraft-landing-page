import Link from 'next/link'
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
  title: 'How we work',
  description: 'Understand, engineer, deploy, operate, expand. How Foxraft builds an independent platform for one organization from a shared foundation.',
  path: '/how-we-work',
})
export const viewport = nightViewport

export default function HowWeWorkPage() {
  return (
    <NightPage>
      <Intro title={<span className="block max-w-[18ch]">Five phases, with a decision at the end of each</span>}>
        <p>Each engagement is structured around clearly defined phases. At the end of each phase, you can review the outcomes and decide whether to proceed. Deliverables, fees and any transition requirements are agreed upfront.</p>
      </Intro>
      <section className="shell pb-20 max-lg:pt-10 lg:pb-28" aria-label="The plan">
        <Plan />
        <Note className="mt-8">Typical timelines are indicative and depend on project scope, data readiness, integration complexity and stakeholder availability.</Note>
      </section>
      <section className="shell pb-10" aria-labelledby="phases-title">
        <h2 id="phases-title" className="sr-only">The phases in detail</h2>
        <PhaseList />
        <p className="border-t border-line pt-8 text-lead text-soft">Every phase is measured against one sentence. <Link href="/#outcome" className="textlink text-ink">Write your own definition of done</Link></p>
      </section>
      <Section titled="divide-title" deck>
        <SectionHead id="divide-title" title="Shared engineering. Separate organizations."><p>The design reuses engineering and keeps each organization’s data apart.</p></SectionHead>
        <div className="mt-12 lg:mt-16"><Divide /></div>
      </Section>
      <Section id="status" titled="status-title">
        <SectionHead id="status-title" title="What exists, what we build, where it’s heading"><p>We’re early, so we label things. You’ll see these three marks across the site.</p></SectionHead>
        <div className="mt-12 lg:mt-20"><Statuses /></div>
      </Section>
      <Questions />
      <Closing title="The first phase is mostly listening." text="Tell us how your organization works today and what you’d like to be different." action="Start a conversation" />
    </NightPage>
  )
}
