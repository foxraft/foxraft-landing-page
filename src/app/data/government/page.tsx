import { ArrowRight, Check, ChartNoAxesCombined, ListFilter, SquareDashedMousePointer } from 'lucide-react'
import Link from 'next/link'
import { CardRow } from '@/components/kit/card-row'
import { Band, Hero } from '@/components/kit/hero'
import { Picture, type Scene } from '@/components/kit/picture'
import { Block, Callout, Features, Head } from '@/components/kit/sections'
import { Live } from '@/components/drawing/live'
import { AerialDemos } from '@/components/sections/data/aerial-demos'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Data for government',
  description: 'How Foxraft plans to help public agencies label, sort and test the data behind their AI. In development.',
  path: '/data/government',
})
const contact = '/contact/?about=/data/government'
const why = [
  ['Software does the sorting', 'It finds likely matches and flags what looks odd, so nobody has to look through everything.'],
  ['Models go first, never last', 'They suggest a label and say how sure they are. Low confidence goes to a person.'],
  ['People decide', 'Someone who knows the subject makes the call, and the reason stays with the record.'],
] as const
const more: { href: string; scene: Scene; name: string; text: string }[] = [
  { href: '/solutions/public-sector', scene: 'terminal', name: 'Public sector', text: 'Everyday services, from permits to repairs' },
  { href: '/evaluation/public-sector', scene: 'cityhall', name: 'Testing for agencies', text: 'Knowing what a system does before people rely on it' },
  { href: '/solutions/national-security', scene: 'dish', name: 'National security', text: 'Scattered reports, one sourced picture' },
  { href: '/security', scene: 'wires', name: 'Security', text: 'The questions to settle before any data moves' },
  { href: '/docs', scene: 'drafting', name: 'How an engagement runs', text: 'Phase by phase, with what you receive' },
]

/** Three parts that pass work around: software to model, model to person, person back to software. */
function Loop() {
  const node = 'absolute grid w-[36%] place-items-center rounded-xl bg-white px-2 py-6 text-center font-medium sm:py-10'
  return (
    <Live className="relative aspect-square rounded-xl bg-paper sm:aspect-[5/4]">
      <svg viewBox="0 0 500 500" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full" aria-hidden="true">
        <path d="M396 318 405 330 414 318M216 392 206 400 216 408M150 102 160 110 150 118" className="stroke-ink" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        {['M340 110H375C405 110 405 120 405 150V330', 'M300 400H206', 'M95 330V150C95 120 95 110 125 110H160'].map((d, i) => <g key={d}><path d={d} className="stroke-edge" strokeWidth="2" vectorEffect="non-scaling-stroke" /><path d={d} pathLength={100} className="pulse stroke-fox" strokeWidth="5" style={{ animationDelay: `${i * 1.2}s` }} /></g>)}
      </svg>
      <p className={`${node} left-[32%] top-[11%]`}>Software sorts</p>
      <p className={`${node} bottom-[11%] right-[4%]`}>A model suggests</p>
      <p className={`${node} bottom-[11%] left-[4%] !bg-fox`}>A person decides</p>
    </Live>
  )
}

export default function GovernmentDataPage() {
  return (
    <Page>
      <Hero scene="archive" status="direction" title="Public data, made ready to use" text="We’re developing tools that help agencies label, sort and test the data their AI depends on." action="Talk to us" href={contact} />
      <Block titled="overview">
        <Head id="overview" label="What we’re building" title="Three jobs, one place" text="Pictures, video, maps and documents, handled the same careful way." />
        <Features items={[
          { icon: SquareDashedMousePointer, title: 'Label it', text: 'Mark what’s in each item, with a model’s suggestion to start from and a person to confirm.' },
          { icon: ListFilter, title: 'Sort it', text: 'Search in plain words, and spend people’s time on the few items that matter most.' },
          { icon: ChartNoAxesCombined, title: 'Test with it', text: 'Compare a model’s answers with checked ones, and see which cases it handles badly.' },
        ]} />
      </Block>
      <Block titled="why" className="[&>div]:pt-0">
        <Head id="why" title="A public decision needs a reason" text="People have a right to ask why. So every label should show where it came from and who agreed." />
        <div className="mt-12 grid items-center gap-x-16 gap-y-10 lg:mt-16 lg:grid-cols-[1fr_1.3fr]">
          <ul className="space-y-9">{why.map(([name, text]) => <li key={name} className="flex gap-4"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-sm bg-fox"><Check size={15} aria-hidden="true" /></span><div><h3 className="text-sub font-medium">{name}</h3><p className="mt-2 max-w-[42ch] text-[1.0625rem] leading-relaxed text-soft">{text}</p></div></li>)}</ul>
          <Loop />
        </div>
      </Block>
      <Callout by="One of our working rules">If we can’t show how a label was made, it shouldn’t be used to decide anything about anyone.</Callout>
      <Block titled="demos">
        <Head id="demos" label="Try it" title="After a storm, where do you look first?" text="Three small demos on a made-up town." />
        <AerialDemos />
      </Block>
      <section aria-labelledby="more" className="pb-16 lg:pb-28">
        <CardRow name="related pages" heading={<h2 id="more" className="text-plate font-normal">Read further</h2>}>
          {more.map(({ href, scene, name, text }) => (
            <li key={href} className="w-[min(80vw,26rem)] shrink-0 snap-start">
              <Link href={href} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-paper"><Picture scene={scene} className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-[1.03]" /></span>
                <span className="mt-5 flex items-center justify-between gap-4 text-sub font-medium">{name}<ArrowRight size={20} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" /></span>
                <span className="mt-1.5 block text-[1.0625rem] text-soft">{text}</span>
              </Link>
            </li>
          ))}
        </CardRow>
      </section>
      <Band scene="capitol" title="What does your agency need to see sooner?" text="Where data is kept and who may use it is agreed in each engagement." action="Talk to us" href={contact} />
    </Page>
  )
}
