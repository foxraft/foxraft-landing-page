import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { GetStarted } from '@/components/kit/get-started'
import { Block, Callout, Head } from '@/components/kit/sections'
import { AreaArt, AreaMap, areas } from '@/components/sections/evals/area-map'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Labs',
  description: 'The five areas Foxraft is researching: data, evaluation, agents, people and the physical world.',
  path: '/research/labs',
})

const about: Record<(typeof areas)[number]['id'], { title: string; text: string; points: string[] }> = {
  data: { title: 'What should a model learn from?', text: 'Good examples are scarce and the reasons behind them scarcer. We look at how to record both.', points: ['Expert answers with the reasoning attached', 'Small sets that are checked with care'] },
  evaluation: { title: 'How do you know it works?', text: 'Tests that stay private, match the real task and say how certain they are.', points: ['How many cases a fair test needs', 'When one model can grade another'] },
  agents: { title: 'What happens when a model acts?', text: 'An answer can be ignored. An action has to be right, allowed and possible to undo.', points: ['Practice in safe copies of real systems', 'When to ask, when to stop and how to undo'] },
  people: { title: 'Where does a person belong?', text: 'Review only helps if the reviewer is awake to what’s in front of them.', points: ['Keeping attention when the system is usually right', 'Explanations that make it easier to say no'] },
  physical: { title: 'Does it hold up outdoors?', text: 'Dust, glare and people in the way are everyday conditions at work.', points: ['Acting safely when the view is blocked', 'Footage of rare events, staged with care'] },
}
const more = [
  { href: '/research/papers/', name: 'Open questions', text: 'What we’re trying to find out, one by one' },
  { href: '/research/blog/', name: 'Research blog', text: 'Notes on data, testing and people' },
  { href: '/evaluation/leaderboards/', name: 'Leaderboard preview', text: 'How we’d rank models, shown with made-up ones' },
  { href: '/research/careers/', name: 'Research careers', text: 'Who we’d like to meet' },
]

export default function LabsPage() {
  return (
    <Page>
      <section className="pb-4 pt-14 lg:pt-24">
        <div className="shell grid items-end gap-x-16 gap-y-6 lg:grid-cols-[3fr_2fr]">
          <h1 className="text-display font-normal">Research that starts with real work</h1>
          <p className="max-w-[46ch] text-lead text-soft">Foxraft Labs is where we study what makes AI dependable. It’s early: five areas, many open questions and nothing published yet.</p>
        </div>
        <div className="max-lg:px-[clamp(1.25rem,4vw,3rem)]"><AreaMap /></div>
      </section>
      <div className="shell py-10 lg:py-16">
        {areas.map(({ id, name }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className="grid scroll-mt-24 gap-x-16 gap-y-8 border-b border-line py-12 last:border-0 lg:grid-cols-[14rem_1fr_22rem] lg:py-16">
            <AreaArt id={id} />
            <div><p className="flex items-center gap-2.5 text-soft"><span aria-hidden="true" className="size-2 bg-fox" />{name}</p><h2 id={`${id}-title`} className="mt-4 text-title font-normal">{about[id].title}</h2><p className="mt-4 max-w-[46ch] text-lead text-soft">{about[id].text}</p></div>
            <ul className="self-end border-t border-line">{about[id].points.map((point) => <li key={point} className="border-b border-line py-4 text-[1.0625rem]">{point}</li>)}</ul>
          </section>
        ))}
      </div>
      <Callout by="A rule for our own research">If we can’t say what result would change our mind, we haven’t found the question yet.</Callout>
      <Block titled="more-title">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[2fr_3fr]">
          <div><Head id="more-title" left title="Look around" /><GetStarted href="/contact/?about=/research/labs" className="mt-8">Talk to us</GetStarted></div>
          <ul className="border-t border-ink">{more.map(({ href, name, text }) => <li key={href} className="border-b border-line"><Link href={href} className="group flex items-center justify-between gap-6 py-6"><span><span className="block text-sub font-medium">{name}</span><span className="mt-1 block text-[1.0625rem] text-soft">{text}</span></span><ArrowRight size={20} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" /></Link></li>)}</ul>
        </div>
      </Block>
    </Page>
  )
}
