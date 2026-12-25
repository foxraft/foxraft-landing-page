import { Suspense } from 'react'
import { PageHero } from '@/components/layout/page-hero'
import { FinalCta } from '@/components/sections/final-cta'
import { IndustryExplorer, IndustryExplorerFromUrl } from '@/components/sections/industries/industry-explorer'
import { SolutionMatrix } from '@/components/sections/industries/solution-matrix'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Industries',
  description: 'Where Foxraft could help in financial services, healthcare, logistics, retail, manufacturing, recruitment, professional services and education.',
  path: '/industries',
})

export default function IndustriesPage() {
  return (
    <>
      <PageHero title="Eight industries, and the same few kinds of stuck">
        <p>We haven’t picked one sector. We’re exploring where our approach helps most, and these are the places we’re looking. The examples are illustrative.</p>
      </PageHero>
      <section className="shell pb-24 lg:pb-32">
        <Suspense fallback={<IndustryExplorer />}><IndustryExplorerFromUrl /></Suspense>
      </section>
      <section className="border-t border-line bg-paper">
        <div className="shell band">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
            <h2 className="text-title lg:col-span-7">Problems cross borders between industries</h2>
            <p className="max-w-[46ch] text-lead text-soft lg:col-span-5">A hospital and a haulage firm both receive forms nobody wants to type. Each fox marks a place where a solution fits.</p>
          </div>
          <div className="mt-12"><SolutionMatrix /></div>
        </div>
      </section>
      <FinalCta title="Is your industry missing? Ask anyway." />
    </>
  )
}
