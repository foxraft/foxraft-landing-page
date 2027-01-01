import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CardRow } from '@/components/kit/card-row'
import { Band } from '@/components/kit/hero'
import { Picture, type Scene } from '@/components/kit/picture'
import { Block, Callout, Head } from '@/components/kit/sections'
import { Desk } from '@/components/sections/solutions/desk'
import { Journey } from '@/components/sections/solutions/journey'
import { Mark } from '@/components/sections/solutions/marks'
import { Opening } from '@/components/sections/solutions/opening'
import { Pillars } from '@/components/sections/solutions/pillars'
import { Screen, Tag } from '@/components/sections/solutions/screen'
import { Sheets } from '@/components/sections/solutions/sheets'
import { Systems } from '@/components/sections/solutions/systems'
import { Page } from '@/components/ui/section'
import { Sim } from '@/components/ui/sim'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Enterprise',
  description: 'AI systems engineered around the decisions a company makes every day, tested on its own past cases and signed by its own people.',
  path: '/solutions/enterprise',
})
const contact = '/contact/?about=/solutions/enterprise'

const teams: { scene: Scene; team: string; title: string }[] = [
  { scene: 'containers', team: 'Supply', title: 'Which shipment should move first when a berth closes?' },
  { scene: 'workshop', team: 'Maintenance', title: 'Which machine should we stop before it stops itself?' },
  { scene: 'writing', team: 'Finance', title: 'Which invoices don’t match what was delivered?' },
  { scene: 'pylon', team: 'Field work', title: 'Which repair fits today’s weather, crew and parts?' },
  { scene: 'wheat', team: 'Planning', title: 'How much should we promise before the season ends?' },
  { scene: 'loom', team: 'Quality', title: 'Which batch needs a second look before it ships?' },
]

const work = [
  { item: 'Invoice without a delivery note', team: 'Finance', state: 'Needs a person' },
  { item: 'Contract renewal with a changed clause', team: 'Legal', state: 'Needs a person' },
  { item: 'Bearing running hot, line 4', team: 'Maintenance', state: 'Prepared' },
  { item: 'Late container, two customers affected', team: 'Supply', state: 'Prepared' },
  { item: 'Stock count off by 40 units', team: 'Supply', state: 'Closed' },
]

