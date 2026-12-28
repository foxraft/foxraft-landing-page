'use client'

import clsx from 'clsx'
import { useRef } from 'react'
import { flushSync } from 'react-dom'
import { Hint } from '@/components/ui/hint'
import { Finding, type Search } from './span-finding'
import { items, label, placeOf, places, sourceById, type ItemId, type NodeId, type PlaceId, type Trace } from './span-model'
import { Facts, Heading, Neighbours, Signal, State, type Pick } from './span-parts'
import { Cables, Plant, ports, TALL, WIDE } from './span-plant'

/** Where each label sits on the drawing. Labels keep clear of the cables, which land on the tops of things. A leader ties a label to anything it doesn't touch. */
const labels: Record<ItemId, { x: number; y: number; leader?: string }> = {
  p207: { x: 284, y: 299 }, bk44: { x: 54, y: 340 }, order: { x: 482, y: 341 }, rig: { x: 668, y: 226 },
  line1: { x: 204, y: 84, leader: 'M204 84H278L300 95' }, line2: { x: 168, y: 147, leader: 'M168 147H231' },
}
/** Names painted on the floor: where they start, and which way they run. */
const floor: Record<PlaceId, { x: number; y: number; up?: boolean }> = { plant: { x: 384, y: 252 }, stores: { x: 38, y: 262 }, test: { x: 563, y: 348, up: true } }

const pct = (value: number, of: number) => `${Math.round((value / of) * 10000) / 100}%`

export function SpanWide({ now, onPick, search, fresh, className }: { now: Trace; onPick: Pick; search: Search; /** Nothing has been selected yet. */ fresh: boolean; className?: string }) {
  return (
    <div className={clsx('@[54rem]:grid-cols-[minmax(0,1fr)_17rem] @[72rem]:grid-cols-[minmax(0,1fr)_20rem]', className)}>
      <div className="px-2 @[42rem]:px-4">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-0.5 pt-2.5">
          <Hint className="text-[0.9375rem]">Select a source or any equipment.</Hint>
          <Key />
        </div>
        <div className="mx-auto max-w-[46rem]">
          <ul className="grid grid-cols-6 pt-2.5" aria-label="Sources">
            {ports.map((id) => {
              const source = sourceById(id)
              const on = now.at === id
              const lit = now.sources.includes(id)
              const [first, second] = source.name.split(' ')
              return (
                <li key={id} className="px-0.5">
                  <button type="button" aria-pressed={on} onClick={() => onPick(id)} className={clsx('chip relative block w-full px-1.5 py-1.5 text-left text-sm tracking-[-0.01em]', !on && (lit ? 'border-fox' : 'text-soft'), fresh && id === 'maintenance' && 'nudge')}>
                    <span className="block">{first}</span>{' '}
                    <span className="flex items-center justify-between gap-1">{second}{source.signal && <Signal />}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="@container relative">
            <svg viewBox={`0 0 ${WIDE} ${TALL}`} className="block w-full" aria-hidden="true">
              <Plant now={now} onPick={onPick} />
              <Cables now={now} still={fresh} />
              {items.map(({ id }) => labels[id].leader && <path key={id} d={labels[id].leader} fill="none" className="stroke-edge" />)}
            </svg>
            {places.map(({ id, name }) => {
              const { x, y, up } = floor[id]
              return (
                <button key={id} type="button" aria-pressed={now.at === id} onClick={() => onPick(id)} style={{ left: pct(x, WIDE), top: pct(y, TALL), transform: `matrix(1, ${up ? -0.5 : 0.5}, ${up ? 1 : -1}, 0.5, 0, 0)` }} className="chip absolute origin-top-left whitespace-nowrap bg-transparent px-[0.4em] text-[max(0.875rem,2.2cqw)] leading-[1.35] pointer-coarse:before:absolute pointer-coarse:before:-inset-3">
                  {id === 'plant' ? name.split(' ').map((word) => <span key={word} className="block">{word}</span>) : name}
                </button>
              )
            })}
            {items.map((item) => {
              const { id, signal } = item
              const { x, y } = labels[id]
              const on = now.at === id
              return (
                <button key={id} type="button" aria-pressed={on} onClick={() => onPick(id)} style={{ left: pct(x, WIDE), top: pct(y, TALL) }} className={clsx('chip absolute flex min-h-8 -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap px-2.5 py-1 text-sm pointer-coarse:min-h-11', !on && (now.ends.includes(id) ? 'border-fox' : now.items.includes(id) ? 'border-ink' : 'text-soft'))}>
                  {signal && <Signal />}{label(item)}
                </button>
              )
            })}
          </div>
        </div>
      </div>
      <Details id={now.at} onPick={onPick} />
      <div className="border-t border-line"><Finding search={search} at={now.at} onPick={onPick} /></div>
    </div>
  )
}

/** What the marks in the drawing mean. */
function Key() {
  return (
    <ul aria-label="Key" className="flex items-center gap-x-4 text-sm text-soft">
      <li className="flex items-center gap-2"><span aria-hidden="true" className="size-2 bg-fox" />Failure signal</li>
      <li className="flex items-center gap-2"><span aria-hidden="true" className="h-0.5 w-4 bg-fox" />Data</li>
      <li className="flex items-center gap-2"><svg viewBox="0 0 20 10" className="w-5 stroke-ink" fill="none" strokeWidth="1.75" aria-hidden="true"><path d="M0 5H18" strokeDasharray="4 2.5" /><path d="M14.5 1.5 18 5 14.5 8.5" /></svg>Feeds</li>
    </ul>
  )
}

function Details({ id, onPick }: { id: NodeId; onPick: Pick }) {
  const panel = useRef<HTMLElement>(null)
  // The link that was pressed goes away with the old selection, so the focus moves to the panel instead of getting lost.
  const go: Pick = (next) => {
    flushSync(() => onPick(next))
    panel.current?.focus({ preventScroll: true })
  }
  return (
    <section ref={panel} tabIndex={-1} aria-label="Selected" className="border-line p-4 focus-visible:-outline-offset-2 @max-[54rem]:grid @max-[54rem]:min-h-[20.5rem] @max-[54rem]:grid-cols-[1.25fr_1.1fr_1fr] @max-[54rem]:gap-x-6 pointer-coarse:@max-[54rem]:min-h-[22.5rem] @max-[54rem]:border-t @[54rem]:row-span-2 @[54rem]:border-l">
      <div>
        <Heading id={id} onPick={go} />
        <State id={id} className="mt-4" />
      </div>
      <Facts id={id} onPick={go} className="@[54rem]:mt-4" />
      <div className={clsx('space-y-4 @[54rem]:mt-4', placeOf(id) && '@max-[54rem]:col-span-2')}><Neighbours id={id} onPick={go} /></div>
    </section>
  )
}
