import { Suspense } from 'react'
import { Closing } from '@/components/sections/closing'
import { IndustryExplorer, IndustryExplorerFromUrl } from '@/components/sections/industries/industry-explorer'
import { SolutionMatrix } from '@/components/sections/industries/solution-matrix'
import { Intro } from '@/components/ui/intro'
import { NightPage, Section, SectionHead } from '@/components/ui/section'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Industries',
  description: 'Where Foxraft could create value in financial services, government, manufacturing, logistics, healthcare and more, and which decisions would stay with people.',
  path: '/industries',
})
export const viewport = nightViewport

export default function IndustriesPage() {
  return (
    <NightPage>
      <Intro title={<span className="block max-w-[17ch]">Where work gets stuck, industry by industry</span>}>
        <p>Every industry has steps a platform could prepare and decisions that should stay with people. Choose yours to see where we’d draw the line, and where we think we could help.</p>
      </Intro>
      <section className="border-t border-line" aria-label="Industries">
        <div className="shell pb-24 pt-12 lg:pb-32 lg:pt-16">
          <Suspense fallback={<IndustryExplorer />}><IndustryExplorerFromUrl /></Suspense>
        </div>
      </section>
      <Section titled="matrix-title" deck>
        <SectionHead id="matrix-title" title="The same problems, under different names"><p>A hospital and a haulage firm both receive forms nobody wants to type. Each mark shows an industry we’d design that solution for.</p></SectionHead>
        <div className="mt-12 lg:mt-16"><SolutionMatrix /></div>
      </Section>
      <Closing title="Is your industry missing? Ask anyway." text="Tell us what your organization does and where the work slows down. We’ll tell you whether we can help." action="Start a conversation" />
    </NightPage>
  )
}
