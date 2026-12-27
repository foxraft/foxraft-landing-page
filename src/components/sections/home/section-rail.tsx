'use client'

import clsx from 'clsx'
import { useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'

const stops = [
  { id: 'main', name: 'Top' },
  { id: 'platform', name: 'Platform' },
  { id: 'problem', name: 'The problem' },
  { id: 'capabilities', name: 'Capabilities' },
  { id: 'architecture', name: 'Architecture' },
  { id: 'deployment', name: 'Deployment' },
  { id: 'raas', name: 'Delivery' },
  { id: 'outcome', name: 'Define done' },
  { id: 'applications', name: 'Industries' },
]

/** Where you are on a long page, and a way to jump. Wide screens only; the menu lists the same sections on small ones. */
export function SectionRail() {
  const [at, setAt] = useState(0)
  const [over, setOver] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', () => {
    const line = window.innerHeight * 0.4
    const last = stops.findLastIndex(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < line)
    setAt(Math.max(0, last))
    // The closing section is light, so the rail steps aside.
    setOver((document.getElementById('closing-title')?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.75)
  })
  return (
    <nav aria-label="On this page" className={clsx('fixed right-1.5 top-1/2 z-20 hidden -translate-y-1/2 transition-opacity duration-300 lg:block', over && 'pointer-events-none invisible opacity-0')}>
      <ul>
        {stops.map(({ id, name }, i) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={i === at ? 'location' : undefined} className="group relative flex h-8 w-10 items-center justify-end pr-3">
              <span className="pointer-events-none absolute right-10 whitespace-nowrap border border-line bg-white px-2.5 py-1 text-sm font-medium opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{name}</span>
              <span aria-hidden="true" className={clsx('h-0.5 transition-all duration-300', i === at ? 'w-6 bg-fox' : 'w-3 bg-edge group-hover:w-5 group-hover:bg-ink')} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
