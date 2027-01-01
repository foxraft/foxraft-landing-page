import Link from 'next/link'
import { Band, Hero } from '@/components/kit/hero'
import { Block, Callout, Head, LinkCards } from '@/components/kit/sections'
import { Tabs } from '@/components/kit/tabs'
import { ClinicScreen, ReferralScreen, RoundScreen } from '@/components/sections/solutions/care-screens'
import { Mark } from '@/components/sections/solutions/marks'
import { Sheets } from '@/components/sections/solutions/sheets'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Healthcare',
  description: 'AI systems that gather, check and schedule, so clinical staff have the whole picture. They support people and never diagnose by themselves.',
  path: '/solutions/healthcare',
})
const contact = '/contact/?about=/solutions/healthcare'

const layers = [
  { title: 'A clinician decides', text: 'On top is always a person. The system can prepare, remind and ask. It doesn’t diagnose, prescribe or treat.' },
  { title: 'Checks run all the time', text: 'It is tested with your staff on past cases, and it stops and says so when a record is unclear.' },
  { title: 'Every line has a source', text: 'Each sentence links back to the note, the result or the letter it came from.' },
]

export default function HealthcarePage() {
  return (
    <Page>
      <Hero title="More of the day for patients" text="Systems that gather, check and schedule, so your staff walk in with the whole picture. Every clinical decision stays with a clinician." scene="corridor" status="engagement" href={contact} />

      <Block titled="uses-title">
        <Head id="uses-title" title="Help with the work around care." />
        <Tabs label="Clinical uses" items={[
          { name: 'Ward rounds', title: 'The night on one page', text: 'Notes, results and messages since yesterday are put in order before the round begins, each with its source.', visual: <RoundScreen /> },
          { name: 'Referrals', title: 'Letters that arrive complete', text: 'Gaps in a referral are found on the day it comes in, and a polite question is ready to send.', visual: <ReferralScreen /> },
          { name: 'Clinic planning', title: 'Times that really work', text: 'Rooms, staff and transport are looked at together, so a patient comes once and not three times.', visual: <ClinicScreen /> },
        ]} />
      </Block>

      <Callout visual={<Mark of="clock" />} tone="fox" by="How we work">The best thing a system can give a nurse is time to sit down next to someone.</Callout>

      <Block titled="layers-title">
        <Head id="layers-title" title="Care on top, records underneath." />
        <div className="mt-12 grid items-center gap-x-10 gap-y-10 rounded-xl bg-paper p-4 sm:p-8 lg:mt-16 lg:grid-cols-[1.3fr_1fr] lg:p-10">
          <Sheets className="mx-auto w-full max-w-[36rem] [--mark:var(--color-fox)] [--sheet:#ffffff]" />
          <ol className="grid gap-3">{layers.map(({ title, text }) => <li key={title} className="rounded-lg bg-white p-6 lg:p-8"><h3 className="text-sub font-medium">{title}</h3><p className="mt-2 text-[1.0625rem] leading-relaxed text-soft">{text}</p></li>)}</ol>
        </div>
      </Block>

      <Block titled="more-title" className="lg:-mt-16">
        <Head id="more-title" title="Before a system meets a patient." />
        <LinkCards items={[
          { href: '/evaluation/enterprise', title: 'How a system is tested on cases you already know', label: 'Test & Evals', scene: 'books' },
          { href: '/data/experts', title: 'Why experts should write the questions', label: 'Frontier Data', scene: 'pipette' },
        ]} />
      </Block>

      <section aria-labelledby="privacy-title" className="bg-paper"><div className="shell grid items-end gap-x-16 gap-y-6 py-16 lg:grid-cols-2 lg:py-24">
        <h2 id="privacy-title" className="text-plate font-normal">Records stay private by agreement.</h2>
        <div><p className="max-w-[48ch] text-lead text-soft">Where records are kept, who can open them and what leaves the building is settled with your privacy and security teams in each engagement, before any record is shared.</p><Link href="/security" className="textlink mt-4 inline-flex min-h-11 items-center">How we think about security</Link></div>
      </div></section>

      <div className="pt-8 lg:pt-20"><Band scene="coast" title="Ask your staff what takes them away from patients." text="Then bring us the answer. That’s where we’d begin." href={contact} /></div>
    </Page>
  )
}
