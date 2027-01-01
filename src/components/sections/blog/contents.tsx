'use client'

import clsx from 'clsx'
import { useEffect, useState } from 'react'

/** The parts of an article, beside it on wide screens. An orange square marks the one being read. */
export function Contents({ items }: { items: { id: string; heading: string }[] }) {
  const [now, setNow] = useState<string>()

  useEffect(() => {
    const heads = items.flatMap(({ id }) => document.getElementById(id) ?? [])
    /* The last heading above the upper third of the window is the part being read. */
    const look = () => setNow(heads.findLast((head) => head.getBoundingClientRect().top < window.innerHeight / 3)?.id)
    look()
    window.addEventListener('scroll', look, { passive: true })
    window.addEventListener('resize', look)
    return () => {
      window.removeEventListener('scroll', look)
      window.removeEventListener('resize', look)
    }
  }, [items])

  return (
    <nav aria-labelledby="contents-title" className="sticky top-28 hidden max-h-[calc(100svh-8rem)] self-start overflow-y-auto lg:block">
      <p id="contents-title" className="mb-3 text-[0.9375rem] text-soft">In this article</p>
      <ol>
        {items.map(({ id, heading }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={now === id ? 'location' : undefined} className={clsx('flex gap-3 py-1.5 text-[0.9375rem] leading-snug transition-colors hover:text-ink', now === id ? 'text-ink' : 'text-soft')}>
              <span aria-hidden="true" className={clsx('mt-1.5 size-2 shrink-0 transition-colors', now === id ? 'bg-fox' : 'bg-line')} />
              {heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
