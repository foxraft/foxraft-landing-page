import clsx from 'clsx'

/** A plain x while the work is open, the fox once it's done. */
export function Mark({ done = true, className }: { done?: boolean; className?: string }) {
  return (
    <span className={clsx('mark', className)} data-state={done ? 'fox' : 'x'} aria-hidden="true">
      <i />
      <i />
    </span>
  )
}

/** The foxraft logo, drawn exactly as the brand file has it. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="-4 -164 577.6 168" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="20">
        <path d="M15 0V-115A35 35 0 0 1 50-150H60M0-90H52" />
        <circle cx="116" cy="-50" r="40" />
        <path d="M291.6 0V-50A40 40 0 0 1 331.6-90H341.6" />
        <circle cx="397.6" cy="-50" r="40" />
        <path d="M437.6-100V0" />
        <path d="M468.6 0V-115A35 35 0 0 1 503.6-150H513.6M453.6-90H569.6M539.6-130V0" />
      </g>
      <g transform="translate(173.8 -112.7)">
        <path fill="currentColor" d="M-1.8 112.7 50 29.2 101.8 112.7H77.3L50 69.1 22.7 112.7z" />
        <path className="logo-head" fill="var(--head)" d="M0 0l30.9 23.6h38.2L100 0v29.1L50 85.4 0 29.1z" />
      </g>
    </svg>
  )
}
