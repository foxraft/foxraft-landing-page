import { Suspense } from 'react'
import { EnquiryForm, EnquiryFormFromUrl } from '@/components/sections/contact/enquiry-form'
import { PlainHero } from '@/components/kit/hero'
import { Features, Head } from '@/components/kit/sections'
import { Page } from '@/components/ui/section'
import { CalendarCheck, FileText, MessagesSquare } from 'lucide-react'
import { channel, contactEmail } from '@/lib/enquiry'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Contact us',
  description: 'Tell Foxraft which problem you’d like settled and how the work happens today.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <Page>
      <PlainHero left title="Let’s build it together" text="You don’t need a brief. A few honest sentences about how the work happens today are enough to start.">
        {channel !== 'preview' && contactEmail && <p className="mt-4 text-lead text-soft">Prefer email? Write to <a href={`mailto:${contactEmail}`} className="textlink text-ink">{contactEmail}</a>.</p>}
      </PlainHero>
      <section aria-label="Inquiry form" className="shell pb-16 lg:pb-24"><Suspense fallback={<EnquiryForm />}><EnquiryFormFromUrl /></Suspense></section>
      <section aria-labelledby="next-title" className="shell pb-20 lg:pb-28">
        <Head id="next-title" left title="What happens next" />
        <Features cards items={[
          { icon: MessagesSquare, title: 'We read it', text: 'A person does, and we’ll say so if it isn’t something we can help with.' },
          { icon: CalendarCheck, title: 'We talk it through', text: 'A short call about how the work happens today, the result you want and what we can deliver now.' },
          { icon: FileText, title: 'You get a written outline', text: 'It covers the result we’d agree on, the first phase, and its deliverables and cost. You decide whether to go ahead.' },
        ]} />
      </section>
    </Page>
  )
}
