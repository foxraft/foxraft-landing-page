import clsx from 'clsx'
import type { ReactNode } from 'react'

/** A small mark on anything made up: a company, a screen, a figure. */
export function Sim({ children = 'Illustrative simulation', className }: { children?: ReactNode; className?: string }) {
  return (
    <p className={clsx('inline-flex items-center gap-2 text-sm text-soft', className)}>
      <span aria-hidden="true" className="size-2 shrink-0 border border-current" />
      {children}
    </p>
  )
}
