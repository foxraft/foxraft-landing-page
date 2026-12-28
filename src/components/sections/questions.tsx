import Link from 'next/link'
import { Accordion } from '@/components/ui/accordion'
import { faqs } from '@/data/engagement'

export function Questions() {
  return (
    <section id="questions" className="border-t border-line">
      <div className="shell band grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-title">Fair questions</h2>
          <p className="mt-5 text-lead text-soft">
            Still wondering about something? <Link href="/contact" className="textlink whitespace-nowrap text-ink">Start a conversation</Link>
          </p>
        </div>
        <div className="lg:col-span-8"><Accordion items={faqs} /></div>
      </div>
    </section>
  )
}
