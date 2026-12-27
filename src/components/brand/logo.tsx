import clsx from 'clsx'

const HEAD = 'M0 0l30.9 23.6h38.2L100 0v29.1L50 85.4 0 29.1z'
const LEGS = 'M-1.8 112.7 50 29.2 101.8 112.7H77.3L50 69.1 22.7 112.7z'

/** The Foxraft wordmark, the same shapes as brand/foxraft-logo-black.svg. */
export function Logo({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 -160 569.6 160" className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <g fill="none" stroke="currentColor" strokeWidth="20">
        <path d="M15 0V-115A35 35 0 0 1 50-150H60M0-90H52" />
        <circle cx="116" cy="-50" r="40" />
        <path d="M291.6 0V-50A40 40 0 0 1 331.6-90H341.6" />
        <circle cx="397.6" cy="-50" r="40" />
        <path d="M437.6-100V0" />
        <path d="M468.6 0V-115A35 35 0 0 1 503.6-150H513.6M453.6-90H569.6M539.6-130V0" />
      </g>
      <g className="logo-x" transform="translate(173.8 -112.7)">
        <path fill="currentColor" d={LEGS} />
        <path className="logo-head fill-fox" d={HEAD} />
      </g>
    </svg>
  )
}

/** The x from the logo: fox head over two legs. */
export function FoxMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-1.8 0 103.6 112.7" className={className} aria-hidden="true">
      <path fill="currentColor" d={LEGS} />
      <path className="fill-fox" d={HEAD} />
    </svg>
  )
}

/** The head alone. On this site it means one thing: a result, delivered. */
export function FoxHead({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 85.4" className={clsx('shrink-0', className ?? 'fill-fox')} aria-hidden="true">
      <path d={HEAD} />
    </svg>
  )
}

export { HEAD as FOX_HEAD_PATH, LEGS as FOX_LEGS_PATH }
