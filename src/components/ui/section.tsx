import clsx from 'clsx'
import type { ReactNode } from 'react'

/** The dark page. Everything inside, shared components included, takes its colours from `night` in globals.css. */
export function NightPage({ children }: { children: ReactNode }) {
  return <div className="page-night night">{children}</div>
}

/** One band of a page, ruled off from the one above. `titled` is the id of its heading. */
export function Section({ id, titled, deck, day, className, children }: { id?: string; titled?: string; /** A slightly raised ground. */ deck?: boolean; /** Warm white, for a pause between dark sections. */ day?: boolean; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={titled} className={clsx(day ? 'day' : 'border-t border-line', deck && 'bg-paper', className)}>
      <div className="shell pb-24 pt-20 lg:pb-32 lg:pt-28">{children}</div>
    </section>
  )
}

/** A large heading with an optional short text set against its last line. */
export function SectionHead({ id, title, children, className }: { id: string; title: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={clsx('lg:grid lg:grid-cols-12 lg:gap-x-8', className)}>
      <h2 id={id} className={clsx('text-plate', children ? 'lg:col-span-7' : 'lg:col-span-10')}>{title}</h2>
      {children && <div className="mt-6 max-w-[44ch] text-lead text-soft lg:col-span-5 lg:mt-0 lg:self-end">{children}</div>}
    </div>
  )
}
