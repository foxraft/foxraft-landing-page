import clsx from 'clsx'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ComponentType } from 'react'
import { ArrowRight } from 'lucide-react'
import { ProductMark } from '@/components/brand/product-mark'
import { Live } from '@/components/drawing/live'
import { Stack } from '@/components/drawing/stack'
import { Closing } from '@/components/sections/closing'
import { BearingStage } from '@/components/sections/northstar/bearing-stage'
import { DenStage } from '@/components/sections/northstar/den-stage'
import { Feed } from '@/components/sections/northstar/feed'
import { SpanStage } from '@/components/sections/northstar/span-stage'
import { NorthstarProvider } from '@/components/sections/northstar/state'
import { ButtonLink } from '@/components/ui/button'
import { Note } from '@/components/ui/note'
import { NightPage, Section, SectionHead } from '@/components/ui/section'
import { Sim } from '@/components/ui/sim'
import { Status } from '@/components/ui/status'
import { industryById } from '@/data/industries'
import { northstar, stages } from '@/data/northstar'
import { capabilities } from '@/data/platform'
import { productById, products } from '@/data/products'
import { nightViewport, pageMeta } from '@/lib/metadata'
import type { IndustryId, ProductId } from '@/types'

export const viewport = nightViewport
export const dynamicParams = false
export const generateStaticParams = () => products.map(({ id }) => ({ id }))

const demos: Record<ProductId, ComponentType> = { span: SpanStage, bearing: BearingStage, den: DenStage }
const counts = ['none', 'one', 'two', 'three', 'four', 'five', 'six']

type Props = { params: Promise<{ id: ProductId }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = productById((await params).id)
  return pageMeta({ title: `${product.name}: ${product.short}`, description: `${product.summary} In development.`, path: `/products/${product.id}` })
}

export default async function ProductPage({ params }: Props) {
  const product = productById((await params).id)
  const Demo = demos[product.id]
  const layers = capabilities.filter(({ id }) => product.parts.includes(id))
  const contact = `/contact/?product=${product.id}`

  return (
    <NightPage>
      <section className="shell pb-16 pt-8 lg:pb-24 lg:pt-12">
        <Link href="/products" className="-my-2.5 inline-flex min-h-11 items-center text-[0.9375rem] text-soft hover:text-ink hover:underline">All products</Link>
        <div className="mt-8 grid gap-x-8 gap-y-8 lg:mt-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="flex items-center gap-[0.22em] text-[clamp(4rem,2.4rem+7vw,9rem)] font-medium leading-[0.95] tracking-[-0.055em]"><ProductMark id={product.id} className="size-[0.7em]" />{product.name}</h1>
            <p className="mt-8 max-w-[22ch] text-balance text-title font-medium">{product.line}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[46ch] text-lead text-soft">{product.summary}</p>
            <Status id="direction" label="In development" className="mt-6" />
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <ButtonLink href={contact}>Start a conversation</ButtonLink>
              <a href="#screen" className="inline-flex min-h-12 items-center font-medium decoration-fox decoration-2 underline-offset-[6px] hover:underline">See it work</a>
            </div>
          </div>
        </div>
      </section>

      <section id="screen" aria-labelledby="screen-title" className="border-t border-line">
        <div className="shell pb-24 pt-14 lg:pb-32 lg:pt-20">
          <div className="grid gap-x-8 gap-y-4 lg:grid-cols-12 lg:items-end">
            <h2 id="screen-title" className="max-w-[22ch] text-title lg:col-span-7">{product.screen.title}</h2>
            <p className="max-w-[44ch] text-lead text-soft lg:col-span-5">{northstar.situation}</p>
          </div>
          <NorthstarProvider stage={product.id}>
            <div className="mt-8 grid gap-x-8 gap-y-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_17rem]">
              <Live className="min-w-0"><Demo /></Live>
              <aside aria-label="The company and its events" className="space-y-8 [&_li]:text-balance">
                <div>
                  <p className="text-sub font-medium">{northstar.name}</p>
                  <Sim className="mt-2">{northstar.note}</Sim>
                </div>
                <Feed />
              </aside>
            </div>
          </NorthstarProvider>
        </div>
      </section>

      <Section titled="does-title" deck>
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="does-title" className="text-plate">What {product.name} does</h2>
            <dl className="mt-10 border-t border-line lg:mt-14">
              {product.does.map((entry) => (
                <div key={entry.title} className="grid gap-x-8 gap-y-2 border-b border-line py-6 sm:grid-cols-[11.5rem_1fr]">
                  <dt className="text-head font-medium">{entry.title}</dt>
                  <dd className="max-w-[46ch] text-balance text-lead text-soft">{entry.text}</dd>
                </div>
              ))}
            </dl>
            <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {[['Made for', product.users], ['Connects to', product.connects]].map(([label, text]) => (
                <div key={label}><dt className="text-[0.9375rem] text-soft">{label}</dt><dd className="mt-1 max-w-[34ch] text-balance first-letter:uppercase">{text}</dd></div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5">
            <Stack parts={product.parts} className="mx-auto w-full max-w-sm lg:max-w-md" />
            <p className="mx-auto mt-6 max-w-sm text-soft lg:max-w-md">{product.name} is built on {counts[layers.length]} of the platform’s six layers: {layers.map(({ id, short }, i) => <span key={id}>{i > 0 && (i === layers.length - 1 ? ' and ' : ', ')}<span className="text-ink">{short}</span></span>)}. Where the platform runs is your choice, whichever product you start with. <Link href="/#platform" className="textlink text-ink">See all six layers</Link></p>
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
                    <dd className="max-w-[46ch] text-balance text-soft">{text}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <Note status="engagement" className="mt-8">Invented situations, not customers.</Note>
      </Section>

      <Section titled="together-title" deck>
        <SectionHead id="together-title" title="Start with any of the three"><p>Each can be your first. Together they carry one problem from the first warning to the finished work.</p></SectionHead>
        <ol className="mt-12 grid lg:mt-16 lg:grid-cols-3">
          {products.map((entry, i) => {
            const here = entry.id === product.id
            const inside = (
              <>
                <span className="flex items-baseline gap-3"><ProductMark id={entry.id} className="mr-1 size-7 self-center" /><span className="text-title font-medium">{entry.name}</span><span className="text-head text-soft">{stages.find(({ id }) => id === entry.id)!.verb}</span></span>
                <span className="mt-4 max-w-[26ch] text-balance text-lead text-soft">{entry.short}</span>
                {here ? <span className="mt-6 font-medium">You’re here</span> : <ArrowRight size={22} aria-hidden="true" className="mt-6 text-soft transition duration-200 group-hover:translate-x-1 group-hover:text-ink" />}
              </>
            )
            const cell = clsx('flex h-full flex-col border-t-2 py-8 lg:py-10', i > 0 && 'lg:pl-8', here ? 'border-fox' : 'border-line')
            return (
              <li key={entry.id}>
                {here ? <div aria-current="page" className={cell}>{inside}</div> : <Link href={`/products/${entry.id}`} className={clsx('group transition-colors hover:border-ink', cell)}>{inside}</Link>}
              </li>
            )
          })}
        </ol>
      </Section>
      <Closing title={`Help shape ${product.name}.`} text="We’re looking to partner with a select group of organizations to build it around real operational problems." href={contact} />
    </NightPage>
  )
}
