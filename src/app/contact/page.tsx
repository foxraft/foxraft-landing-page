import { Suspense } from 'react'
import { EnquiryForm, EnquiryFormFromUrl } from '@/components/sections/contact/enquiry-form'
import { Intro } from '@/components/ui/intro'
import { NightPage, Section } from '@/components/ui/section'
import { channel, contactEmail } from '@/lib/enquiry'
import { nightViewport, pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Contact',
  description: 'Start a conversation with Foxraft. Tell us which problem you’d like settled and how the work happens today.',
  path: '/contact',
})
export const viewport = nightViewport

const next = [
  { title: 'We read it', text: 'A person does, and we’ll say so if it isn’t something we can help with.' },
  { title: 'We talk it through', text: 'A short call about how the work happens today, the result you want and what we can deliver now.' },
  { title: 'You get a written outline', text: 'It covers the result we’d agree on, the first phase, and its deliverables and cost. You decide whether to go ahead.' },
]

export default function ContactPage() {
  return (
    <NightPage>
      <Intro title={<span className="block max-w-[14ch]">Tell us what isn’t working</span>}>
        <p>You don’t need a brief. A few honest sentences about how the work happens today are enough to start.</p>
        {channel !== 'preview' && contactEmail && <p>Prefer email? Write to <a href={`mailto:${contactEmail}`} className="textlink text-ink">{contactEmail}</a>.</p>}
      </Intro>
      <section className="border-t border-line" aria-label="Inquiry form">
        <div className="shell pb-24 pt-12 lg:pb-32 lg:pt-16">
          <Suspense fallback={<EnquiryForm />}><EnquiryFormFromUrl /></Suspense>
        </div>
      </section>
      <Section titled="next-title" deck>
        <h2 id="next-title" className="text-plate">What happens next</h2>
        <ol className="mt-12 lg:mt-16">
          {next.map((step) => (
            <li key={step.title} className="grid gap-x-8 gap-y-3 border-t border-line py-8 lg:grid-cols-12 lg:py-10">
              <h3 className="text-title lg:col-span-6">{step.title}</h3>
              <p className="max-w-[46ch] text-lead text-soft lg:col-span-6 lg:pt-1.5">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </NightPage>
  )
}
