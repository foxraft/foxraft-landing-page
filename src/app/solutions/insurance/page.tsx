import { Camera, FileStack, History, MessageCircleQuestion, ScanText, UserRoundCheck } from 'lucide-react'
import { Band, Hero } from '@/components/kit/hero'
import { Block, Callout, Features, Head } from '@/components/kit/sections'
import { ClaimFile } from '@/components/sections/solutions/claim-file'
import { Screen, Tag } from '@/components/sections/solutions/screen'
import { Accordion } from '@/components/ui/accordion'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Insurance',
  description: 'AI systems that read a claim file, hold it against the policy and prepare a decision an adjuster can check and defend.',
  path: '/solutions/insurance',
})
const contact = '/contact/?about=/solutions/insurance'

const similar = [['Burst pipe, bakery', 'Paid by age of machine'], ['Burst pipe, print shop', 'Paid in full'], ['Slow leak, café', 'Refused, clause 4.5']]
const week = [['Mon', 62], ['Tue', 48], ['Wed', 71], ['Thu', 40], ['Fri', 28]] as const

export default function InsurancePage() {
  return (
    <Page>
      <Hero title="From a claim file to a decision you can defend" text="Systems that read the whole file, hold it against the policy, and hand your adjuster one clear page." scene="flood" status="engagement" href={contact} />

      <Block titled="stuck-title">
        <Head id="stuck-title" title="Where a claim loses its days." />
        <Features items={[
          { icon: FileStack, title: 'Files in every shape', text: 'Letters, photos, bills and call notes arrive together, and somebody has to read them all before anything can begin.' },
          { icon: MessageCircleQuestion, title: 'Questions that come late', text: 'One missing date is found in the second week. The customer hears from you twice and is paid later.' },
          { icon: History, title: 'Answers that drift', text: 'Two similar claims get two different answers, because the earlier one is hard to find.' },
        ]} />
      </Block>

      <Block grey titled="claim-title">
        <Head id="claim-title" title="Follow one claim through." text="Water in a bakery’s storeroom, from the first email to the adjuster’s desk." />
        <ClaimFile />
      </Block>

      <Block titled="help-title">
        <Head id="help-title" title="What your team would get back." text="Each part can stand alone. Reading is the easiest place to start." />
        <Features items={[
          { icon: ScanText, title: 'Reading done', text: 'Every fact is picked out once, with the page and the line it came from.' },
          { icon: Camera, title: 'Evidence side by side', text: 'Photos, bills and letters are compared, and anything that doesn’t match is shown to a person.' },
          { icon: UserRoundCheck, title: 'Judgment kept', text: 'When an adjuster changes a proposal, the reason is saved, and the next file can learn from it.' },
        ]} />
      </Block>

      <Callout by="How we work">A fast no is still a no. Someone should be able to say why.</Callout>

      <Block titled="screens-title">
        <Head id="screens-title" title="Two more places to begin." />
        <div className="mt-12 grid gap-x-6 gap-y-14 lg:mt-16 lg:grid-cols-2">
          <div>
            <div className="night flex min-h-96 items-center rounded-xl p-4 sm:p-10">
              <Screen name="Claims like this one" className="w-full"><ul className="px-5 py-2">{similar.map(([name, end]) => <li key={name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line py-4 last:border-0"><span>{name}</span><Tag>{end}</Tag></li>)}</ul></Screen>
            </div>
            <h3 className="mt-7 text-head font-medium">Find the claims you’ve already settled</h3><p className="mt-2 max-w-[46ch] text-[1.0625rem] leading-relaxed text-soft">Earlier files with the same cause and the same clause, and how each of them ended.</p>
          </div>
          <div>
            <div className="flex min-h-96 items-center rounded-xl bg-paper p-4 sm:p-10">
              <Screen name="Files waiting for a reply" className="w-full">
                <ul aria-label="Files waiting, by day" className="flex h-64 items-end gap-3 p-5 sm:gap-5 sm:px-8">{week.map(([day, count]) => <li key={day} className="flex h-full grow basis-0 flex-col justify-end gap-2 text-center text-[0.9375rem]"><span className="tabular-nums">{count}</span><span aria-hidden="true" className={day === 'Wed' ? 'bg-fox' : 'bg-edge/50'} style={{ height: `${count}%` }} /><span className="text-soft">{day}</span></li>)}</ul>
              </Screen>
            </div>
            <h3 className="mt-7 text-head font-medium">See who is still waiting</h3><p className="mt-2 max-w-[46ch] text-[1.0625rem] leading-relaxed text-soft">The files that have gone quiet, and a draft of the next message for each of them.</p>
          </div>
        </div>
      </Block>

      <Block grey titled="ask-title">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="ask-title" className="text-title font-normal">What insurers should ask us</h2>
          <Accordion items={[
            { question: 'Can it refuse a claim on its own?', answer: 'Not in the way we build it. The system prepares a proposal and shows its reasons. A refusal is always signed by a person.' },
            { question: 'What does it learn from?', answer: 'From files you choose and agree to share. Where they’re kept, who can reach them and what happens at the end are written down in each engagement.' },
            { question: 'How would we know it’s right?', answer: 'Before it sees a live claim, it works through closed ones. Your adjusters compare its answers with their own, and you decide whether that’s good enough.' },
          ]} />
        </div>
      </Block>

      <div className="pt-8 lg:pt-20"><Band scene="writing" title="Show us a file that took too long." text="With the names removed, one closed claim is a good first conversation." href={contact} /></div>
    </Page>
  )
}
