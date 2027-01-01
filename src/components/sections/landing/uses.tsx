import { ArrowRight, Boxes, FileText, HeartPulse, Landmark, Ship, ShieldCheck, Zap } from 'lucide-react'
import Link from 'next/link'
import { CardRow } from '@/components/kit/card-row'
import { Sim } from '@/components/ui/sim'

const uses = [
  { icon: FileText, field: 'Insurance', title: 'Turning a claim file into a decision someone can defend.', href: '/solutions/insurance' },
  { icon: HeartPulse, field: 'Healthcare', title: 'Giving a ward the whole picture before the morning round.', href: '/solutions/healthcare' },
  { icon: Landmark, field: 'Public sector', title: 'Checking every permit within a day of its arrival.', href: '/solutions/public-sector' },
  { icon: Ship, field: 'Logistics', title: 'Rerouting cargo the hour a port closes.', href: '/solutions/enterprise' },
  { icon: Boxes, field: 'Manufacturing', title: 'Seeing a pump fail before the line does.', href: '/solutions/enterprise' },
  { icon: ShieldCheck, field: 'National security', title: 'Joining scattered reports into one sourced brief.', href: '/solutions/national-security' },
  { icon: Zap, field: 'Energy', title: 'Planning a repair around wind, crew and parts.', href: '/solutions/enterprise' },
]

/** What the work could look like, in a row that runs off both edges of the screen. */
export function Uses() {
  return (
    <section aria-labelledby="uses-title" className="day overflow-clip pb-20 pt-4 lg:pb-28">
      <CardRow below name="examples" heading={<><h2 id="uses-title" className="text-title font-normal">Made for every industry.</h2><Sim className="mt-3">Sample uses, not customers</Sim></>}>
        {uses.map(({ icon: Icon, field, title, href }) => (
          <li key={title} className="w-[min(80vw,24rem)] shrink-0 snap-start">
            <Link href={href} className="group flex h-full min-h-88 flex-col rounded-xl bg-white p-6 lg:p-8">
              <span className="grid size-12 place-items-center rounded-md bg-paper"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></span>
              <span className="mt-auto text-balance pt-14 text-head font-medium">{title}</span>
              <span className="mt-8 flex items-center justify-between text-[0.9375rem] text-soft">{field}<ArrowRight size={20} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink" /></span>
            </Link>
          </li>
        ))}
      </CardRow>
    </section>
  )
}
