import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Sim } from '@/components/ui/sim'

/** The frame of a sample screen. The words in it are real text, and it always says that the data is made up. */
export function Screen({ name, className, children }: { name: string; className?: string; children: ReactNode }) {
  return (
    <div className={clsx('flex flex-col overflow-hidden rounded-lg bg-white ring-1 ring-inset ring-line', className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-4 py-3 sm:px-5">
        <p className="text-[0.9375rem] font-medium">{name}</p>
        <Sim>Sample data</Sim>
      </div>
      {children}
    </div>
  )
}

/** A short state, such as “Ready” or “Needs a person”. Orange is for the one that waits for somebody. */
export function Tag({ on, children }: { on?: boolean; children: ReactNode }) {
  return <span className={clsx('inline-block whitespace-nowrap rounded-sm px-2 py-0.5 text-sm', on ? 'bg-fox font-medium' : 'bg-paper text-ink')}>{children}</span>
}

/** A large title on the left and a few lines on the right, for the section under an opening. */
export function Split({ id, title, text }: { id: string; title: string; text: string }) {
  return (
    <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.15fr_1fr]">
      <h2 id={id} className="text-plate font-normal">{title}</h2>
      <p className="max-w-[50ch] text-lead text-soft">{text}</p>
    </div>
  )
}
