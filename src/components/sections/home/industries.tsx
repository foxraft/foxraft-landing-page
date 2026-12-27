import Link from 'next/link'
import { Note } from '@/components/ui/note'
import { Section, SectionHead } from '@/components/ui/section'
import { applications, capabilities, partNames } from '@/data/platform'

/** A plain ledger. The six marks show which parts of the platform each case would lean on. */
export function Industries() {
  return (
    <Section id="applications" titled="industries-title">
      <SectionHead id="industries-title" title="Where it would go to work"><p>Six invented organizations with ordinary problems, and how the platform could be applied to each.</p></SectionHead>

      <ul className="mt-12 border-b border-line lg:mt-20">
        {applications.map((entry) => (
          <li key={entry.name} className="group grid gap-x-8 gap-y-5 border-t border-line py-8 transition-colors lg:grid-cols-12 lg:py-10 lg:hover:border-fox">
            <div className="lg:col-span-3">
              <h3 className="max-w-[16ch] text-head">{entry.name}</h3>
              <p className="mt-2 text-soft">{entry.who}</p>
            </div>
            <p className="max-w-[44ch] text-[1.0625rem] leading-relaxed text-soft lg:col-span-3">{entry.challenge}</p>
            <p className="max-w-[44ch] text-[1.0625rem] leading-relaxed lg:col-span-3">{entry.use}</p>
            <ul className="grid grid-cols-3 gap-x-4 gap-y-1.5 self-start text-[0.9375rem] max-lg:max-w-sm lg:col-span-3 lg:grid-cols-2 lg:justify-self-end lg:gap-x-6">
              {capabilities.filter(({ id }) => entry.parts.includes(id)).map(({ id }) => (
                <li key={id} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 shrink-0 bg-ash transition-colors duration-300 lg:group-hover:bg-fox" />
                  {partNames[id]}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-5">
        <Note className="max-w-[60ch] text-soft">Conceptual examples only. None of these is a customer, and nothing here has been deployed.</Note>
        <Link href="/industries" className="textlink hover:decoration-ink">See more by industry</Link>
      </div>
    </Section>
  )
}
