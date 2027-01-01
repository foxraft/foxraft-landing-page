import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Band, Hero } from '@/components/kit/hero'
import { Picture } from '@/components/kit/picture'
import { Block, Callout, Head } from '@/components/kit/sections'
import { FieldSwitcher } from '@/components/sections/data/field-switcher'
import { Page } from '@/components/ui/section'
import { Sim } from '@/components/ui/sim'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Experts',
  description: 'How Foxraft plans to bring specialists into training and testing AI: the fields, the work and the way it’s checked.',
  path: '/data/experts',
})
const contact = '/contact/?about=/data/experts'
const steps = [
  ['A trial, not a title', 'People would start with a paid sample of the real work. We’d judge that, not the name of a school.'],
  ['Two readers, then a third', 'Two specialists would work alone on the same task. Where they disagree, a third looks at why.'],
  ['Reasons in writing', 'A score says little. We’d ask for the reason behind it, in words a model can learn from.'],
] as const

const tile = 'group relative flex flex-col justify-between overflow-hidden rounded-xl p-6 lg:p-8'
const arrow = <ArrowRight size={22} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
/** Two people's marks on the same ten answers. Where the rows differ is where there's something to learn. */
const marks = ['1101101110', '1101001100']

export default function ExpertsPage() {
  return (
    <Page>
      <Hero scene="pipette" status="direction" title="Some answers need someone who knows" text="We’re working out how specialists can teach and test AI in their own field. The network is still ahead of us." action="Talk to us" href={contact} />
      <Block titled="choose">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.5fr]">
          <Head id="choose" left title="How we’d choose, and check" className="[&_h2]:text-title" />
          <ol className="border-t border-line">
            {steps.map(([name, text], i) => <li key={name} className="grid gap-x-8 gap-y-2 border-b border-line py-7 sm:grid-cols-[2rem_1fr_1.2fr]"><span className="text-soft">{i + 1}</span><h3 className="text-sub font-medium">{name}</h3><p className="text-[1.0625rem] leading-relaxed text-soft">{text}</p></li>)}
          </ol>
        </div>
      </Block>
      <Block grey titled="fields"><FieldSwitcher /></Block>
      <div className="pt-16 lg:pt-24">
        <Callout by="How we think about expert work" visual={
          <div aria-hidden="true" className="self-end">
            {marks.map((row, r) => <div key={row} className="mt-2 grid grid-cols-10 gap-1.5">{[...row].map((mark, i) => <span key={i} className={marks[0]![i] !== marks[1]![i] ? 'h-16 rounded-sm bg-fox' : mark === '1' ? 'h-16 rounded-sm bg-bone' : 'h-16 rounded-sm ring-1 ring-inset ring-edge'} />)}<span className="col-span-10 mt-1 text-[0.9375rem] text-soft">{r ? 'Second reader' : 'First reader'}</span></div>)}
            <Sim className="mt-4">Sample data</Sim>
          </div>
        }>When two specialists disagree, we don’t average them. We ask why, because that’s the part a model hasn’t learned yet.</Callout>
      </div>
      <Block titled="related">
        <Head id="related" title="Where their work would go" />
        <div className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-4 lg:grid-rows-[17rem_9rem_15rem]">
          <Link href="/evaluation/leaderboards" className={`${tile} min-h-64 bg-paper lg:col-span-2`}>
            <span aria-hidden="true" className="space-y-2">{['w-[86%] bg-fox', 'w-[71%] bg-ink', 'w-[64%] bg-ink', 'w-[42%] bg-ink'].map((bar) => <span key={bar} className={`block h-3 rounded-sm ${bar}`} />)}</span>
            <span className="flex items-end justify-between gap-4"><span className="text-head">Leaderboards built on hard questions</span>{arrow}</span>
          </Link>
          <Link href="/research/careers" className={`${tile} min-h-80 bg-fox lg:col-span-2 lg:row-span-2`}>
            <svg viewBox="0 0 400 190" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className="mx-auto h-auto w-full max-w-md" aria-hidden="true">
              {/* A scale, a flask, a set square and a page. */}
              <path d="M56 20V150M26 150H86M16 46H96M16 46 2 92H30ZM96 46 82 92H110ZM2 92C2 108 30 108 30 92M82 92C82 108 110 108 110 92" />
              <path d="M152 26H188M160 26V76L132 142C130 148 134 152 140 152H200C206 152 210 148 208 142L180 76V26M146 112H194M164 130h.1M180 138h.1" />
              <path d="M236 30V150H312ZM252 78V134H286ZM236 54H244M236 74H244M236 94H244M236 114H244" />
              <path d="M334 26H376L396 46V150H334ZM376 26V46H396M346 68H384M346 86H384M346 104H368M346 132C354 120 358 142 366 130 372 122 374 136 384 128" />
            </svg>
            <span className="flex items-end justify-between gap-4"><span className="max-w-[16em] text-title">Curious how research work will look here?</span>{arrow}</span>
          </Link>
          <Link href="/data/environments" className={`${tile} min-h-80 bg-paper !p-3 lg:col-span-2 lg:row-span-2`}>
            <span className="relative block min-h-48 grow overflow-hidden rounded-lg"><Picture scene="loom" className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-[1.03]" /></span>
            <span className="flex items-end justify-between gap-4 p-3 pt-5"><span className="text-sub font-medium">Practice offices for agents</span>{arrow}</span>
          </Link>
          {[['/data/off-the-shelf', 'Datasets we plan to offer'], ['/evaluation/model-developers', 'Tests for people who build models']].map(([href, name]) => <Link key={href} href={href!} className={`${tile} min-h-44 bg-paper`}>{arrow}<span className="text-sub font-medium">{name}</span></Link>)}
        </div>
      </Block>
      <Band scene="library" title="Which question does your model keep getting wrong?" text="Tell us the field. We’ll talk about who would know the answer, and how to check it." action="Talk to us" href={contact} />
    </Page>
  )
}
