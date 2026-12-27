import { Suspense } from 'react'
import { Closing } from '@/components/sections/closing'
import { IndustryExplorer, IndustryExplorerFromUrl } from '@/components/sections/industries/industry-explorer'
import { Intro } from '@/components/ui/intro'
import { NightPage } from '@/components/ui/section'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Industries',
  description: 'One worked example each for financial services, government, manufacturing, logistics, healthcare and more: what the systems know, what it adds up to and who decides.',
  path: '/industries',
})
export const viewport = nightViewport

export default function IndustriesPage() {
  return (
    <NightPage>
      <Intro title={<span className="block max-w-[20ch]">Where one decision depends on many systems</span>}>
        <p>One worked example for each industry: what its systems know, what that adds up to, and the person who decides.</p>
      </Intro>
      <section className="border-t border-line" aria-label="Industries">
        <div className="shell pb-24 pt-12 lg:pb-32 lg:pt-16">
          <Suspense fallback={<IndustryExplorer />}><IndustryExplorerFromUrl /></Suspense>
        </div>
      </section>
      <Closing title="Which decision would you start with?" text="Tell us where your organization has the facts but can’t see them together. We’ll tell you whether we can help." action="Start a conversation" />
    </NightPage>
  )
}
