import clsx from 'clsx'
import { ArrowDown, ArrowRight, Plus } from 'lucide-react'
import Link from 'next/link'
import { GetStarted } from '@/components/kit/get-started'
import { catalog, type Dataset } from '@/components/sections/data/catalog'
import { CatalogTree } from '@/components/sections/data/catalog-tree'
import { Page } from '@/components/ui/section'
import { Sim } from '@/components/ui/sim'
import { Status } from '@/components/ui/status'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Off-the-shelf data',
  description: 'The catalog of training and test datasets Foxraft is planning, with a sample record from each. In development.',
  path: '/data/off-the-shelf',
})
const contact = '/contact/?about=/data/off-the-shelf'
const aims = [
  ['One weakness at a time', 'Each set will target something models still get wrong, and say what that is.'],
  ['Checks included', 'Every task will arrive with a way to tell a right result from a wrong one.'],
  ['Room to extend', 'A set can be the start. We’d add tasks from your own field where you need them.'],
] as const

/** A planned dataset. It opens to one made-up record. */
function Card({ set: { name, text, record }, wide }: { set: Dataset; wide: boolean }) {
  return (
    <li className={clsx('flex flex-col rounded-xl bg-paper p-6 lg:p-8', wide && 'sm:col-span-2')}>
      <h3 className="text-sub font-medium">{name}</h3>
      <p className={clsx('mb-8 mt-3 max-w-[48ch] text-[1.0625rem] leading-relaxed text-soft', !wide && 'sm:min-h-[4.875em]')}>{text}</p>
      <details className="group mt-auto border-t border-ink/20">
        <summary className="flex min-h-12 items-center justify-between pt-3 font-medium decoration-fox decoration-2 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
          <span>See a sample record<span className="sr-only"> of {name}</span></span>
          <Plus size={18} aria-hidden="true" className="transition-transform duration-200 group-open:rotate-45" />
        </summary>
        <dl className="mt-3 rounded-lg bg-white px-4 py-1">
          {record.map(([key, value]) => <div key={key} className="border-b border-line py-3 last:border-0"><dt className="text-sm text-soft">{key}</dt><dd className="mt-0.5">{value}</dd></div>)}
        </dl>
        <Sim className="mt-4">Sample data</Sim>
      </details>
    </li>
  )
}

export default function OffTheShelfPage() {
  return (
    <Page>
      <section className="px-2 lg:px-3">
        <div className="night overflow-hidden rounded-xl px-5 sm:px-8 lg:px-11">
          <div className="grid items-center gap-x-10 pt-14 lg:min-h-[36rem] lg:grid-cols-[1.1fr_1fr] lg:pt-6">
            <div>
              <h1 className="text-display font-normal">A shelf of training data, in the making</h1>
              <p className="mt-6 max-w-[44ch] text-lead text-soft">We’re building a catalog of datasets and tests you could use as they are. This is what we plan to put in it.</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><GetStarted light href={contact}>Ask about the catalog</GetStarted><Status id="direction" label="In development" className="min-h-11" /></div>
            </div>
            <CatalogTree className="mx-auto w-full max-w-[36rem] py-8 lg:py-4" />
          </div>
          <ul className="grid gap-x-10 border-t border-line md:grid-cols-3">
            {aims.map(([name, text]) => <li key={name} className="py-8 max-md:border-b max-md:border-line max-md:last:border-0 lg:pb-12"><span aria-hidden="true" className="block size-2 bg-fox" /><h2 className="mt-5 text-sub font-medium">{name}</h2><p className="mt-2.5 max-w-[38ch] text-soft">{text}</p></li>)}
          </ul>
        </div>
      </section>
      <nav aria-label="Dataset categories" className="border-b border-line">
        <ul className="shell flex flex-wrap gap-2 py-6">
          {catalog.map(({ id, name }) => <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center gap-2 rounded-md bg-paper px-4 font-medium transition-colors hover:bg-line">{name}<ArrowDown size={16} aria-hidden="true" /></a></li>)}
        </ul>
      </nav>
      <div className="shell space-y-20 py-16 lg:space-y-32 lg:py-28">
        {catalog.map(({ id, icon: Icon, title, text, sets }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className="grid gap-x-12 gap-y-10 lg:grid-cols-[1fr_1.85fr]">
            <div className="self-start lg:sticky lg:top-28">
              <span className="grid size-11 place-items-center rounded-md bg-fox"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
              <h2 id={`${id}-title`} className="mt-7 text-title font-normal">{title}</h2>
              <p className="mt-4 max-w-[40ch] text-lead text-soft">{text}</p>
              <Sim className="mt-6">Planned, not available yet</Sim>
            </div>
            <ul className="grid items-start gap-3 sm:grid-cols-2">{sets.map((set, i) => <Card key={set.name} set={set} wide={sets.length % 2 === 1 && i === 0} />)}</ul>
          </section>
        ))}
      </div>
      <section aria-labelledby="else" className="shell pb-16 lg:pb-28">
        <div className="night grid gap-x-16 gap-y-12 rounded-xl p-7 sm:p-10 lg:grid-cols-2 lg:p-14">
          <div>
            <h2 id="else" className="text-plate font-normal">Need something that isn’t here?</h2>
            <p className="mt-6 max-w-[42ch] text-lead text-soft">Tell us what your model gets wrong. It helps us decide what to build next, and we can talk about data made for you.</p>
            <GetStarted light href={contact} className="mt-9">Tell us what’s missing</GetStarted>
          </div>
          <ul className="self-end border-t border-line">
            {[['A task it fails', 'Our assistant approves invoices that don’t match the order.'], ['A field you work in', 'We need test questions about building permits.'], ['A kind of data', 'We need scanned forms in two languages.']].map(([name, problem]) => (
              <li key={name}><Link href={`/contact/?problem=${encodeURIComponent(problem!)}`} className="group flex items-center justify-between gap-6 border-b border-line py-5"><span><span className="block text-[0.9375rem] text-soft">{name}</span><span className="mt-1 block text-sub">“{problem}”</span></span><ArrowRight size={20} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" /></Link></li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  )
}
