import clsx from 'clsx'
import type { ReactNode } from 'react'

/** Eases content in as it scrolls into view. It's CSS only (`.reveal`), so the content is there even if no script or animation runs. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={clsx('reveal', className)}>{children}</div>
}
