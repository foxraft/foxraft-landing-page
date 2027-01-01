import { Band, Hero } from '@/components/kit/hero'
import { Block, Callout, Head, Portfolio } from '@/components/kit/sections'
import { Loop } from '@/components/sections/solutions/loop'
import { Permit } from '@/components/sections/solutions/permit'
import { Split, Tag } from '@/components/sections/solutions/screen'
import { Page } from '@/components/ui/section'
import { Sim } from '@/components/ui/sim'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Global Public Sector',
  description: 'AI systems for governments, built around local law and language, and designed to be run by the people who answer for them.',
  path: '/solutions/global-public-sector',
})
const contact = '/contact/?about=/solutions/global-public-sector'

const fields = [
  { name: 'Justice', uses: ['Case file summaries', 'Hearing preparation'], text: 'Long files become a page with the dates, the parties and the open questions, each linked to its source. Judges and clerks read it. It never suggests a verdict.' },
  { name: 'Education', uses: ['Lesson planning', 'Learning gaps'], text: 'Teachers get exercises that fit the local curriculum, and an early sign when a class is falling behind in one subject.' },
  { name: 'Center of government', uses: ['Policy comparison', 'Consultation replies'], text: 'Thousands of replies to a public consultation are grouped by what people actually said, with the original words one click away.' },
  { name: 'Resident services', uses: ['Permits', 'Licenses', 'Help desk'], text: 'Requests arrive complete, questions are asked once, and staff spend their time on cases that need them.' },
  { name: 'Public health', uses: ['Clinic reports', 'Supply levels'], text: 'Reports from clinics are brought into one format, so a shortage is seen before the shelf is empty.' },
  { name: 'Trade and industry', uses: ['Company filings', 'Tender review', 'Import papers'], text: 'Filings are checked for what’s missing or doesn’t add up. Officers decide what to follow up.' },
  { name: 'Planning and building', uses: ['Plan checks', 'Site inspections'], text: 'Drawings are compared with the local code, and every doubt points to a place on the plan. The sample below shows how.' },
  { name: 'Culture and tourism', uses: ['Archive search', 'Visitor questions'], text: 'Old catalogs become searchable in several languages, and visitors can ask about what’s in front of them.' },
  { name: 'Transport', uses: ['Road condition', 'Timetable planning'], text: 'Reports, sensor readings and repair logs show which road or line should be looked at next.' },
  { name: 'Energy and water', uses: ['Leak search', 'Repair planning'], text: 'Meter readings point to where water or power is being lost, and a plan for the crew is drafted from there.' },
]

const parts = [
  { title: 'Records', text: 'Registers and archives made ready to use, without leaving your control.', name: 'Land register', rows: [['Plot 114', 'Matched'], ['Plot 115', 'Matched'], ['Plot 116', 'Two owners']] },
  { title: 'Services', text: 'One service at a time, from the first request to the signed answer.', name: 'Requests today', rows: [['Building permit', 'Ready'], ['Food stall', 'Ready'], ['Road closure', 'Needs a person']] },
  { title: 'Skills', text: 'Your own staff learn to run it, test it and change it.', name: 'Training week', rows: [['Reading a test report', 'Done'], ['Changing a rule', 'Done'], ['Stopping the system', 'Next']] },
]

export default function GlobalPublicSectorPage() {
  return (
    <Page>
      <Hero title="Systems a country can call its own" text="Built around your laws and languages, and designed to be run by the people who answer for them." scene="government" status="engagement" href={contact} />

      <Block titled="own-title"><Split id="own-title" title="Every government starts from a different place." text="Different laws, different registers, different languages in one waiting room. We begin with what’s there, and agree where the system runs and who holds it before any data moves." /></Block>

      <section aria-labelledby="loop-title"><div className="shell">
        <div className="night grid items-center gap-x-16 gap-y-10 rounded-xl p-7 sm:p-10 lg:grid-cols-2 lg:p-16">
          <div><h2 id="loop-title" className="text-title font-normal">We work beside your team, not from a distance.</h2><p className="mt-5 max-w-[42ch] text-lead text-soft">One service goes round the whole loop before the next begins. At every stop your office can go on, change course or end it, on terms set at the start.</p></div>
          <Loop />
        </div>
      </div></section>

      <Block titled="parts-title">
        <Head id="parts-title" title="Three parts, one foundation." text="They can be built in any order. Each makes the next one easier." />
        <ul className="mt-12 grid overflow-hidden rounded-xl bg-paper max-lg:divide-y max-lg:divide-edge/40 lg:mt-16 lg:grid-cols-3 lg:divide-x lg:divide-edge/40">
          {parts.map(({ title, text, name, rows }) => (
            <li key={title} className="flex flex-col p-6 lg:p-8">
              <div className="rounded-lg bg-white p-5">
                <p className="flex flex-wrap items-center justify-between gap-2 font-medium">{name}</p>
                <ul className="mt-3">{rows.map(([item, state]) => <li key={item} className="flex items-center justify-between gap-3 border-t border-line py-3 text-[0.9375rem]"><span>{item}</span><Tag on={state === 'Two owners' || state === 'Needs a person' || state === 'Next'}>{state}</Tag></li>)}</ul>
                <Sim className="mt-3">Sample data</Sim>
              </div>
              <h3 className="mt-8 text-head font-medium">{title}</h3><p className="mt-2 max-w-[36ch] text-[1.0625rem] leading-relaxed text-soft">{text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Callout tone="fox" by="How we work">A system that serves the public should be able to explain itself to the public.</Callout>

      <Block titled="fields-title">
        <Head id="fields-title" title="Ten fields to begin in." text="Uses we could build with you. Open a row to see what each would do." />
        <Portfolio items={fields} />
      </Block>

      <Block grey titled="permit-title">
        <Head id="permit-title" label="A worked sample" title="Reviewing a building permit." text="Choose a check to see it on the plan." />
        <div className="mt-12 lg:mt-16"><Permit /></div>
      </Block>

      <div className="pt-8 lg:pt-20"><Band scene="skyline" title="Begin with one service your country is waiting on." href={contact} /></div>
    </Page>
  )
}
