import { ArrowDown } from 'lucide-react'
import { Mark } from '@/components/mark'
import { InvoiceDesk } from '@/components/products/invoice-desk'
import { LeadDesk } from '@/components/products/lead-desk'
import { ResultChecker } from '@/components/products/result-checker'
import { Demo, useVote } from '@/components/products/shell'
import { SayIt } from '@/components/say-it'
import { Section, Wrap } from '@/components/section'
import { products, type Product } from '@/content/products'
import { Link } from '@/lib/router'

function Tile({ product }: { product: Product }) {
  const { voted } = useVote(product)
  return (
    <li className="border-b border-line lg:border-r lg:border-b-0 lg:last:border-r-0">
      <Link href={`#${product.id}`} className="group flex h-full items-end justify-between gap-6 px-gutter py-7 -outline-offset-3 transition-colors duration-200 hover:bg-fox hover:text-black hover:[--head:#fff] hover:[--soft:#000] lg:min-h-64 lg:px-9 lg:py-9">
        <span className="flex h-full flex-col">
          <Mark done={voted} className="mb-5 w-10 lg:mb-auto" />
          <span className="text-big font-semibold">{product.name}</span>
          <span className="mt-2 max-w-[26em] text-soft transition-colors duration-200">{product.line}</span>
        </span>
        <ArrowDown className="size-7 shrink-0 transition-transform duration-300 ease-out group-hover:translate-y-1.5" aria-hidden="true" />
      </Link>
    </li>
  )
}

export default function Products() {
  const [desk, checker, leads] = products
  return (
    <>
      <Section tone="black">
        <Wrap className="grid gap-x-16 gap-y-6 pt-10 pb-10 lg:grid-cols-[1fr_minmax(20rem,30rem)] lg:items-end lg:pb-14">
          <h1 className="rise text-hero">Try them before we build them.</h1>
          <p className="text-lead text-soft">None of these three products exists yet. Each one works here as a small demo with made-up data. Use them, then tell us which is worth building.</p>
        </Wrap>
        <ul className="grid border-t border-line lg:grid-cols-3">{products.map((product) => <Tile key={product.id} product={product} />)}</ul>
      </Section>
      <Demo product={desk} tone="white"><InvoiceDesk /></Demo>
      <Demo product={checker} tone="black"><ResultChecker /></Demo>
      <Demo product={leads} tone="fox"><LeadDesk /></Demo>
      <SayIt tone="white" title="Need something else?" />
    </>
  )
}
