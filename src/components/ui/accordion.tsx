import { Plus } from 'lucide-react'
import type { Faq } from '@/types'

/** Native disclosure, so answers open without scripts, and search engines and Ctrl+F can reach them. Opening one closes the last. */
export function Accordion({ items }: { items: Faq[] }) {
  return (
    <div className="border-t border-ink/15">
      {items.map((item, index) => (
        <details key={item.question} name="questions" open={index === 0} className="group border-b border-ink/15">
          <summary className="flex items-center justify-between gap-6 py-5 text-left font-display text-sub font-medium [&::-webkit-details-marker]:hidden">
            <h3>{item.question}</h3>
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-paper ring-1 ring-inset ring-line transition-colors group-open:bg-fox group-open:text-coal group-open:ring-fox group-hover:ring-ink/40">
              <Plus size={18} aria-hidden="true" className="transition-transform duration-300 group-open:rotate-45" />
            </span>
          </summary>
          <p className="max-w-[62ch] pb-7 text-[1.0625rem] leading-relaxed text-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}
