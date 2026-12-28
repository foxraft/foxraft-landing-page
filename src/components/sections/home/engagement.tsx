import Link from 'next/link'
import { Note } from '@/components/ui/note'
import { Section } from '@/components/ui/section'
import { EngagementJourney } from './engagement-journey'

/** How it runs: five phases on one line, and the decision at the end of each. The full version is on /how-we-work. */
export function Engagement() {
  return (
    <Section id="engagement" titled="engagement-title" day>
      <h2 id="engagement-title" className="text-plate">From business problem <span className="lg:block">to operational outcome.</span></h2>
      <EngagementJourney />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-12 gap-y-2 md:mt-12">
        <Note>Timelines are indicative and depend on scope, data, integrations and stakeholder availability.</Note>
        <Link href="/how-we-work" className="textlink inline-flex min-h-11 items-center">See how we work in detail</Link>
      </div>
    </Section>
  )
}
