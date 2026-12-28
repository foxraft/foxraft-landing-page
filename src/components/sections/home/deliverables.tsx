import { Logo } from '@/components/brand/logo'
import { Section } from '@/components/ui/section'
import { Sim } from '@/components/ui/sim'
import { deliverables } from '@/data/deliverables'
import { DeliverableViewer } from './deliverable-viewer'

/** What the client receives: what two documents contain, and a sample of each to read in full. */
export function Deliverables() {
  return (
    <Section id="deliverables" titled="deliverables-title" day>
      <div className="grid gap-x-8 gap-y-5 lg:grid-cols-12 lg:items-end">
        <h2 id="deliverables-title" className="text-plate lg:col-span-8"><span className="block text-soft">Not just progress.</span> <span className="block">Tangible deliverables.</span></h2>
        <div className="lg:col-span-4">
          <p className="max-w-[34ch] text-lead text-soft">Each phase leaves you with something you can open, question and act on.</p>
          <Sim className="mt-4">Samples with fictional content</Sim>
        </div>
      </div>
      <div className="mt-10 grid gap-y-14 md:mt-16 md:grid-cols-2">
        {deliverables.map((doc) => (
          <article key={doc.id} className="group relative flex flex-col items-start">
            {/* The sheet stands in a tray, and comes up a little when someone reaches for it. */}
            <div aria-hidden="true" className="h-64 w-full overflow-hidden bg-paper px-6 pt-6 md:h-80 md:px-8 md:pt-8 lg:h-96 lg:px-14 lg:pt-12">
              <div className="h-[34rem] border border-line bg-white px-6 pt-6 transition-transform duration-500 ease-out group-hover:-translate-y-2 lg:px-9 lg:pt-8">
                <Logo className="h-5 w-auto" />
                <p className="mt-7 border-b-2 border-ink pb-4 text-head font-medium">{doc.name}</p>
                <ol>
                  {doc.pages.flat().map(({ title }, i) => <li key={title} className="grid grid-cols-[2rem_1fr] border-b border-line py-2.5 text-[0.9375rem]"><span className="tabular-nums text-soft">{i + 1}</span>{title}</li>)}
                </ol>
              </div>
            </div>
            <h3 className="mt-6 text-head">{doc.name}</h3>
            <p className="mb-5 mt-1.5 text-[1.0625rem] leading-relaxed text-soft md:pr-8">{doc.purpose}</p>
            <DeliverableViewer doc={doc} className="mt-auto after:absolute after:inset-0" />
          </article>
        ))}
      </div>
    </Section>
  )
}
