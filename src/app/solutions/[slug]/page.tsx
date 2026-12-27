import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FoxHead } from '@/components/brand/logo'
import { SolutionCard } from '@/components/cards/solution-card'
import { Stack } from '@/components/drawing/stack'
import { Closing } from '@/components/sections/closing'
import { FlowPlayer } from '@/components/sections/solutions/flow-player'
import { ButtonLink } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { Note } from '@/components/ui/note'
import { NightPage, Section, SectionHead } from '@/components/ui/section'
import { Status } from '@/components/ui/status'
import { industryById } from '@/data/industries'
import { solutionBySlug, solutions } from '@/data/solutions'
import { toolById } from '@/data/tools'
import { nightViewport, pageMeta } from '@/lib/metadata'
import { slugify } from '@/lib/solution-filter'
import type { Solution } from '@/types'

export const viewport = nightViewport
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
    <NightPage>
      <section className="shell pb-14 pt-8 lg:pb-20 lg:pt-12">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 text-[0.9375rem] text-soft">
            <li><Link href="/solutions" className="hover:text-ink hover:underline">Solutions</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href={`/solutions/?category=${slugify(solution.category)}#start`} className="hover:text-ink hover:underline">{solution.category}</Link></li>
          </ol>
        </nav>
        <h1 className="mt-8 max-w-[18ch] text-plate lg:mt-12">{solution.name}</h1>
        <Status id="engagement" className="mt-6" />
        <div className="mt-5 flex flex-col items-start gap-8">
          <p className="max-w-[40ch] text-lead text-soft">{solution.summary}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/contact/?solution=${solution.slug}`}>Discuss this solution</ButtonLink>
            <ButtonLink href="#deployment" look="secondary">See how it would go live</ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell grid lg:grid-cols-2">
          <div className="border-line py-12 max-lg:border-b lg:border-r lg:py-20 lg:pr-16">
            <h2 className="text-head">The problem</h2>
            <p className="mt-4 max-w-[46ch] text-lead text-soft">{solution.problem}</p>
          </div>
          <div className="py-12 lg:py-20 lg:pl-16">
            <h2 className="flex items-center gap-3 text-head"><FoxHead className="h-5 w-auto fill-fox" /> What we’d do</h2>
            <p className="mt-4 max-w-[46ch] text-lead text-soft">{solution.approach}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell band">
          <h2 className="max-w-[18ch] text-title">Follow one piece of work through</h2>
          <div className="mt-10 lg:mt-12"><FlowPlayer flow={solution.flow} doneWhen={solution.doneWhen} /></div>
        </div>
      </section>

      <Section titled="outcome-title" deck>
        <SectionHead id="outcome-title" title="The outcome to aim for"><p>We’d agree the targets with you, then measure against them. One unit of work is done when {solution.doneWhen}.</p></SectionHead>
        <ul className="mt-12 grid gap-x-8 lg:mt-20 lg:grid-cols-3">
          {solution.outcomes.map((outcome) => <li key={outcome} className="border-t border-line py-6 text-head font-medium lg:pb-0"><span className="block max-w-[18ch]">{outcome}</span></li>)}
        </ul>
      </Section>

      <Section id="deployment" titled="deployment-title">
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="deployment-title" className="max-w-[14ch] text-plate">Tested on past work, then widened</h2>
            <ol className="mt-12 border-t border-line lg:mt-16">
              {solution.rollout.map((step, index) => (
                <li key={step} className="grid gap-x-8 gap-y-2 border-b border-line py-6 sm:grid-cols-[9rem_1fr]">
                  <h3 className="text-lead font-medium">{['Test', 'Go live small', 'Widen'][index]}</h3>
                  <p className="max-w-[44ch] text-lead text-soft">{step}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[56ch] text-[1.0625rem] leading-relaxed"><span className="font-medium">What it would connect to. </span><span className="text-soft">{solution.connects}. Hosting, access and data terms are agreed before anything is connected.</span></p>
            <Link href="/how-we-work" className="textlink mt-8 inline-block">See the phases of an engagement</Link>
          </div>
          <div className="lg:col-span-5">
            <Stack parts={solution.parts} className="mx-auto w-full max-w-sm lg:max-w-md" />
            <Note status="direction" className="mx-auto mt-6 max-w-sm lg:max-w-md">Lit layers are the parts of the platform this would draw on.</Note>
          </div>
        </div>
      </Section>

      <Section titled="cases-title" deck>
        <h2 id="cases-title" className="text-plate">Where it could fit</h2>
        <ul className="mt-12 border-t border-line lg:mt-16">
          {solution.useCases.map((entry) => (
            <li key={entry.text} className="grid gap-x-8 gap-y-2 border-b border-line py-6 lg:grid-cols-12 lg:py-8">
              <Link href={`/industries/?industry=${entry.industry}`} className="textlink self-start justify-self-start lg:col-span-4">{industryById(entry.industry).name}</Link>
              <p className="max-w-[40ch] text-head lg:col-span-8">{entry.text}</p>
            </li>
          ))}
        </ul>
        <Note className="mt-6">Invented situations, not customers.</Note>
      </Section>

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
      <Closing title="Does this sound like your week?" text="Start with this one outcome. The platform behind it can take on the next." action="Discuss this solution" href={`/contact/?solution=${solution.slug}`} />
    </NightPage>
  )
}
