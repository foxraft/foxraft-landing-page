import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { ProductMark } from '@/components/brand/product-mark'
import { Live } from '@/components/drawing/live'
import { ProductLine } from '@/components/navigation/product-line'
import { Section } from '@/components/ui/section'
import { Status } from '@/components/ui/status'
import type { ProductId } from '@/types'

const products: { id: ProductId; name: string; verb: string; text: string }[] = [
  { id: 'span', name: 'Span', verb: 'Connect', text: 'Joins your scattered systems into one picture.' },
  { id: 'bearing', name: 'Bearing', verb: 'Decide', text: 'Sets out the options, so a person can choose.' },
  { id: 'den', name: 'Den', verb: 'Execute', text: 'Carries out the choice, and records every step.' },
]

/** The three products as one line of work. No example here: the Platform page and each product page have one. */
export function Products() {
  return (
    <Section id="products" titled="products-title">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <h2 id="products-title" className="text-plate">Connect. Decide. Execute.</h2>
        <Status id="direction" label="In development" className="min-h-11" />
      </div>
      {/* The drawings have no gap between them, so on wide screens the line runs through all three. */}
      <Live className="mt-14 grid gap-y-16 lg:mt-24 lg:grid-cols-3 lg:gap-y-0">
        {products.map(({ id, name, verb, text }) => (
          <Link key={id} href={`/products/${id}`} className="group/entry block">
            <ProductLine id={id} lit className="w-full max-lg:max-w-md" />
            <span className="mt-8 flex items-center gap-3.5 text-title font-medium lg:mt-14"><ProductMark id={id} className="size-8" />{name}</span>
            <span className="mt-4 block text-head font-medium">{verb}</span>
            <span className="mt-2 block max-w-[26ch] text-lead text-soft">{text}</span>
            <span className="mt-6 inline-flex items-center gap-2.5 font-medium decoration-fox decoration-2 underline-offset-[6px] group-hover/entry:underline">Explore {name}<ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover/entry:translate-x-1" /></span>
          </Link>
        ))}
      </Live>
    </Section>
  )
}
