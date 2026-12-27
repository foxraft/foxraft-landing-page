import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { ProductMark } from '@/components/brand/product-mark'
import { Note } from '@/components/ui/note'
import { Section, SectionHead } from '@/components/ui/section'
import { industries } from '@/data/industries'
import { productById } from '@/data/products'

/** A way into the Industries page, which holds the detail. */
export function Industries() {
  return (
    <Section id="applications" titled="industries-title" deck>
      <SectionHead id="industries-title" title="Where it would go to work"><p>One decision from each industry, and the product we’d use for it. Select one to see how it unfolds.</p></SectionHead>
      <ul className="mt-12 grid gap-x-8 border-b border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {industries.map(({ id, name, example }) => (
          <li key={id} className="border-t border-line">
            <Link href={`/industries/?industry=${id}`} className="group flex h-full flex-col py-6 lg:min-h-48 lg:py-7">
              <span className="text-[0.9375rem] text-soft">{name}</span>
              <span className="mt-2 max-w-[26ch] text-head font-medium decoration-fox decoration-2 underline-offset-4 group-hover:underline">{example.name}</span>
              <span className="mt-auto flex items-center gap-2.5 pt-5 text-[0.9375rem]"><ProductMark id={example.product} className="size-4" />{productById(example.product).name}<ArrowRight size={17} aria-hidden="true" className="text-soft transition duration-200 group-hover:translate-x-1 group-hover:text-ink" /></span>
            </Link>
          </li>
        ))}
      </ul>
      <Note className="mt-6">Invented examples, not customers.</Note>
    </Section>
  )
}
