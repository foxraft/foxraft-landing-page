import Link from 'next/link'
import { Accordion } from '@/components/ui/accordion'
import { faqs } from '@/data/process'
import type { Faq } from '@/types'

export function Questions({ items = faqs, title = 'Fair questions' }: { items?: Faq[]; title?: string }) {
  return (
    <section id="questions" className="border-t border-line">
      <div className="shell band grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-title">{title}</h2>
          <p className="mt-5 text-lead text-soft">
            Still wondering about something? <Link href="/contact" className="textlink text-ink">Ask us directly</Link>
          </p>
        </div>
        <div className="lg:col-span-8"><Accordion items={items} /></div>
      </div>
    </section>
  )
}
