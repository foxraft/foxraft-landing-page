import type { Faq } from '@/types'

/** Native disclosure, so answers open without scripts, and search engines and Ctrl+F can reach them. Opening one closes the last. */
export function Accordion({ items }: { items: Faq[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item, index) => (
        <details
          key={item.question}
          name="questions"
          open={index === 0}
          // The height eases where the browser can animate to a natural height. Elsewhere the answer is simply there.
          className="group border-b border-line [interpolate-size:allow-keywords] [&::details-content]:overflow-clip [&::details-content]:[block-size:0] [&::details-content]:[transition:block-size_350ms_var(--ease-out),content-visibility_350ms_allow-discrete] open:[&::details-content]:[block-size:auto]"
        >
          <summary className="flex min-h-16 items-center justify-between gap-6 py-5 text-left text-sub font-medium decoration-fox decoration-2 underline-offset-[6px] hover:underline [&::-webkit-details-marker]:hidden">
            <h3>{item.question}</h3>
            {/* A plus that folds into a minus. */}
            <span aria-hidden="true" className="relative mr-1 size-5 shrink-0">
              <span className="absolute inset-x-0 top-[9px] h-0.5 bg-ink transition-colors duration-300 group-open:bg-fox" />
              <span className="absolute inset-x-0 top-[9px] h-0.5 rotate-90 bg-ink transition-[rotate,background-color] duration-300 ease-out group-open:rotate-0 group-open:bg-fox" />
            </span>
          </summary>
          <p className="max-w-[60ch] pb-8 text-[1.0625rem] leading-relaxed text-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}
