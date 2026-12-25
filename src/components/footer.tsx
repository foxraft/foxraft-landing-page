import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Link } from '@/lib/router'
import { Mark } from './mark'
import { Wrap } from './section'

const links = [
  ['/services.html', 'Services'],
  ['/products.html', 'Products'],
  ['/tools.html', 'Tools'],
  ['/contact.html', 'Start a job'],
] as const

/** The logo at full width. Its x turns into the fox as you reach it. */
function BigLogo() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { amount: 0.7 })
  return (
    <div ref={ref} className="relative" role="img" aria-label="foxraft">
      <svg viewBox="-4 -164 577.6 168" className="block w-full" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="20">
          <path d="M15 0V-115A35 35 0 0 1 50-150H60M0-90H52" />
          <circle cx="116" cy="-50" r="40" />
          <path d="M291.6 0V-50A40 40 0 0 1 331.6-90H341.6" />
          <circle cx="397.6" cy="-50" r="40" />
          <path d="M437.6-100V0" />
          <path d="M468.6 0V-115A35 35 0 0 1 503.6-150H513.6M453.6-90H569.6M539.6-130V0" />
        </g>
      </svg>
      <Mark done={seen} className="!absolute top-[30.54%] left-[30.47%] w-[17.94%] [&>i]:!duration-700" />
    </div>
  )
}

export function Footer() {
  return (
    <footer data-tone="black" className="bg-bg pt-section text-fg">
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8 pb-12">
          <p className="max-w-[17em] text-head font-semibold">Name the work. Agree what done means. Pay for what passes.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-lead">
            {links.map(([href, label]) => <Link key={href} href={href} className="link pb-0.5">{label}</Link>)}
          </nav>
        </div>
        <BigLogo />
        <p className="py-8 text-small text-soft">© foxraft. Work and data shown on this site are made up, to explain how it works.</p>
      </Wrap>
    </footer>
  )
}
