'use client'

import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'
import { flushSync } from 'react-dom'
import { Hint } from '@/components/ui/hint'
import { sources, type SourceId } from '@/data/northstar'
import { Finding, type Search } from './span-finding'
import { dependents, isSource, itemById, label, nameOf, placeOf, type ItemId, type NodeId, type ThingId, type Trace } from './span-model'
import { Facts, Heading, Links, Neighbours, Signal, State, type Pick } from './span-parts'
import { centre, Plant } from './span-plant'

/** The order that keeps the pump's sources next to it on the cable. */
const order: SourceId[] = ['sensors', 'maintenance', 'email', 'schedule', 'erp', 'procurement']

/** Two short rows of labels at 375px. */
const labels: ItemId[] = ['p207', 'line2', 'line1', 'order', 'bk44', 'rig']

/** Makes a change without moving what was pressed, when something above it opens or closes. */
function steady(pressed: Element, change: () => void) {
  const before = pressed.getBoundingClientRect().top
  flushSync(change)
  window.scrollBy({ top: pressed.getBoundingClientRect().top - before, behavior: 'instant' })
}

/**
 * For a phone: the equipment at the top, and one cable from it down through the six sources.
 * Those that feed it are lit, with what they say about it, and each opens in place.
 */
export function SpanNarrow({ now, thing, open, onPick, search, fresh, className }: { now: Trace; /** The equipment or place in the window. */ thing: ThingId; /** The source the visitor opened. */ open: NodeId; onPick: Pick; search: Search; /** Nothing has been selected yet. */ fresh: boolean; className?: string }) {
  const root = useRef<HTMLDivElement>(null)
  const place = placeOf(thing)
  // An open source may describe something else in the plant. Then the cable to this thing stays dark.
  const joined = now.at === thing || (place?.items ?? [thing as ItemId]).some((id) => now.ends.includes(id))
  const last = joined ? Math.max(...now.sources.map((id) => order.indexOf(id))) : -1
  const feeds = place ? [] : dependents(thing as ItemId)

  // A link can lead to something off screen, so the page and the focus go with it.
  const go: Pick = (id) => {
    flushSync(() => onPick(id))
    const target = root.current?.querySelector<HTMLElement>(isSource(id) ? `[data-row="${id}"]` : '[data-window]')
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: isSource(id) ? 'start' : 'nearest' })
  }

  return (
    <div ref={root} className={className}>
      <div className="p-4">
        <Hint className="text-[0.9375rem]">Select equipment, then a source.</Hint>
        <div role="group" aria-label="Equipment" className="mt-4 flex flex-wrap gap-2">
          {labels.map(itemById).map((item) => (
            <button key={item.id} type="button" aria-pressed={thing === item.id} onClick={() => onPick(item.id)} className="chip flex min-h-11 items-center gap-2 px-2.5 text-[0.9375rem]">
              {item.signal && <Signal />}{label(item)}
            </button>
          ))}
        </div>
      </div>

      <div data-window tabIndex={-1} className="scroll-mt-20 overflow-hidden border-t border-line focus-visible:-outline-offset-2">
        {/* Never narrower than its own units, so the cable always leaves 24px from the edge and meets the one below. */}
        <svg viewBox="0 0 336 216" preserveAspectRatio="xMinYMid meet" className="block h-[13.5rem] w-[max(100%,21rem)] overflow-visible" aria-hidden="true">
          <g className="transition-transform duration-500 ease-out" style={{ transform: centre(thing, 182, 96, place ? 0.8 : 1.3) }}><Plant now={now} onPick={onPick} /></g>
          <g fill="none">
            <path d="M24 216V190L176 114" className={joined ? 'stroke-fox' : 'stroke-edge'} strokeWidth={joined ? 1.75 : 1} />
            {joined && <path d="M24 216V190L176 114" pathLength="100" className="pulse stroke-ink motion-reduce:hidden" strokeWidth="2.5" />}
            <circle cx="176" cy="114" r="4" className={clsx('stroke-ground', joined ? 'fill-fox' : 'fill-edge')} strokeWidth="1.5" />
          </g>
        </svg>
      </div>

      <div className="relative min-h-[13.5rem] pb-6 pl-12 pr-4 pt-2">
        <Cable lit={joined} className="inset-y-0" />
        <Heading id={thing} onPick={onPick} />
        {feeds.length > 0 && <p className="mt-1 text-[0.9375rem] leading-normal text-soft">Feeds {feeds.map(nameOf).join(' and ')}.</p>}
        <State id={thing} className="mt-3" />
        {place && <div className="mt-4"><Links label="In this place" ids={place.items} onPick={onPick} /></div>}
      </div>

      <ul aria-label="Sources">
        {order.map((id, i) => {
          const source = sources.find((entry) => entry.id === id)!
          const lit = now.sources.includes(id)
          const opened = open === id
          const fact = place ? undefined : itemById(thing as ItemId).facts.find((entry) => entry.source === id)
          return (
            <li key={id} className="relative pb-2 pl-12 pr-4">
              <Cable lit={i <= last} className="top-0 h-7" />
              {i < order.length - 1 && <Cable lit={i < last} className="bottom-0 top-7" />}
              <span aria-hidden="true" className={clsx('absolute left-6 top-7 w-6 transition-colors duration-300', lit && joined ? 'h-0.5 bg-fox' : 'h-px bg-edge/60')} />
              <button type="button" data-row={id} aria-expanded={opened} onClick={(event) => steady(event.currentTarget, () => onPick(opened ? thing : id))} className={clsx('chip relative flex min-h-14 w-full scroll-mt-20 items-center justify-between gap-3 px-3 py-2 text-left', lit ? 'border-fox' : 'border-line text-soft', fresh && i === 0 && 'nudge')} data-on={now.at === id}>
                <span>
                  <span className="flex items-center gap-2 text-[0.9375rem]">{source.signal && <Signal />}{source.name}</span>
                  <span className="mt-0.5 block text-sm font-normal text-soft">{fact ? `${fact.label}: ${fact.value}` : source.type}</span>
                </span>
                <ChevronDown size={18} aria-hidden="true" className={clsx('shrink-0 text-soft transition-transform duration-300', opened && 'rotate-180')} />
              </button>
              {opened && (
                <div className="space-y-4 border-x border-b border-line px-3 py-4">
                  <p className="text-[0.9375rem] leading-normal">{source.finding}</p>
                  <State id={id} />
                  <Facts id={id} onPick={go} />
                  <Neighbours id={id} onPick={go} />
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="mt-4 border-t border-line"><Finding down search={{ ...search, find: (pressed) => steady(pressed, () => search.find(pressed)) }} at={now.at} onPick={go} /></div>
    </div>
  )
}

function Cable({ lit, className }: { lit: boolean; className: string }) {
  return <span aria-hidden="true" className={clsx('absolute left-6 -translate-x-1/2 transition-colors duration-300', lit ? 'w-0.5 bg-fox' : 'w-px bg-edge/60', className)} />
}
