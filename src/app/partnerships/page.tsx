import { GetStarted } from '@/components/kit/get-started'
import { Partners } from '@/components/sections/company/partners'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Partnerships',
  description: 'Foxraft is looking for its first partners: industry specialists, platform and hosting teams, and data and model builders.',
  path: '/partnerships',
})

const agreed = [
  ['Who the client talks to', 'One lead for each engagement, named at the start.'],
  ['Who does what', 'Written per phase, so nothing falls between us.'],
  ['Who owns the result', 'Settled with the client before work begins.'],
  ['How we’d part', 'What each side keeps, and what gets handed over.'],
]

export default function PartnershipsPage() {
  return (
    <Page>
      <header className="shell grid gap-x-16 gap-y-7 pb-14 pt-14 lg:grid-cols-[1fr_30rem] lg:pb-28 lg:pt-16">
        <h1 className="text-display font-normal">Partnerships</h1>
        <p className="max-w-[46ch] text-lead text-soft lg:pt-3">Dependable AI takes more skills than one young company has. We have no partners to announce yet. These are the ones we’d like to meet.</p>
      </header>

      <div className="shell"><Partners /></div>

      <section aria-labelledby="agreed-title" className="shell grid gap-x-16 gap-y-10 py-20 lg:grid-cols-2 lg:py-32">
        <div>
          <h2 id="agreed-title" className="max-w-[11em] text-plate font-normal">Agreed before we work together</h2>
          <GetStarted href="/contact/?about=/partnerships" className="mt-9">Start a conversation</GetStarted>
        </div>
        <dl className="border-t border-line">
          {agreed.map(([name, text]) => (
            <div key={name} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[14rem_1fr]">
              <dt className="text-[1.0625rem] font-medium">{name}</dt><dd className="text-[1.0625rem] leading-relaxed text-soft">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Page>
  )
}
