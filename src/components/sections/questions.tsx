import { Accordion } from '@/components/ui/accordion'
import { faqs } from '@/data/engagement'

/** The questions, as a section of the documentation. */
export function Questions() {
  return (
    <section id="questions" aria-labelledby="questions-title" className="border-t border-line py-14 lg:py-20">
      <h2 id="questions-title" className="mb-8 text-title font-normal">Questions</h2>
      <Accordion items={faqs} />
    </section>
  )
}
