import clsx from 'clsx'
import { Pointer } from 'lucide-react'
import type { ReactNode } from 'react'

/** Says a drawing can be used, and how. The verb is always "Select", which is true for a mouse, a finger and a keyboard. */
export function Hint({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={clsx('flex items-start gap-3 font-medium text-ink', className)}>
      <Pointer size={20} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0 text-fox" />
      <span>{children}</span>
    </p>
  )
}
