import { CalendarDays } from 'lucide-react'
import Link from 'next/link'
import { PlainHero } from '@/components/kit/hero'
import { Gathering } from '@/components/sections/company/gathering'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Events',
  description: 'Foxraft has no events scheduled yet. See the formats we’d like to run and suggest the first one.',
  path: '/events',
})

export default function EventsPage() {
  return (
    <Page>
      <PlainHero title="Events" text="Small gatherings for people who have to make AI work on a Monday morning." />

      <section aria-labelledby="next-title" className="shell pb-16 lg:pb-24">
        <div className="grid overflow-hidden rounded-xl bg-paper lg:min-h-[28rem] lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col p-7 lg:p-10">
            <span className="grid size-16 place-items-center rounded-md bg-white"><CalendarDays size={28} strokeWidth={1.75} aria-hidden="true" /></span>
            <p className="mt-10 text-[0.9375rem] text-soft lg:mt-auto">Coming up</p>
            <h2 id="next-title" className="mt-3 text-title font-normal">Nothing scheduled yet</h2>
            <p className="mt-4 text-lead text-soft">The calendar is open. New dates will show up here first, and on the <Link href="/blog" className="textlink text-ink">blog</Link>.</p>
          </div>
          <OpenCalendar />
        </div>
      </section>

      <section aria-label="Suggest an event" className="shell pb-20 lg:pb-28"><Gathering /></section>
    </Page>
  )
}

/** Five empty weeks, with one day held open. */
function OpenCalendar() {
  return (
    <svg viewBox="0 0 700 420" preserveAspectRatio="xMidYMid slice" fill="none" className="size-full max-lg:aspect-[5/3]" aria-hidden="true">
      {Array.from({ length: 35 }, (_, i) => {
        const x = 20 + (i % 7) * 96
        const y = 20 + Math.floor(i / 7) * 78
        const open = i === 17
        return (
          <g key={i}>
            <rect x={x} y={y} width="88" height="70" rx="6" className={open ? 'fill-fox' : 'fill-white'} />
            {open ? <path d={`M${x + 44} ${y + 23}v24M${x + 32} ${y + 35}h24`} strokeWidth="2" className="stroke-coal" /> : <path d={`M${x + 12} ${y + 14}h10`} strokeWidth="2" className="stroke-edge" />}
          </g>
        )
      })}
    </svg>
  )
}
