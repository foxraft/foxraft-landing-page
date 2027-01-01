import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Sim } from '@/components/ui/sim'

/** A mock screen made of real text. It always says that what's on it is made up. */
export function Screen({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={clsx('night flex h-full flex-col overflow-hidden rounded-xl', className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-5 py-3.5">
        <p className="text-[0.9375rem] font-medium">{title}</p>
        <Sim>Sample data</Sim>
      </div>
      <div className="flex grow flex-col p-5 lg:p-7">{children}</div>
    </div>
  )
}

/** A thin bar for a share of 100. The number is always written next to it. */
export function Meter({ value, fox }: { value: number; fox?: boolean }) {
  return <span aria-hidden="true" className="block h-2 overflow-hidden rounded-sm bg-white"><span className={clsx('block h-full', fox ? 'bg-fox' : 'bg-ink')} style={{ width: `${value}%` }} /></span>
}
