import type { ReactNode } from 'react'

export function PageHero({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section className="shell pb-12 pt-14 lg:pb-16 lg:pt-24">
      <h1 className="max-w-[22ch] text-title">{title}</h1>
      <div className="mt-6 max-w-[56ch] text-lead text-soft">{children}</div>
    </section>
  )
}
