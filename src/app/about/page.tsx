import { Belief } from '@/components/sections/about/belief'
import { Blueprint } from '@/components/sections/about/blueprint'
import { Horizon } from '@/components/sections/about/horizon'
import { Incentives } from '@/components/sections/about/incentives'
import { Closing } from '@/components/sections/closing'
import { Reveal } from '@/components/ui/reveal'
import { NightPage, Section, SectionHead } from '@/components/ui/section'
import { philosophy } from '@/data/about'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'About',
  description: 'Foxraft is an early-stage company that engineers intelligence systems around business problems and answers for the outcome. Results‑as‑a‑Service.',
  path: '/about',
})
export const viewport = nightViewport

export default function AboutPage() {
  return (
    <NightPage>
      <section className="shell grid items-center gap-x-8 gap-y-14 pb-20 pt-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <h1 className="text-display">Every organization should run on its own intelligence</h1>
          <p className="mt-8 max-w-[46ch] text-lead text-soft lg:mt-10">Foxraft is an early-stage company. We engineer intelligence systems around business problems, and we answer for the operational outcome. Each system is built around one organization, from parts designed to be reused and improved.</p>
        </div>
        <Blueprint className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none" />
      </section>

      <section className="border-t border-line" aria-label="What we believe">
        <div className="shell py-28 lg:py-48"><Belief /></div>
      </section>

      <Section titled="philosophy-title" deck>
        <h2 id="philosophy-title" className="text-plate">How we think</h2>
        <ul className="mt-12 lg:mt-20">
          {philosophy.map((entry) => (
            <li key={entry.title} className="border-t border-line">
              <Reveal className="grid gap-x-8 gap-y-3 py-8 lg:grid-cols-12 lg:py-10">
                <h3 className="text-title lg:col-span-7">{entry.title}</h3>
                <p className="max-w-[46ch] text-lead text-soft lg:col-span-5 lg:pt-1.5">{entry.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section titled="outcomes-title">
        <SectionHead id="outcomes-title" title="Why we answer for outcomes"><p>We call it Results‑as‑a‑Service. What a supplier is paid for shapes what it works toward, so compare three ways to buy the same work.</p></SectionHead>
        <div className="mt-12 lg:mt-16"><Incentives /></div>
      </Section>

      <Section titled="horizon-title" deck>
        <h2 id="horizon-title" className="max-w-[18ch] text-plate">The ambition is infrastructure</h2>
        <div className="mt-14 lg:mt-20"><Horizon /></div>
      </Section>

      <Closing title="Build one of the first systems with us." text="We’re looking to partner with a select group of organizations to engineer intelligence systems around their real operational problems." />
    </NightPage>
  )
}
