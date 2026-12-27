import type { ReactNode } from 'react'

/** The opening of a dark page: one large statement, then the text and actions. The homepage has its own. */
export function Intro({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section className="shell pb-16 pt-14 lg:pb-24 lg:pt-[min(7rem,11vh)]">
      <h1 className="text-display">{title}</h1>
      <div className="mt-8 max-w-[54ch] space-y-7 text-lead text-soft lg:mt-10">{children}</div>
    </section>
  )
}
