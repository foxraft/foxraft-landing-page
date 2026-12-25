import Link from 'next/link'
import { Suspense } from 'react'
import { PageHero } from '@/components/layout/page-hero'
import { FinalCta } from '@/components/sections/final-cta'
import { ToolBuilder, ToolBuilderFromUrl } from '@/components/sections/tools/tool-builder'
import { tools } from '@/data/tools'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Tools',
  description: 'The AI, automation, data, analytics and integration tools behind Foxraft’s solutions. Combine them and see what they become.',
  path: '/tools',
})

const layers = [
  { title: 'One tool does one job', text: 'Document reading turns a scan into fields. On its own, that leaves you with a spreadsheet and the same amount of work.' },
  { title: 'A few together run a process', text: 'Add matching, rule checks and an approval queue, and most invoices can travel from inbox to ledger without help.' },
  { title: 'People make it dependable', text: 'Someone settles the odd cases and checks a sample. That’s when you can promise a result, and put a price on it.' },
]

export default function ToolsPage() {
  return (
    <>
      <PageHero title="A tool is only as useful as what you join it to">
        <p>These are the {tools.length} capabilities we build with. Pick a few and watch which solutions they add up to.</p>
      </PageHero>
      <section className="shell pb-24 lg:pb-32">
        <Suspense fallback={<ToolBuilder />}><ToolBuilderFromUrl /></Suspense>
      </section>
      <section className="border-t border-line bg-paper">
        <div className="shell band">
          <h2 className="max-w-[17ch] text-title">Why we don’t sell them one by one</h2>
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
          <Link href="/#raas" className="textlink mt-12 inline-block">See how that becomes Results as a Service</Link>
        </div>
      </section>
      <FinalCta title="Skip the tools. Tell us the problem." />
    </>
  )
}
