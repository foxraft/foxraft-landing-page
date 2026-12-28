'use client'

import { useState } from 'react'
import { ProductMark } from '@/components/brand/product-mark'
import { Sim } from '@/components/ui/sim'
import { finding, northstar, sources } from '@/data/northstar'
import { isSource, nameOf, retrieved, trace, type NodeId, type ThingId } from './span-model'
import { SpanNarrow } from './span-narrow'
import { useSearch } from './span-search'
import { SpanWide } from './span-wide'
import { useNorthstar } from './state'

/** Six systems joined into one picture of the plant. Select any part to see what it's connected to, or let Span find the risk. */
export function SpanStage() {
  const { source, events, setSource, log } = useNorthstar()
  const { read, running, done, start } = useSearch(1100)
  const [at, setAt] = useState<NodeId>(source ?? 'p207')
  // The last equipment or place selected. On a phone it stays in view while the sources under it open and close.
  const [thing, setThing] = useState<ThingId>('p207')
  // During a search the picture follows the evidence, until the visitor selects something.
  const [following, setFollowing] = useState(false)

  const find = () => {
    setAt('p207')
    setThing('p207')
    setSource(null)
    setFollowing(true)
    start()
  }

  const pick = (id: NodeId) => {
    setFollowing(false)
    setAt(id)
    if (!isSource(id)) setThing(id)
    setSource(isSource(id) ? id : null)
    const count = isSource(id) ? 0 : trace(id, false).sources.length
    log('span', isSource(id) ? retrieved[id] : `${nameOf(id)} traced to ${count} ${count === 1 ? 'source' : 'sources'}`)
  }

  const now = trace(running && following ? finding.evidence[read]! : at, done)

  const fresh = events.length < 2 && !running
  const search = { read, running, find }

  return (
    <div className="@container border border-line bg-paper">
      <div className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-4 py-2.5 text-[0.9375rem]">
        <ProductMark id="span" className="size-5" />
        <span className="font-medium">Span</span>
        <span className="text-soft">Connected view<span className="@max-[38rem]:hidden"> of {northstar.name}</span></span>
        <span className="text-soft @max-[52rem]:hidden">{sources.length} of {sources.length} sources synced</span>
        <Sim className="@[38rem]:ml-auto" />
      </div>
      <SpanWide now={now} onPick={pick} search={search} fresh={fresh} className="hidden @[38rem]:grid" />
      <SpanNarrow now={now} thing={thing} open={at} onPick={pick} search={search} fresh={fresh} className="@[38rem]:hidden" />
    </div>
  )
}
