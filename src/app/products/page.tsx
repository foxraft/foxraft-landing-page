import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { FoxHead } from '@/components/brand/logo'
import { ProductMark } from '@/components/brand/product-mark'
import { Closing } from '@/components/sections/closing'
import { ControlPlanner } from '@/components/sections/home/control-planner'
import { PlatformExplorer } from '@/components/sections/home/platform-explorer'
import { PlatformSteps } from '@/components/sections/home/platform-steps'
import { NightPage, Section, SectionHead } from '@/components/ui/section'
import { Sim } from '@/components/ui/sim'
import { Status } from '@/components/ui/status'
import { finding, northstar, plans, sources, stages, tasks } from '@/data/northstar'
import { products } from '@/data/products'
import { nightViewport, pageMeta } from '@/lib/metadata'
import type { ProductId } from '@/types'

export const metadata = pageMeta({
  title: 'Platform: Span, Bearing and Den',
  description: 'Three products in development on one platform. Span connects your systems, Bearing sets out the options for a decision, and Den carries out the plan you approve.',
  path: '/products',
})
export const viewport = nightViewport

const plan = plans.find(({ recommended }) => recommended)!
const [order, ...others] = tasks[plan.id].slice(0, 3).map(({ result }) => result)

/** What each product adds for the same pump. */
const story: Record<ProductId, { does: string; gives: string; detail: string }> = {
  span: { does: 'Finds the risk', gives: finding.title, detail: `Evidence from ${finding.evidence.length} of the ${sources.length} systems it connects.` },
  bearing: { does: 'Sets out three responses', gives: `${plan.name}, ${plan.when.toLowerCase()}`, detail: `Recommended, at ${plan.cost}. The ${northstar.approver.toLowerCase()} decides.` },
  den: { does: 'Does the approved work', gives: order!, detail: `${others.join('. ')}.` },
}

const node = 'absolute -left-px size-3 -translate-x-1/2 bg-fox ring-4 ring-ground transition-shadow duration-300 group-hover:ring-paper'

export default function ProductsPage() {
  return (
    <NightPage>
      <section className="shell grid gap-x-8 lg:grid-cols-12">
        <div className="pb-14 pt-14 lg:col-span-8 lg:pb-24 lg:pt-[min(7rem,11vh)]">
          <h1 className="max-w-[13ch] text-display">From what you know to what gets done</h1>
          <p className="mt-8 max-w-[52ch] text-lead text-soft lg:mt-10">Span connects your systems. Bearing sets out the options. Den carries out the one you approve. Any of them can be your starting point, and together they follow one problem from the first warning to the finished work.</p>
          <Status id="direction" label="In development" className="mt-7" />
        </div>
        {/* The same pump runs down this column, through all three products. */}
        <div className="flex flex-col justify-end max-lg:pb-14 lg:col-span-4">
          <div className="relative border-l-2 border-fox pl-7 lg:pb-16">
            <span aria-hidden="true" className={clsx(node, 'top-0')} />
            <p className="-translate-y-1.5 text-soft">One problem at {northstar.name}</p>
            <p className="mt-1 max-w-[30ch] text-head font-medium">{northstar.situation}</p>
            <Sim className="mt-4">{northstar.note}</Sim>
          </div>
        </div>
      </section>

      <ol aria-label="Products">
        {products.map((product, i) => {
          return (
            <li key={product.id} className="group relative border-t border-line transition-colors duration-300 hover:bg-paper">
              <div className="shell grid gap-x-8 lg:grid-cols-12">
                <div className="flex items-start gap-5 pt-14 lg:col-span-4 lg:py-16">
                  <ProductMark id={product.id} className="mt-1 size-9 lg:mt-2 lg:size-12" />
                  <div>
                    <h2 className="text-plate"><Link href={`/products/${product.id}`} className="after:absolute after:inset-0">{product.name}</Link></h2>
                    <p className="mt-2 text-title text-soft">{stages.find(({ id }) => id === product.id)!.verb}</p>
                  </div>
                </div>
                <div className="pt-8 lg:col-span-4 lg:py-16">
                  <p className="text-balance text-head font-medium">{product.line}</p>
                  <p className="mt-4 max-w-[44ch] text-[1.0625rem] leading-relaxed text-soft">{product.summary}</p>
                  <p aria-hidden="true" className="mt-6 inline-flex items-center gap-2 font-medium">See {product.name} at work <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" /></p>
                </div>
                <div className="pb-14 pt-10 lg:col-span-4 lg:py-0">
                  <div className={clsx('relative h-full border-l-2 border-fox pl-7 lg:pt-[4.4rem]', i < products.length - 1 && 'lg:pb-16')}>
                    <span aria-hidden="true" className={clsx(node, 'top-0 lg:top-[4.75rem]')} />
                    <p className="text-soft max-lg:-translate-y-1.5">{story[product.id].does}</p>
                    <p className="mt-1 max-w-[26ch] text-balance text-sub font-medium">{story[product.id].gives}</p>
                    <p className="mt-2 max-w-[38ch] text-[0.9375rem] leading-relaxed text-soft">{story[product.id].detail}</p>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      {/* Where the line ends: the result, under the fox. */}
      <div className="border-t border-line">
        <div className="shell grid gap-x-8 lg:grid-cols-12">
          <p className="max-w-[34ch] self-center pt-12 text-lead text-soft lg:col-span-7 lg:py-12">We start from this end. The result is agreed with you before any work begins.</p>
          <div className="pb-14 pt-10 lg:col-span-4 lg:col-start-9 lg:py-0">
            <div className="relative pl-[1.875rem] lg:pb-12 lg:pt-12">
              <span aria-hidden="true" className="absolute left-0 top-0 h-12 w-0.5 bg-fox max-lg:hidden" />
              <FoxHead className="absolute left-px top-0 h-6 w-auto -translate-x-1/2 fill-fox lg:top-12" />
              <p className="text-soft">The result</p>
              <p className="mt-1 text-balance text-head font-medium">{plan.impact}</p>
            </div>
          </div>
        </div>
      </div>

      <Section id="layers" titled="layers-title">
        <SectionHead id="layers-title" title="Six layers underneath"><p>Each layer hands its work to the next, and what happens in your systems comes back to the top as new data. Governance holds all of it.</p></SectionHead>
        <PlatformExplorer className="mt-20 max-md:hidden" />
        <PlatformSteps className="mt-12 md:hidden" />
      </Section>

      <Section id="control" titled="control-title" deck>
        <SectionHead id="control-title" title="Plan where it runs"><p>Your rules, your data and your choice of models are designed to stay yours in every setup.</p></SectionHead>
        <ControlPlanner className="mt-12 lg:mt-20" />
      </Section>

      <Closing title="Help shape the first release." text="We’re looking to partner with a select group of organizations to build these around real operational problems." />
    </NightPage>
  )
}
