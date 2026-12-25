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
import { ButtonLink } from '@/components/ui/button'
import { Reveal } from '@/components/ui/reveal'
import { products } from '@/data/products'
import { uncap } from '@/lib/format'
import { pageMeta } from '@/lib/metadata'
import type { ProductId } from '@/types'

export const metadata = pageMeta({
  title: 'Products',
  description: 'Five Foxraft product concepts you can try in the page: Intelligence, Automate, Research, Insights and Connect.',
  path: '/products',
})

const demos: Record<ProductId, ComponentType> = { intelligence: IntelligenceDemo, automate: AutomateDemo, research: ResearchDemo, insights: InsightsDemo, connect: ConnectDemo }

export default function ProductsPage() {
  return (
    <>
      <PageHero title="Five products in the making. Try each one here.">
        <p>These are concepts, so you can’t buy them yet. Press the buttons, break things and tell us which one you’d use on Monday.</p>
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
                <p className="mt-3 font-display text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.035em] text-balance">{product.line}</p>
                <p className="mt-5 text-lead text-soft">{product.summary}</p>
                <dl className="mt-8 border-t border-ink/15">
                  {product.features.map((feature) => (
                    <div key={feature.title} className="border-b border-ink/15 py-3.5">
                      <dt className="font-medium">{feature.title}</dt>
                      <dd className="mt-0.5 text-soft">{feature.text}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-[1.0625rem]"><span className="text-soft">Good for: </span>{product.useCases.map((use, i) => (i ? uncap(use) : use)).join(', ')}.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <ButtonLink href={`/contact/?product=${product.id}`}>Ask for early access</ButtonLink>
                  <Link href="/solutions/?delivery=product" className="textlink">Solutions sold as products</Link>
                </div>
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
