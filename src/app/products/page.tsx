import type { ComponentType } from 'react'
import clsx from 'clsx'
import Link from 'next/link'
import { PageHero } from '@/components/layout/page-hero'
import { FinalCta } from '@/components/sections/final-cta'
import { AutomateDemo } from '@/components/sections/products/automate-demo'
import { ConnectDemo } from '@/components/sections/products/connect-demo'
import { InsightsDemo } from '@/components/sections/products/insights-demo'
import { IntelligenceDemo } from '@/components/sections/products/intelligence-demo'
import { ProductNav } from '@/components/sections/products/product-nav'
import { ResearchDemo } from '@/components/sections/products/research-demo'
import { Icon } from '@/components/ui/icon'
import { Status } from '@/components/ui/status'
import { Reveal } from '@/components/ui/reveal'
import { products } from '@/data/products'
import { toolById } from '@/data/tools'
import { uncap } from '@/lib/format'
import { pageMeta } from '@/lib/metadata'
import type { ProductId } from '@/types'

export const metadata = pageMeta({
  title: 'Products',
  description: 'Sets of tools packaged into software your team can run: Foxraft Intelligence, Automate, Research, Insights and Connect. Try each one in the page.',
  path: '/products',
})

const demos: Record<ProductId, ComponentType> = { intelligence: IntelligenceDemo, automate: AutomateDemo, research: ResearchDemo, insights: InsightsDemo, connect: ConnectDemo }

export default function ProductsPage() {
  return (
    <>
      <PageHero title="Tools that already work as a team">
        <p>A tool does one job. A product joins several, so they work together from day one. Your team runs it and stays in control.</p>
        <p className="mt-4">These five are still in development. Try each one here with sample data.</p>
        <Status id="direction" className="mt-6" />
      </PageHero>
      <ProductNav />
      {products.map((product, index) => {
        const Demo = demos[product.id]
        const flip = index % 2 === 1
        return (
          <section key={product.id} id={product.id} className={clsx('scroll-mt-32 border-b border-line', flip && 'bg-paper')}>
            <div className="shell band grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
              <div className={clsx('lg:col-span-5', flip && 'lg:order-2')}>
                <h2 className="text-lead font-medium">{product.name}</h2>
                <p className="mt-3 font-display text-[clamp(1.7rem,1.3rem+1.4vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.035em] text-balance">{product.line}</p>
                <p className="mt-5 text-lead text-soft">{product.summary}</p>
                <h3 className="mt-7 text-[0.9375rem] font-medium">Tools inside</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.tools.map((id) => (
                    <li key={id} className="flex min-h-9 items-center gap-2 rounded-sm border border-ink/15 bg-white px-3 text-[0.9375rem]"><Icon name={toolById(id).icon} className="shrink-0" />{toolById(id).name}</li>
                  ))}
                </ul>
                <dl className="mt-8 border-t border-ink/15">
                  {product.features.map((feature) => (
                    <div key={feature.title} className="border-b border-ink/15 py-3.5">
                      <dt className="font-medium">{feature.title}</dt>
                      <dd className="mt-0.5 text-soft">{feature.text}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-[1.0625rem]"><span className="text-soft">Good for: </span>{product.useCases.map((use, i) => (i ? uncap(use) : use)).join(', ')}.</p>
                <Link href={`/tools/?use=${product.tools.join(',')}`} className="textlink mt-8 inline-block">See these tools</Link>
              </div>
              <Reveal className="min-w-0 lg:col-span-7"><Demo /></Reveal>
            </div>
          </section>
        )
      })}
      <FinalCta title="Would you rather have the result than the software?" text="Tell us what the product should achieve. We can run it for you." />
    </>
  )
}
