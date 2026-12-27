import type { Metadata } from 'next'
import Link from 'next/link'
import type { ComponentType } from 'react'
import { ArrowRight } from 'lucide-react'
import { ProductMark } from '@/components/brand/product-mark'
import { Stack } from '@/components/drawing/stack'
import { Closing } from '@/components/sections/closing'
import { BearingScreen } from '@/components/sections/products/bearing-screen'
import { DenScreen } from '@/components/sections/products/den-screen'
import { SpanScreen } from '@/components/sections/products/span-screen'
import { ButtonLink } from '@/components/ui/button'
import { Hint } from '@/components/ui/hint'
import { Note } from '@/components/ui/note'
import { NightPage, Section, SectionHead } from '@/components/ui/section'
import { Status } from '@/components/ui/status'
import { Live } from '@/components/drawing/live'
import { industryById } from '@/data/industries'
import { capabilities } from '@/data/platform'
import { productById, products } from '@/data/products'
import { nightViewport, pageMeta } from '@/lib/metadata'
import type { IndustryId, ProductId } from '@/types'

export const viewport = nightViewport
export const dynamicParams = false
export const generateStaticParams = () => products.map(({ id }) => ({ id }))

const screens: Record<ProductId, ComponentType> = { span: SpanScreen, bearing: BearingScreen, den: DenScreen }

type Props = { params: Promise<{ id: ProductId }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = productById((await params).id)
  return pageMeta({ title: `${product.name}: ${product.short}`, description: `${product.summary} In development.`, path: `/products/${product.id}` })
}

export default async function ProductPage({ params }: Props) {
  const product = productById((await params).id)
  const Demo = screens[product.id]
  const contact = `/contact/?product=${product.id}`

  return (
    <NightPage>
      <section className="shell pb-16 pt-8 lg:pb-24 lg:pt-12">
        <Link href="/products" className="text-[0.9375rem] text-soft hover:text-ink hover:underline">All products</Link>
        <div className="mt-8 grid gap-x-8 gap-y-8 lg:mt-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="flex items-center gap-[0.22em] text-[clamp(4rem,2.4rem+7vw,9rem)] font-medium leading-[0.95] tracking-[-0.055em]"><ProductMark id={product.id} className="size-[0.7em]" />{product.name}</h1>
            <p className="mt-8 max-w-[22ch] text-title font-medium">{product.line}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[46ch] text-lead text-soft">{product.summary}</p>
            <Status id="direction" label="In development" className="mt-6" />
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <ButtonLink href={contact}>Discuss early access</ButtonLink>
              <a href="#screen" className="inline-flex min-h-12 items-center font-medium decoration-fox decoration-2 underline-offset-[6px] hover:underline">Try the screen</a>
            </div>
          </div>
        </div>
      </section>

      <section id="screen" aria-labelledby="screen-title" className="border-t border-line">
        <div className="shell pb-24 pt-14 lg:pb-32 lg:pt-20">
          <h2 id="screen-title" className="max-w-[24ch] text-title">{product.screen.title}</h2>
          <Hint className="mb-6 mt-5">{product.screen.hint}</Hint>
          <Live><Demo /></Live>
        </div>
      </section>

      <Section titled="does-title" deck>
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="does-title" className="text-plate">What {product.name} does</h2>
            <dl className="mt-10 border-t border-line lg:mt-14">
              {product.does.map((entry) => (
                <div key={entry.title} className="grid gap-x-8 gap-y-2 border-b border-line py-6 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-head font-medium">{entry.title}</dt>
                  <dd className="max-w-[46ch] text-lead text-soft">{entry.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5">
            <Stack parts={product.parts} className="mx-auto w-full max-w-sm lg:max-w-md" />
            <p className="mx-auto mt-6 max-w-sm text-soft lg:max-w-md">{product.name} is designed to run on its own, with its own {capabilities.filter(({ id }) => product.parts.includes(id)).map(({ id, short }, i) => <span key={id} className="text-ink">{i > 0 && <span className="text-soft"> and </span>}{short}</span>)}. It doesn’t need {products.filter(({ id }) => id !== product.id).map(({ name }) => name).join(' or ')}. <Link href="/#platform" className="textlink text-ink">See the whole platform</Link></p>
          </div>
        </div>
      </Section>

      <Section id="cases" titled="cases-title">
        <SectionHead id="cases-title" title="Where it could go to work"><p>Each of these would make a contained first deployment, with the scope and terms agreed before anything is connected.</p></SectionHead>
        <ul className="mt-12 border-t border-line lg:mt-16">
          {product.cases.map((entry) => (
            <li key={entry.name} className="grid gap-x-8 gap-y-6 border-b border-line py-8 lg:grid-cols-12 lg:py-10">
              <div className="lg:col-span-5">
                <h3 className="text-head">{entry.name}</h3>
                <p className="mt-3 max-w-[40ch] text-[1.0625rem] leading-relaxed text-soft">{entry.text}</p>
              </div>
              <dl className="space-y-4 lg:col-span-7">
                {(Object.entries(entry.examples) as [IndustryId, string][]).map(([industry, text]) => (
                  <div key={industry} className="grid gap-x-6 gap-y-0.5 sm:grid-cols-[13rem_1fr]">
                    <dt><Link href={`/industries/?industry=${industry}`} className="font-medium decoration-fox decoration-2 underline-offset-4 hover:underline">{industryById(industry).name}</Link></dt>
                    <dd className="max-w-[46ch] text-soft">{text}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <Note status="engagement" className="mt-8">Invented situations, not customers.</Note>
      </Section>

      <section aria-label="Our other products" className="border-t border-line">
        <ul className="shell grid sm:grid-cols-2">
          {products.filter(({ id }) => id !== product.id).map((other, i) => (
            <li key={other.id} className={i ? 'border-line max-sm:border-t sm:border-l sm:pl-8 lg:pl-12' : 'sm:pr-8'}>
              <Link href={`/products/${other.id}`} className="group flex h-full flex-col py-12 lg:py-16">
                <span className="flex items-center gap-4 text-title font-medium"><ProductMark id={other.id} className="size-8" />{other.name}</span>
                <span className="mt-3 text-lead text-soft">{other.short}</span>
                <ArrowRight size={22} aria-hidden="true" className="mt-6 text-soft transition duration-200 group-hover:translate-x-1 group-hover:text-ink" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Closing title={`Help shape ${product.name}.`} text="We’re looking to partner with a select group of organizations to build it around real operational needs." action="Discuss early access" href={contact} />
    </NightPage>
  )
}
