import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Accordion } from '@/components/ui/accordion'
import { homeFaqs } from '@/data/engagement'

/**
 * The end of the homepage: a question for the visitor, four of theirs, and one way on. The last button is drawn at the
 * scale of the wordmark that follows it in the footer, on the same two edges: pale letters and one orange shape.
 */
export function QuestionsContact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="shell pb-10 pt-20 lg:pb-8 lg:pt-28">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="contact-title" className="max-w-[9em] text-plate [text-wrap:wrap]">Have a complex problem worth solving?</h2>
            <p className="mt-6 max-w-[34ch] text-lead text-soft lg:mt-8">Tell us how your organization works today and what you’d like to be different.</p>
          </div>
          <div className="lg:col-span-6"><Accordion items={homeFaqs} /></div>
        </div>

        <Link href="/contact" className="group relative mt-14 flex items-stretch overflow-hidden rounded-[2px] bg-white lg:mt-24">
          {/* The orange end of the button slides out to cover all of it. */}
          <span aria-hidden="true" className="absolute inset-0 translate-x-[calc(100%-4rem)] bg-fox transition-transform duration-500 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 group-active:translate-x-0 sm:translate-x-[calc(100%-8rem)] lg:translate-x-[calc(100%-11rem)]" />
          <span className="relative grow py-7 pl-5 pr-4 text-plate font-medium transition-colors delay-75 duration-200 group-hover:text-coal group-focus-visible:text-coal group-active:text-coal max-[374px]:text-title sm:pl-8 sm:text-display lg:py-10 lg:pl-10">Start a conversation</span>
          <span className="relative grid w-16 shrink-0 place-items-center text-coal sm:w-32 lg:w-44">
            <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-9 transition-transform duration-500 ease-out group-hover:translate-x-1.5 sm:size-12 lg:size-16" />
          </span>
        </Link>
      </div>
    </section>
  )
}
