import { Suspense } from 'react'
import { PageHero } from '@/components/layout/page-hero'
import { EnquiryForm, EnquiryFormFromUrl } from '@/components/sections/contact/enquiry-form'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Contact',
  description: 'Tell Foxraft about the problem you want solved and how you’d prefer to work together.',
  path: '/contact',
})

const next = [
  { title: 'We read it', text: 'A person does, and we’ll say so if it isn’t something we can help with.' },
  { title: 'We ask a few questions', text: 'A short call about how the work happens today and what it costs you.' },
  { title: 'You get a one-page plan', text: 'It covers the result, what counts as done and an indicative price.' },
]

export default function ContactPage() {
  return (
    <>
      <PageHero title="Tell us what isn’t working">
        <p>You don’t need a brief or a budget. A few honest sentences about the problem are enough to start.</p>
      </PageHero>
      <section className="shell pb-24 lg:pb-32">
        <Suspense fallback={<EnquiryForm />}><EnquiryFormFromUrl /></Suspense>
      </section>
      <section className="border-t border-line bg-paper">
        <div className="shell band">
          <h2 className="text-title">What happens next</h2>
          <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {next.map((step, index) => (
              <li key={step.title} className="border-t-2 border-ink pt-5 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-0">
                <h3 className="flex gap-2.5 text-head"><span className="tabular-nums text-mute">{index + 1}</span> {step.title}</h3>
                <p className="mt-3 max-w-[38ch] text-lead text-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
