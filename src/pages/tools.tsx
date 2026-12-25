import { ArrowDown } from 'lucide-react'
import { SayIt } from '@/components/say-it'
import { Section, Wrap } from '@/components/section'
import { Cost } from '@/components/tools/cost'
import { Fit } from '@/components/tools/fit'
import { Sample } from '@/components/tools/sample'
import { Link } from '@/lib/router'

const tools = [
  ['fit', 'Is this job a fit for AI?'],
  ['cost', 'What does each one cost you now?'],
  ['sample', 'How many should you check?'],
] as const

export default function Tools() {
  return (
    <>
      <Section tone="black" id="fit" aria-labelledby="tools-title">
        <Wrap className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pt-10 pb-8">
          <h1 id="tools-title" className="rise text-title">Three tools. No sign-up.</h1>
          <p className="max-w-[26em] text-lead text-soft">Work out whether to hand a job over, before you talk to anyone. What you enter stays on this page.</p>
        </Wrap>
        <nav aria-label="Tools" className="grid border-y border-line md:grid-cols-3">
          {tools.map(([id, name]) => (
            <Link key={id} href={`#${id}`} className="group flex items-center justify-between gap-4 border-line px-gutter py-4 font-medium -outline-offset-3 transition-colors hover:bg-fox hover:text-black max-md:border-b max-md:first:hidden max-md:last:border-b-0 md:border-r md:px-8 md:last:border-r-0">
              {name} <ArrowDown className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-y-1" aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <Wrap className="pt-10 pb-section">
          <h2 className="sr-only">{tools[0][1]}</h2>
          <Fit />
        </Wrap>
      </Section>
      <Section tone="white" id="cost" className="py-section" aria-labelledby="cost-title">
        <Wrap>
          <h2 id="cost-title" className="mb-12 max-w-[14em] text-title">{tools[1][1]}</h2>
          <Cost />
        </Wrap>
      </Section>
      <Section tone="fox" id="sample" className="py-section" aria-labelledby="sample-title">
        <Wrap>
          <h2 id="sample-title" className="max-w-[14em] text-title">{tools[2][1]}</h2>
          <p className="mt-5 mb-12 max-w-[34em] text-lead">You don’t have to read all of them. Check a few, picked at random, and you’ll know whether to accept the lot.</p>
          <Sample />
        </Wrap>
      </Section>
      <SayIt tone="black" title="Ready to hand it over?" />
    </>
  )
}
