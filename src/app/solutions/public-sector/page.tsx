import { Eye, Languages, Scale, Users } from 'lucide-react'
import { Band, Hero } from '@/components/kit/hero'
import { Block, Callout, Features, Head, LinkCards, Rows } from '@/components/kit/sections'
import { Mark } from '@/components/sections/solutions/marks'
import { Screen, Split, Tag } from '@/components/sections/solutions/screen'
import { ServiceWalk } from '@/components/sections/solutions/service-walk'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Public Sector',
  description: 'AI systems for public services: requests understood in plain words, rules explained, and every decision made by an officer.',
  path: '/solutions/public-sector',
})
const contact = '/contact/?about=/solutions/public-sector'

const waits = [['Heating support', 42], ['Resident parking', 18], ['Market stall license', 65], ['Moving house', 9]] as const

export default function PublicSectorPage() {
  return (
    <Page>
      <Hero title="Public services people can follow" text="We build systems that help an office answer sooner, explain every answer, and leave the decision with an officer." scene="terminal" status="engagement" href={contact} />

      <Block titled="start-title"><Split id="start-title" title="Most of the wait is paperwork looking for a person." text="Requests arrive incomplete, move between desks and come back with questions. That is the part we work on first, because it can be measured and nobody will miss it." /></Block>

      <section aria-labelledby="walk-title"><div className="shell pb-16 lg:pb-28">
        <h2 id="walk-title" className="text-title font-normal">One request, from both sides of the counter</h2>
        <ServiceWalk />
      </div></section>

      <Callout visual={<Mark of="doors" />} by="How we work">A public system has to work for the person who can’t use it.</Callout>

      <Block titled="fair-title">
        <Head id="fair-title" title="Built for everyone it serves." text="Agreed with your office before the first line is written." />
        <Features cards columns={4} items={[
          { icon: Languages, title: 'Plain language', text: 'Questions and answers in words people use, in the languages your office supports.' },
          { icon: Users, title: 'Other ways in', text: 'The phone and the desk stay open. The same file is waiting at each of them.' },
          { icon: Eye, title: 'Open reasons', text: 'Every answer names the rule behind it, so it can be read and challenged.' },
          { icon: Scale, title: 'A second look', text: 'An objection goes to a person who did not make the first decision.' },
        ]} />
      </Block>

      <Block grey titled="office-title">
        <Head id="office-title" left title="What changes inside the office." />
        <Rows items={[
          {
            title: 'See where requests are waiting', text: 'One page shows what is open, for how long, and what each case is waiting for.',
            visual: <div className="grid h-full place-items-center bg-white p-2 sm:p-8"><Screen name="Open requests" className="w-full"><ul className="px-4 py-1 sm:px-5 sm:py-2">{waits.map(([name, count]) => <li key={name} className="border-b border-line py-1.5 last:border-0 max-sm:last:hidden sm:py-3.5"><span className="flex justify-between gap-4"><span>{name}</span><span className="tabular-nums">{count}</span></span><span aria-hidden="true" className="mt-1 block h-1.5 sm:mt-2 bg-fox" style={{ width: `${(count / 65) * 100}%` }} /></li>)}</ul></Screen></div>,
          },
          {
            title: 'Keep what experienced staff know', text: 'When a colleague retires, the reasons behind years of decisions can stay in the office.',
            visual: <div className="grid h-full place-items-center bg-white p-2 sm:p-8"><Screen name="Note on a rule" className="w-full"><div className="p-4 sm:p-7"><p className="font-medium sm:text-sub">Shared boilers</p><p className="mt-1 text-[0.9375rem] leading-normal text-soft sm:mt-3 sm:text-base sm:leading-relaxed">If one bill covers two homes, ask the building manager for the split before you write to the resident.</p><p className="mt-3 max-[23rem]:hidden sm:mt-5"><Tag>Added by the heating team</Tag></p></div></Screen></div>,
          },
        ]} />
      </Block>

      <Block titled="more-title">
        <Head id="more-title" title="Where to read on." />
        <LinkCards items={[
          { href: '/evaluation/public-sector', title: 'Testing a system before the public meets it', label: 'Test & Evals', scene: 'capitol' },
          { href: '/data/government', title: 'Preparing public records for a system to learn from', label: 'Frontier Data', scene: 'archive' },
          { href: '/solutions/global-public-sector', title: 'Ten fields where governments can begin', label: 'Solutions', scene: 'cityhall' },
        ]} />
      </Block>

      <Band scene="delivery" title="Which service has the longest line?" text="Tell us about it. We’ll start with how it works today." href={contact} />
    </Page>
  )
}
