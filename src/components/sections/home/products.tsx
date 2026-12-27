import clsx from 'clsx'
import { ProductMark } from '@/components/brand/product-mark'
import { Live } from '@/components/drawing/live'
import { BearingScreen } from '@/components/sections/products/bearing-screen'
import { DenScreen } from '@/components/sections/products/den-screen'
import { SpanScreen } from '@/components/sections/products/span-screen'
import { ButtonLink } from '@/components/ui/button'
import { Hint } from '@/components/ui/hint'
import { SectionHead } from '@/components/ui/section'
import { Status } from '@/components/ui/status'
import { products } from '@/data/products'
import type { ProductId } from '@/types'

const screens: Record<ProductId, () => React.ReactNode> = { span: SpanScreen, bearing: BearingScreen, den: DenScreen }

/** Three separate products, each in its own band with its own screen. The screens need room, so small screens link to each product's page instead. */
export function Products() {
  return (
    <section id="products" aria-labelledby="products-title">
      <div className="border-t border-line bg-paper">
        <div className="shell pb-14 pt-20 lg:pb-20 lg:pt-28">
          <SectionHead id="products-title" title={<><span className="block">Three products.</span> <span className="block text-soft">Each stands on its own.</span></>}>
            <p>Start with the one you need. Each is designed to run without the other two.</p>
            <Status id="direction" label="In development" className="mt-5" />
          </SectionHead>
        </div>
      </div>
      {products.map((product, i) => {
        const Demo = screens[product.id]
        const deck = i % 2 === 0
        return (
          <article key={product.id} id={`product-${product.id}`} aria-labelledby={`product-${product.id}-name`} className={clsx('border-t border-line', deck && 'bg-paper')}>
            <div className="shell py-14 lg:py-24">
              <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12 lg:items-end">
                <h3 id={`product-${product.id}-name`} className="flex items-center gap-[0.24em] text-display lg:col-span-5"><ProductMark id={product.id} className="size-[0.72em]" />{product.name}</h3>
                <div className="lg:col-span-5">
                  <p className="text-head font-medium">{product.line}</p>
                  <p className="mt-2 text-soft">For {product.users}</p>
                </div>
                <div className="lg:col-span-2 lg:justify-self-end"><ButtonLink href={`/products/${product.id}`} look="line">Explore {product.name}</ButtonLink></div>
              </div>
              <div className="max-lg:hidden">
                <Hint className="mb-5 mt-12">{product.screen.hint}</Hint>
                <Live className={deck ? '[&>div]:bg-night' : undefined}><Demo /></Live>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
