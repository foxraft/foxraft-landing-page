import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { ProductMark } from '@/components/brand/product-mark'
import { Closing } from '@/components/sections/closing'
import { Problems } from '@/components/sections/products/problems'
import { Intro } from '@/components/ui/intro'
import { NightPage } from '@/components/ui/section'
import { Status } from '@/components/ui/status'
import { products } from '@/data/products'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Products',
  description: 'Span, Bearing and Den: three separate products in development, each designed to run on its own. One to see the organization, one to decide and act, one to run models under your rules.',
  path: '/products',
})
export const viewport = nightViewport

export default function ProductsPage() {
  return (
    <NightPage>
      <Intro title={<><span className="block">Three products.</span> <span className="block">Each stands on its own.</span></>}>
        <p>One to see your organization, one to decide and act, and one to run models under your rules. Start with any of them. None needs the other two.</p>
        <Status id="direction" label="In development" />
      </Intro>

      <ul aria-label="Products">
        {products.map((product) => (
          <li key={product.id} className="group relative border-t border-line transition-colors duration-300 hover:bg-paper">
            <div className="shell grid items-center gap-x-8 gap-y-8 py-14 lg:grid-cols-12 lg:py-16">
              <h2 className="flex items-center gap-5 text-display lg:col-span-5 lg:gap-7">
                <ProductMark id={product.id} className="size-[0.72em]" />
                <Link href={`/products/${product.id}`} className="after:absolute after:inset-0">{product.name}</Link>
              </h2>
              <div className="lg:col-span-4">
                <p className="text-head font-medium">{product.line}</p>
                <p className="mt-4 max-w-[44ch] text-[1.0625rem] leading-relaxed text-soft">{product.summary}</p>
                <p aria-hidden="true" className="mt-6 inline-flex items-center gap-2 font-medium">Open the screen <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" /></p>
              </div>
              <dl className="space-y-4 lg:col-span-3">
                {[['Made for', product.users], ['Connects to', product.connects]].map(([label, text]) => (
                  <div key={label} className="border-t border-line pt-3"><dt className="text-[0.9375rem] text-soft">{label}</dt><dd className="mt-1 first-letter:uppercase">{text}</dd></div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ul>

      <Problems />
      <Closing title="Help shape the first release." text="We’re looking to partner with a select group of organizations to build these around real operational needs." action="Discuss early access" />
    </NightPage>
  )
}
