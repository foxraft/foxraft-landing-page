import type { ReactNode } from 'react'
import { FoxMark } from '@/components/brand/logo'

export function DemoFrame({ name, children, action }: { name: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border border-ink/15 bg-white shadow-lift">
      <div className="flex min-h-14 items-center justify-between gap-4 border-b border-line px-4 lg:px-5">
        <p className="flex items-center gap-2.5 font-medium"><FoxMark className="h-5 w-auto" />{name}</p>
        {action ?? <p className="text-sm text-soft">Concept demo, sample data</p>}
      </div>
      {children}
    </div>
  )
}
