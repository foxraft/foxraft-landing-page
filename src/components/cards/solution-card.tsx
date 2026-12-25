import Link from 'next/link'
import { deliveryById } from '@/data/delivery'
import { industryById } from '@/data/industries'
import { priceLine } from '@/lib/pricing'
import type { Solution } from '@/types'
import { FlowLine } from './flow-line'

export function SolutionCard({ solution, layout = 'grid', headingLevel: Heading = 'h3' }: { solution: Solution; layout?: 'grid' | 'list'; headingLevel?: 'h2' | 'h3' }) {
  const industries = solution.industries.map((id) => industryById(id).name)
  const where = `${industries[0]}${industries.length > 1 ? ` and ${industries.length - 1} more` : ''}`
  const models = solution.delivery.map((id) => deliveryById(id).short).join(', ')

  if (layout === 'list')
    return (
      <article className="group relative grid gap-x-10 gap-y-3 border-t border-ink/15 py-6 transition-colors hover:border-ink md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,2fr)] md:items-center">
        <div>
          <Heading className="font-display text-sub font-medium">
            <Link href={`/solutions/${solution.slug}`} className="decoration-fox decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{solution.name}</Link>
          </Heading>
          <p className="mt-1.5 text-soft">{solution.summary}</p>
        </div>
        <p className="text-[0.9375rem] text-soft">{solution.category}<br className="max-md:hidden" /><span className="md:hidden">. </span>{where}</p>
        <p className="text-[0.9375rem] font-medium md:text-right">{priceLine(solution.pricing)}</p>
      </article>
    )

  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-line bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-lift lg:p-7">
      <p className="text-[0.9375rem] text-soft">{solution.category}</p>
      <Heading className="mt-2 font-display text-head font-medium">
        <Link href={`/solutions/${solution.slug}`} className="after:absolute after:inset-0">{solution.name}</Link>
      </Heading>
      <p className="mb-8 mt-3 text-[1.0625rem] leading-normal text-soft">{solution.summary}</p>
      <FlowLine flow={solution.flow} className="mt-auto" />
      <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-5 text-[0.9375rem]">
        <div>
          <dt className="text-soft">Sold as</dt>
          <dd className="mt-0.5 font-medium">{models}</dd>
        </div>
        <div>
          <dt className="text-soft">Example price</dt>
          <dd className="mt-0.5 font-medium">{priceLine(solution.pricing)}</dd>
        </div>
      </dl>
    </article>
  )
}
