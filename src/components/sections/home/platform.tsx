'use client'

import clsx from 'clsx'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Stack } from '@/components/drawing/stack'
import { Note } from '@/components/ui/note'
import { Section, SectionHead } from '@/components/ui/section'
import { ProductMark } from '@/components/brand/product-mark'
import { StatusMark } from '@/components/ui/status'
import { capabilities, type CapabilityId } from '@/data/platform'
import { products } from '@/data/products'
import { statusById } from '@/data/status'

/** The platform at a glance: one drawing, six numbered layers. Each row lights its layer and leads to the product it becomes part of. */
export function Platform() {
  const [lit, setLit] = useState<CapabilityId | null>(null)
  return (
    <Section id="platform" titled="platform-title">
      <SectionHead id="platform-title" title={<><span className="block">One intelligence layer.</span> <span className="block text-soft">Your entire operation.</span></>}>
        <p>Bring organizational systems, data and intelligence together in an independently engineered environment.</p>
      </SectionHead>

      <div className="mt-14 lg:mt-24 lg:grid lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <Stack parts={lit ? [lit] : []} className="mx-auto w-full max-w-[26rem] lg:sticky lg:top-28 lg:max-w-none" />
        </div>
        <div className="mt-12 lg:col-span-7 lg:mt-0">
        <ol className="border-b border-line" onPointerLeave={() => setLit(null)}>
          {capabilities.map(({ id, short, summary, status }, index) => {
            const product = products.find(({ parts }) => parts.includes(id))!
            return (
            <li key={id}>
              <Link
                href={`/products/${product.id}`}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setLit(id)}
                onFocus={() => setLit(id)}
                onBlur={() => setLit(null)}
                className="group relative grid grid-cols-[2.75rem_1fr_auto] gap-x-2 border-t border-line py-6 sm:grid-cols-[4rem_1fr_11.5rem_6.5rem] lg:py-7"
              >
                <span aria-hidden="true" className={clsx('absolute -top-px left-0 h-px bg-fox transition-[width] duration-500 ease-out', lit === id ? 'w-full' : 'w-0')} />
                <span aria-hidden="true" className={clsx('pt-1 text-[0.9375rem] tabular-nums transition-colors duration-200', lit === id ? 'text-fox' : 'text-soft')}>0{index + 1}</span>
                <div>
                  <h3 className="text-head">{short}</h3>
                  <span className="mt-2 block max-w-[40ch] text-soft">{summary}</span>
                </div>
                <span className="flex items-center gap-2 self-start text-sm text-soft max-sm:order-1 max-sm:col-start-2 max-sm:mt-4 sm:mt-1.5"><StatusMark id={status} className="size-2.5" /> {statusById(status).name}</span>
                <span className="flex items-center gap-2 self-start font-medium sm:mt-1 sm:justify-self-end"><ProductMark id={product.id} className="size-4 max-sm:hidden" /><span className="max-sm:sr-only">{product.name}</span><ArrowRight size={17} aria-hidden="true" className="text-soft transition duration-200 group-hover:translate-x-1 group-hover:text-ink max-sm:mt-1.5" /></span>
              </Link>
            </li>
            )
          })}
        </ol>
        <Note className="mt-6 max-w-[64ch] sm:pl-[4.5rem]">“Built per engagement” is engineered for one organization, with scope agreed first. “Platform direction” is what we’re developing towards.</Note>
        </div>
      </div>
    </Section>
  )
}