export default function EnterprisePage() {
  return (
    <Page>
      <Opening title="Better answers where work gets stuck." text="We engineer AI systems around one hard decision at a time, and your people stay in charge of it." href={contact} />
      <Journey />

      <Block titled="bridge-title">
        <div className="grid items-center gap-x-12 gap-y-10 rounded-xl bg-fox p-7 sm:p-10 lg:mx-auto lg:max-w-[70rem] lg:grid-cols-2 lg:p-16">
          <Sheets className="mx-auto w-full max-w-md [--mark:#171717] [--sheet:#f47735]" />
          <div>
            <h2 id="bridge-title" className="text-title font-normal">A model is one sheet of the drawing.</h2>
            <p className="mt-5 max-w-[42ch] text-lead">Underneath it are your facts, and a set of checks that says when to stop and ask. On top is a decision somebody can read, change and sign. We build all three together.</p>
          </div>
        </div>
      </Block>

      <section aria-labelledby="teams-title" className="overflow-clip pb-16 lg:pb-28">
        <CardRow name="questions" heading={<><h2 id="teams-title" className="max-w-[14em] text-title font-normal">Start with a question your team asks every week.</h2><Sim className="mt-4">Sample questions, not customers</Sim></>}>
          {teams.map(({ scene, team, title }) => (
            <li key={team} className="w-[min(80vw,25rem)] shrink-0 snap-start">
              <div className="night relative flex h-[30rem] flex-col justify-between overflow-hidden rounded-xl p-6 lg:p-8">
                <Picture scene={scene} />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-coal/85 via-coal/35 to-coal/30" />
                <p className="relative self-start rounded-sm bg-night px-2.5 py-1 text-[0.9375rem]">{team}</p>
                <h3 className="relative text-head">{title}</h3>
              </div>
            </li>
          ))}
        </CardRow>
      </section>

      <Block grey titled="systems-title">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1.1fr_1fr]">
          <Systems />
          <div>
            <h2 id="systems-title" className="text-plate font-normal">Your tools stay where they are.</h2>
            <p className="mt-6 max-w-[44ch] text-lead text-soft">The system is designed to read from what you already run and write back only where you allow it. We connect one tool at a time, and each connection can be undone.</p>
          </div>
        </div>
      </Block>

      <section aria-labelledby="desk-title" className="night">
        <div className="shell py-16 lg:py-28">
          <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.3fr_1fr]">
            <h2 id="desk-title" className="text-plate font-normal">Try one decision.</h2>
            <p className="max-w-[44ch] text-lead text-soft">Change what matters and the order changes with it. This is the whole idea: a clear proposal, and a person who decides.</p>
          </div>
          <div className="mt-10 lg:mt-14"><Desk /></div>
        </div>
      </section>

      <div className="pt-8 lg:pt-16">
        <Callout visual={<Mark of="reasons" />} tone="fox" by="How we work">If nobody can explain why the system said yes, it shouldn’t be allowed to say yes.</Callout>
      </div>

      <Block titled="pillars-title"><Pillars /></Block>

      <Block grey titled="day-title">
        <Head id="day-title" title="One quiet list for the whole day." text="Most work arrives prepared. What the system isn’t sure about goes to the top, with the reason beside it." />
        <div className="relative mx-auto mt-12 max-w-[62rem] lg:mt-16 lg:pb-24">
          <div className="night rounded-xl p-2 sm:p-3">
            <Screen name="Today" className="lg:pb-28">
              <ul>
                {work.map(({ item, team, state }) => (
                  <li key={item} className="grid items-center gap-x-6 gap-y-2 border-b border-line px-4 py-4 last:border-0 max-sm:justify-items-start sm:grid-cols-[1fr_8rem_9rem] sm:px-5">
                    <span>{item}</span><span className="text-[0.9375rem] text-soft">{team}</span><span className="sm:text-right"><Tag on={state === 'Needs a person'}>{state}</Tag></span>
                  </li>
                ))}
              </ul>
            </Screen>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:absolute lg:inset-x-[-3rem] lg:bottom-0 lg:flex lg:justify-between">
            <div className="rounded-xl bg-white p-6 ring-1 ring-inset ring-line lg:w-80"><h3 className="text-sub font-medium">Why it stopped</h3><p className="mt-2 text-[1.0625rem] leading-relaxed text-soft">The invoice lists 12 pallets. The gate record shows 10.</p></div>
            <div className="rounded-xl bg-white p-6 ring-1 ring-inset ring-line lg:w-80"><h3 className="text-sub font-medium">What happens next</h3><p className="mt-2 text-[1.0625rem] leading-relaxed text-soft">A draft question to the carrier is ready. Send it, change it, or close it.</p></div>
          </div>
        </div>
      </Block>

      <Block titled="control-title">
        <h2 id="control-title" className="text-plate font-normal">You hold the keys.</h2>
        <div className="night relative mt-10 overflow-hidden rounded-xl lg:mt-14 lg:min-h-[40rem]">
          <div className="relative aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto"><Picture scene="datacenter" /></div>
          <div className="night relative p-7 sm:p-10 lg:absolute lg:bottom-0 lg:left-0 lg:w-[34rem] lg:rounded-tr-xl">
            <p className="text-lead">Where it runs, who can see what and who owns the result are agreed in each engagement, before any data moves.</p>
            <Link href="/security" className="textlink mt-5 inline-flex min-h-11 items-center gap-2">How we think about security <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </Block>

      <Band scene="street" title="Bring us the decision everyone avoids." text="A few honest sentences about how it works today are enough to start." href={contact} />
    </Page>
  )
}
