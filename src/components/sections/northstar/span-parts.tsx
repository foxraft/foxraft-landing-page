'use client'

import clsx from 'clsx'
import type { ReactNode } from 'react'
import { describedBy, dependents, isSource, itemById, nameOf, placeOf, sourceById, suppliers, type Fact, type ItemId, type NodeId, type PlaceId } from './span-model'

export type Pick = (id: NodeId) => void

/** Marks a source or an item that carries a failure signal. */
export function Signal({ className }: { className?: string }) {
  return <><span aria-hidden="true" className={clsx('inline-block size-2 shrink-0 bg-fox', className)} /><span className="sr-only">Failure signal. </span></>
}

/** Other parts of the graph, as a short row to move along. */
export function Links({ label, ids, onPick, children }: { label: string; ids: NodeId[]; onPick: Pick; children?: ReactNode }) {
  if (!ids.length && !children) return null
  return (
    <div>
      <p className="text-sm text-soft">{label}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {ids.map((id) => <button key={id} type="button" onClick={() => onPick(id)} className="chip min-h-8 px-2.5 py-1 text-left text-sm pointer-coarse:min-h-11 pointer-coarse:px-3">{nameOf(id)}</button>)}
        {children}
      </div>
    </div>
  )
}

/** A word that leads somewhere else in the graph. */
const link = 'underline decoration-edge underline-offset-4 group-hover:decoration-fox hover:decoration-fox'

/** What a selection is, in one line above its name and one below it. */
export function describe(id: NodeId): { kind: string; line: string; state: string; signal: boolean; place?: PlaceId } {
  if (isSource(id)) return { kind: sourceById(id).type, line: sourceById(id).finding, state: `Synced: ${sourceById(id).synced.toLowerCase()}`, signal: sourceById(id).signal }
  const place = placeOf(id)
  if (place) return { kind: 'Place', line: `${place.what}.`, state: place.items.some((item) => itemById(item).signal) ? 'Holds a failure signal' : 'No failure signal', signal: place.items.some((item) => itemById(item).signal) }
  const item = itemById(id as ItemId)
  return { kind: item.place ? 'Equipment' : 'Customer order', place: item.place, line: item.what, state: item.state, signal: item.signal }
}

export function Heading({ id, onPick }: { id: NodeId; onPick: Pick }) {
  const { kind, line, place } = describe(id)
  return (
    <div aria-live="polite">
      <p className="flex items-center gap-1 text-[0.9375rem] text-soft pointer-coarse:min-h-11">{kind}{place && <> in <button type="button" onClick={() => onPick(place)} className={clsx('text-ink pointer-coarse:min-h-11', link)}>{nameOf(place)}</button></>}</p>
      <p className="mt-0.5 text-head font-medium">{nameOf(id)}</p>
      <p className="mt-2 text-[0.9375rem] leading-normal">{line}</p>
    </div>
  )
}

export function State({ id, className }: { id: NodeId; className?: string }) {
  const { state, signal } = describe(id)
  return (
    <p className={clsx('flex items-center gap-2.5 text-[0.9375rem]', className)}>
      <span aria-hidden="true" className={clsx('size-2 shrink-0', signal && !isSource(id) ? 'bg-fox' : 'bg-ink')} />
      {state}
    </p>
  )
}

/** The facts behind a selection. An item's facts each name the source they came from, which is a way to that source. */
export function Facts({ id, onPick, className }: { id: NodeId; onPick: Pick; className?: string }) {
  if (isSource(id)) {
    return (
      <dl className={clsx('border-t border-line', className)}>
        {sourceById(id).facts.map(([label, value]) => (
          <div key={label} className="border-b border-line py-1.5"><dt className="text-sm text-soft">{label}</dt><dd className="mt-0.5 text-[0.9375rem] leading-snug">{value}</dd></div>
        ))}
      </dl>
    )
  }
  if (placeOf(id)) return null
  return (
    <ul className={clsx('border-t border-line', className)}>
      {itemById(id as ItemId).facts.map((fact) => <Cited key={fact.label} fact={fact} onPick={onPick} />)}
    </ul>
  )
}

function Cited({ fact, onPick }: { fact: Fact; onPick: Pick }) {
  return (
    <li className="border-b border-line">
      <button type="button" onClick={() => onPick(fact.source)} className="group block w-full py-2.5 text-left">
        <span className="block text-sm text-soft">{fact.label}</span>
        <span className="mt-0.5 block text-[0.9375rem] leading-snug">{fact.value}</span>
        <span className="mt-1 block text-sm"><span className="text-soft">From </span><span className={link}>{nameOf(fact.source)}</span></span>
      </button>
    </li>
  )
}

/** The way from a selection to everything next to it. */
export function Neighbours({ id, onPick }: { id: NodeId; onPick: Pick }) {
  if (isSource(id)) return <><Links label="Describes" ids={describedBy(id)} onPick={onPick} /><Links label="Related systems" ids={sourceById(id).related} onPick={onPick} /></>
  const place = placeOf(id)
  if (place) return <><Links label="In this place" ids={place.items} onPick={onPick} /><Links label="Sources" ids={place.sources} onPick={onPick} /></>
  return <><Links label="Fed by" ids={suppliers(id as ItemId)} onPick={onPick} /><Links label="Feeds" ids={dependents(id as ItemId)} onPick={onPick} /></>
}
