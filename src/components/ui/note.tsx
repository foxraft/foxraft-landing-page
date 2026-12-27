import clsx from 'clsx'
import type { ReactNode } from 'react'
import type { StatusId } from '@/data/status'
import { Status } from './status'

/** Marks figures and scenarios that are made up. Always sits next to them, with a status when it's about something Foxraft offers. */
export function Note({ children, status, className }: { children: ReactNode; status?: StatusId; className?: string }) {
  return (
    <div className={clsx('text-sm text-soft', className)}>
      {status && <Status id={status} className="mb-2" />}
      <p>{children}</p>
    </div>
  )
}

export function Tag({ children, look = 'plain', className }: { children: ReactNode; look?: 'plain' | 'fox' | 'ink'; className?: string }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm px-2 py-1 text-[0.8125rem] font-medium leading-none',
        look === 'plain' && 'bg-white ring-1 ring-inset ring-ink/15',
        look === 'fox' && 'bg-fox',
        look === 'ink' && 'bg-ink text-white',
        className,
      )}
    >
      {children}
    </span>
  )
}
