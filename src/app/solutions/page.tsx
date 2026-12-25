import { Suspense } from 'react'
import { PageHero } from '@/components/layout/page-hero'
import { FinalCta } from '@/components/sections/final-cta'
import { Explorer, SolutionExplorer } from '@/components/sections/solutions/explorer'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Solutions',
  description: 'Search twelve ways Foxraft can turn a business problem into a measurable outcome. Filter by category, industry and delivery model.',
  path: '/solutions',
})

export default function SolutionsPage() {
  return (
    <>
      <PageHero title="Start with the problem you’d most like to stop having">
        <p>Each solution mixes software, automation and people differently. The icons show who does what, and the fox marks the result.</p>
      </PageHero>
      <Suspense fallback={<Explorer />}>
        <SolutionExplorer />
      </Suspense>
      <FinalCta title="Is your problem not on the list?" />
    </>
  )
}
