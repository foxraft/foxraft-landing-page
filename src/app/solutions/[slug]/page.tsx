import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FoxHead } from '@/components/brand/logo'
import { SolutionCard } from '@/components/cards/solution-card'
import { FinalCta } from '@/components/sections/final-cta'
import { Estimator } from '@/components/sections/solutions/estimator'
import { FlowPlayer } from '@/components/sections/solutions/flow-player'
import { ButtonLink } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { deliveryById } from '@/data/delivery'
import { industryById } from '@/data/industries'
import { solutionBySlug, solutions } from '@/data/solutions'
import { toolById } from '@/data/tools'
import { pageMeta } from '@/lib/metadata'
import { slugify } from '@/lib/solution-filter'
import type { Solution } from '@/types'

export const dynamicParams = false
export const generateStaticParams = () => solutions.map(({ slug }) => ({ slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const solution = solutionBySlug(slug)
  if (!solution) return {}
  return pageMeta({ title: solution.name, description: `${solution.summary} ${solution.approach.split('. ')[0]}.`, path: `/solutions/${slug}` })
}

function related(solution: Solution) {
  const score = (other: Solution) =>
    (other.category === solution.category ? 3 : 0) + other.tools.filter((id) => solution.tools.includes(id)).length + other.industries.filter((id) => solution.industries.includes(id)).length
  return solutions.filter((other) => other.slug !== solution.slug).sort((a, b) => score(b) - score(a)).slice(0, 3)
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params
  const solution = solutionBySlug(slug)
  if (!solution) notFound()

  return (
    <>
      <section className="shell pb-14 pt-8 lg:pb-20 lg:pt-12">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 text-[0.9375rem] text-soft">
            <li><Link href="/solutions" className="hover:text-ink hover:underline">Solutions</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href={`/solutions/?category=${slugify(solution.category)}`} className="hover:text-ink hover:underline">{solution.category}</Link></li>
          </ol>
        </nav>
        <h1 className="mt-8 max-w-[16ch] text-title lg:mt-12 lg:text-hero">{solution.name}</h1>
        <div className="mt-7 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[40ch] text-lead text-soft">{solution.summary}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/contact/?solution=${solution.slug}`}>Discuss this solution</ButtonLink>
            <ButtonLink href="#price" look="secondary">See example pricing</ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell grid lg:grid-cols-2">
          <div className="border-line py-12 max-lg:border-b lg:border-r lg:py-20 lg:pr-16">
            <h2 className="text-sub text-soft">The problem</h2>
            <p className="mt-4 font-display text-head font-medium">{solution.problem}</p>
          </div>
          <div className="py-12 lg:py-20 lg:pl-16">
            <h2 className="flex items-center gap-2.5 text-sub text-soft"><FoxHead className="h-4 w-auto fill-fox" /> What we’d do</h2>
            <p className="mt-4 font-display text-head font-medium">{solution.approach}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell band">
          <h2 className="max-w-[18ch] text-title">Follow one piece of work through</h2>
          <div className="mt-10 lg:mt-12"><FlowPlayer flow={solution.flow} doneWhen={solution.doneWhen} /></div>
        </div>
      </section>

      <section id="price" className="border-t border-line bg-paper">
        <div className="shell band grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-title">What you’d get</h2>
            <ul className="mt-8 border-t border-ink/15">
              {solution.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-center gap-4 border-b border-ink/15 py-4 text-lead"><FoxHead className="h-4 w-auto fill-fox" />{outcome}</li>
              ))}
            </ul>
            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              <div>
                <dt className="font-display text-sub font-medium">How you can buy it</dt>
                <dd className="mt-3">
                  <ul className="space-y-3">
                    {solution.delivery.map((id) => (
                      <li key={id}><span className="font-medium">{deliveryById(id).name}</span><span className="block text-[0.9375rem] text-soft">{deliveryById(id).youPayFor}</span></li>
                    ))}
                  </ul>
                  <Link href="/#raas" className="textlink mt-4 inline-block text-[0.9375rem]">Compare the three ways</Link>
                </dd>
              </div>
              <div>
                <dt className="font-display text-sub font-medium">Where it fits</dt>
                <dd className="mt-3">
                  <ul className="space-y-1">
                    {solution.industries.map((id) => (
                      <li key={id}><Link href={`/industries/?industry=${id}`} className="inline-block py-1 underline decoration-ink/25 underline-offset-4 hover:decoration-fox">{industryById(id).name}</Link></li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-5 lg:col-start-8"><Estimator pricing={solution.pricing} slug={solution.slug} /></div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell band">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-[16ch] text-title">The tools behind it</h2>
            <Link href={`/tools/?use=${solution.tools.join(',')}`} className="textlink self-start lg:self-auto">Open this set in the tool builder</Link>
          </div>
          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {solution.tools.map((id) => {
              const tool = toolById(id)
              return (
                <li key={id} className="flex gap-4 border-t border-ink/15 py-6">
                  <Icon name={tool.icon} className="mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-display text-sub font-medium">{tool.name}</h3>
                    <p className="mt-1 text-soft">{tool.does}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="shell band">
          <h2 className="text-title">Related solutions</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {related(solution).map((other, index) => <li key={other.slug} className={index === 2 ? 'md:max-lg:hidden' : undefined}><SolutionCard solution={other} /></li>)}
          </ul>
        </div>
      </section>
      <FinalCta title="Does this sound like your week?" />
    </>
  )
}
