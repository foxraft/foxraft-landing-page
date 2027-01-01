'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

const button = 'grid size-12 place-items-center rounded-md text-ink ring-1 ring-inset ring-edge transition hover:ring-ink active:scale-[0.97] aria-disabled:cursor-default aria-disabled:text-soft aria-disabled:opacity-40 aria-disabled:hover:ring-edge'

/** A row of cards that runs off both edges of the screen, with a heading and two arrows. `children` are `<li>`s with a fixed width, `shrink-0 snap-start`. Swiping, scrolling and the keyboard work too. */
export function CardRow({ name, below, heading, children }: { /** What the cards are, for the arrows: “Previous industries”. */ name: string; /** Put the heading under the cards. */ below?: boolean; heading: ReactNode; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const look = () => {
    // A last resize or scroll can arrive while the page is being left.
    if (!row.current) return
    const { scrollLeft, clientWidth, scrollWidth } = row.current
    const next = { start: scrollLeft < 8, end: scrollLeft + clientWidth > scrollWidth - 8 }
    setEdge((now) => (now.start === next.start && now.end === next.end ? now : next))
  }
  useEffect(() => {
    const watcher = new ResizeObserver(look)
    watcher.observe(row.current!)
    return () => watcher.disconnect()
  }, [])
  // As many cards as fit on the screen, but always at least one.
  const move = (way: 1 | -1) => {
    const list = row.current!
    const [first, second] = list.children
    const card = second!.getBoundingClientRect().left - first!.getBoundingClientRect().left
    list.scrollBy({ left: way * card * Math.max(1, Math.floor(list.clientWidth / card) - 1), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const head = (
    <div className="shell flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
      <div>{heading}</div>
      {/* `aria-disabled` and not `disabled`, so the keyboard keeps its place at either end. */}
      <div className="flex gap-2">
        <button type="button" aria-label={`Previous ${name}`} aria-disabled={edge.start} onClick={() => !edge.start && move(-1)} className={button}><ArrowLeft size={20} aria-hidden="true" /></button>
        <button type="button" aria-label={`Next ${name}`} aria-disabled={edge.end} onClick={() => !edge.end && move(1)} className={button}><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
    </div>
  )
  return (
    <div className="space-y-10 lg:space-y-14">
      {!below && head}
      <ul ref={row} onScroll={look} tabIndex={0} aria-label={name} className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain py-1 [--side:max(clamp(1.25rem,4vw,3rem),calc(50%-39rem))] [padding-inline:var(--side)] [scroll-padding-inline:var(--side)] [scrollbar-width:none] focus-visible:-outline-offset-2">{children}</ul>
      {below && head}
    </div>
  )
}
