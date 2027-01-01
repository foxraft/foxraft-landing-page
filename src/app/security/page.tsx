import { ArrowRight, Clock, DoorOpen, KeyRound, MapPin, Siren, UserCheck } from 'lucide-react'
import Link from 'next/link'
import { Band, Hero } from '@/components/kit/hero'
import { Block, Head } from '@/components/kit/sections'
import { Layers } from '@/components/sections/company/layers'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Security',
  description: 'How Foxraft approaches security layer by layer, what is agreed before any data is shared, and how to report a problem.',
  path: '/security',
})

const settled = [
  { icon: MapPin, title: 'Where it runs', text: 'The environment, the region and who operates it.' },
  { icon: UserCheck, title: 'Who can reach it', text: 'Named people and roles, on your side and on ours.' },
  { icon: Clock, title: 'How long data is kept', text: 'What is stored, for how long, and how it’s deleted.' },
  { icon: KeyRound, title: 'Who owns what', text: 'Your data, any model adapted to it, and the records the system makes.' },
  { icon: Siren, title: 'What happens if something goes wrong', text: 'Who gets told, how soon, and who can stop the system.' },
  { icon: DoorOpen, title: 'How it ends', text: 'What you keep, what we remove, and how access is closed.' },
]

const report = `/contact/?about=/security&problem=${encodeURIComponent('I’d like to report a security problem. Where I saw it: ')}`

export default function SecurityPage() {
  return (
    <Page>
      <Hero title="Security, agreed before we start" text="Trust starts with knowing exactly who can touch what. We settle that with you first, then build to it." scene="servers" status="engagement" action={null} />

      <Block titled="layers-title">
        <Head left id="layers-title" label="Our approach" title="Every layer answers for itself" text="No single wall has to hold everything. This is what we plan for at each level, and adapt to the rules you already have." />
        <Layers />
      </Block>

      <div className="bg-paper">
        <div className="shell pb-16 lg:pb-24">
          <section aria-labelledby="settled-title" className="night -mx-3 rounded-b-xl px-5 py-14 sm:mx-0 sm:px-8 lg:px-12 lg:py-24">
            <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 lg:items-end">
              <h2 id="settled-title" className="text-plate font-normal">Settled before any data is shared</h2>
              <p className="max-w-[46ch] text-lead text-soft">These terms go into the agreement for each engagement, in words both sides can check. The aim is to settle them before any real data moves.</p>
            </div>
            <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:mt-16">
              {settled.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-5 rounded-xl border border-line bg-paper p-5 lg:p-7">
                  <span className="grid size-12 shrink-0 place-items-center rounded-md bg-white"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-sub font-medium">{title}</h3>
                    <p className="mt-2 max-w-[40ch] text-[1.0625rem] leading-relaxed text-soft">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex gap-4 rounded-xl border border-fox p-5 lg:p-7">
              <span aria-hidden="true" className="mt-2.5 size-3 shrink-0 border-2 border-fox" />
              <div>
                <h3 className="text-sub font-medium">Certifications: none yet</h3>
                <p className="mt-2 max-w-[70ch] text-[1.0625rem] leading-relaxed text-soft">Foxraft doesn’t hold any security certifications today. If your organization needs one from its suppliers, tell us in the first conversation, so we can both see whether it’s a blocker.</p>
              </div>
            </div>
          </section>

          <div className="mt-12 grid gap-3 lg:mt-20 lg:grid-cols-2">
            <Link href="/solutions/public-sector" className="group relative flex min-h-96 flex-col overflow-hidden rounded-xl bg-white p-7 lg:min-h-[30rem] lg:p-10">
              <h2 className="max-w-[12em] text-title font-normal">Working in the public sector</h2>
              <p className="mt-4 max-w-[40ch] text-lead text-soft">Stricter rules on where data lives and who may see it change the design. See how we’d handle them.</p>
              <span className="mt-6 inline-flex items-center gap-3 font-medium">See public sector <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" /></span>
              <Building />
            </Link>
            <Link href="/docs#phases" className="group relative flex min-h-96 flex-col overflow-hidden rounded-xl bg-fox p-7 lg:min-h-[30rem] lg:p-10">
              <h2 className="max-w-[12em] text-title font-normal">Where your security team comes in</h2>
              <p className="mt-4 max-w-[40ch] text-lead">They help shape the Deploy phase, which ends on one question: is it safe to switch on? Read the phases in full.</p>
              <span className="mt-6 inline-flex items-center gap-3 font-medium">Read the documentation <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" /></span>
              <Lock />
            </Link>
          </div>
        </div>
      </div>

      <Block titled="report-title">
        <Head id="report-title" label="Report a problem" title="Found something that looks wrong?" text={<>Tell us through the <Link href={report} className="textlink text-ink">contact form</Link>. Say where you saw it and how to repeat it, and leave passwords and personal data out of the message.</>} />
      </Block>

      <Band title="Bring your security questions first." text="It’s a good way to begin. The answers shape what gets built." scene="government" action="Ask us" href="/contact/?about=/security" />
    </Page>
  )
}

const drawing = 'pointer-events-none ml-auto mt-auto block h-44 w-auto pt-6 lg:h-56'

function Building() {
  return (
    <svg viewBox="0 0 240 190" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={drawing} aria-hidden="true">
      <path d="M10 189h220M20 189v-10h200v10M30 179v-8h180v8M30 90h180v-10H30ZM22 80 120 30l98 50ZM48 76l72-36 72 36Z" />
      {[40, 72, 104, 136, 168].map((x) => <path key={x} d={`M${x} 90v81M${x + 8} 90v81M${x + 16} 90v81M${x + 24} 90v81`} />)}
      <path d="M120 30V4h22v11h-22" />
    </svg>
  )
}

function Lock() {
  return (
    <svg viewBox="0 0 240 190" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={drawing} aria-hidden="true">
      <path d="M50 84h140v105H50ZM60 94h120v85H60ZM82 84V58a38 38 0 0 1 76 0v26M94 84V58a26 26 0 0 1 52 0v26" />
      <circle cx="120" cy="128" r="11" /><path d="m115 138-5 24h20l-5-24M50 104h10M50 124h10M50 144h10M50 164h10M180 104h10M180 124h10M180 144h10M180 164h10" />
    </svg>
  )
}
