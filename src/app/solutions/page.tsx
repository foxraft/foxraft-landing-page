import { Suspense } from 'react'
import { Closing } from '@/components/sections/closing'
import { Diagnosis } from '@/components/sections/solutions/diagnosis'
import { Explorer, SolutionExplorer } from '@/components/sections/solutions/explorer'
import { Overlap } from '@/components/sections/solutions/overlap'
import { Intro } from '@/components/ui/intro'
import { NightPage, Section, SectionHead } from '@/components/ui/section'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Solutions',
  description: 'The organizational problems Foxraft takes on, the systems we’d build for each, and twelve smaller places to start.',
  path: '/solutions',
})
export const viewport = nightViewport

export default function SolutionsPage() {
  return (
    <NightPage>
      <Intro title={<span className="block max-w-[17ch]">Start with the problem you keep working around</span>}>
        <p>What slows an organization down is rarely one bad tool. It’s the gaps between good ones. Find the sentence you’ve said out loud, and see what we’d build to end it.</p>
      </Intro>
      <Diagnosis />
      <Overlap />
      <Section id="start" titled="start-title">
        <SectionHead id="start-title" title="Twelve smaller places to start"><p>A platform can begin with a single outcome. Each of these would be a contained first deployment with a clear definition of done.</p></SectionHead>
        <div className="mt-12 lg:mt-16">
          <Suspense fallback={<Explorer />}>
            <SolutionExplorer />
          </Suspense>
        </div>
      </Section>
      <Closing title="Didn’t find your sentence?" text="Tell us what your organization keeps working around. We’ll tell you whether a platform is the right answer." action="Describe the problem" />
    </NightPage>
  )
}
