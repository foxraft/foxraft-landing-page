import Link from 'next/link'
import { Suspense } from 'react'
import { PageHero } from '@/components/layout/page-hero'
import { FinalCta } from '@/components/sections/final-cta'
import { ToolBuilder, ToolBuilderFromUrl } from '@/components/sections/tools/tool-builder'
import { Status } from '@/components/ui/status'
import { tools } from '@/data/tools'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Tools',
  description: 'The AI, automation, data, analytics and integration tools behind Foxraft’s solutions. Combine them and see what they become.',
  path: '/tools',
})

const layers = [
  { title: 'Use a single tool', text: 'Need one job done? Document reading, for example, would turn scans into fields for your team to use its own way.' },
  { title: 'Join a few together', text: 'Add matching, rule checks and an approval queue, and most invoices can travel from inbox to ledger without help.' },
  { title: 'Hand over the whole job', text: 'Our people settle the odd cases and check a sample. The deliverables and costs are agreed before work begins.' },
]

export default function ToolsPage() {
  return (
    <>
      <PageHero title="Tools that each do one job well">
        <p>These are the parts we’re designing solutions from. Pick from the {tools.length} and watch what they add up to.</p>
        <Status id="direction" className="mt-6" />
      </PageHero>
      <section className="shell pb-24 lg:pb-32">
        <Suspense fallback={<ToolBuilder />}><ToolBuilderFromUrl /></Suspense>
      </section>
      <section className="border-t border-line bg-paper">
        <div className="shell band">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
            <h2 className="max-w-[18ch] text-title lg:col-span-7">Start with one tool. Add more when you need to.</h2>
            <p className="max-w-[46ch] text-lead text-soft lg:col-span-5">If one tool solves it, that’s all you need. If the job is bigger, we can join tools together or take the work on for you.</p>
          </div>
          <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3 lg:mt-16">
            {layers.map((layer, index) => (
              <li key={layer.title}>
                <div aria-hidden="true" className="flex h-14 gap-1.5">
                  {Array.from({ length: 6 }, (_, i) => <span key={i} className={i < [1, 4, 6][index]! ? 'flex-1 rounded-sm bg-fox' : 'flex-1 rounded-sm border border-dashed border-ink/25'} />)}
                </div>
                <h3 className="mt-6 text-head">{layer.title}</h3>
                <p className="mt-3 max-w-[40ch] text-lead text-soft">{layer.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/#raas" className="textlink mt-12 inline-block">See how Results as a Service works</Link>
        </div>
      </section>
      <FinalCta title="Not sure which tool you need? Tell us the problem." />
    </>
  )
}
