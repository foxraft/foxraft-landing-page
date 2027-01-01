'use client'

import clsx from 'clsx'
import { useState } from 'react'
import { Screen, Tag } from './screen'

const roads = [{ id: 'bridge', name: 'River bridge' }, { id: 'coast', name: 'Coast road' }] as const
type Road = (typeof roads)[number]['id']
/** Days of stock left, and days until a delivery arrives: on its usual road, and the long way round. Made up. */
const places: { name: string; need: string; left: number; road: Road; usual: number; detour: number }[] = [
  { name: 'Northern depot', need: 'Drinking water', left: 4, road: 'bridge', usual: 1, detour: 3 },
  { name: 'Field hospital', need: 'Medical supplies', left: 2, road: 'bridge', usual: 1, detour: 3 },
  { name: 'Harbor shelter', need: 'Blankets and food', left: 3, road: 'coast', usual: 2, detour: 5 },
]

/** What a closed road does to three places that are waiting for supplies. */
export function Supply() {
  const [open, setOpen] = useState<Record<Road, boolean>>({ bridge: false, coast: true })
  const rows = places.map((place) => ({ ...place, arrives: open[place.road] ? place.usual : place.detour }))
  const short = rows.filter(({ arrives, left }) => arrives > left)
  return (
    <Screen name="Supply plan, next five days">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line p-5 sm:px-8">
        <p className="font-medium">Roads open for trucks</p>
        {roads.map(({ id, name }) => (
          <label key={id} className="flex min-h-11 items-center gap-3"><input type="checkbox" checked={open[id]} onChange={() => setOpen({ ...open, [id]: !open[id] })} className="size-5 accent-coal" />{name}</label>
        ))}
      </div>
      <ul>
        {rows.map(({ name, need, left, arrives }) => (
          <li key={name} className="grid items-center gap-x-8 gap-y-4 border-b border-line p-5 sm:px-8 lg:grid-cols-[13rem_1fr_8.5rem]">
            <div><h3 className="font-medium">{name}</h3><p className="text-[0.9375rem] text-soft">{need}</p></div>
            <div>
              <div aria-hidden="true" className="relative h-9 overflow-hidden rounded-sm bg-paper">
                <span className="absolute inset-y-0 left-0 w-full origin-left bg-edge/50 transition-transform duration-500" style={{ transform: `scaleX(${left / 5})` }} />
                <span className={clsx('absolute inset-y-0 w-1.5 -translate-x-full transition-[left] duration-500', arrives > left ? 'bg-fox' : 'bg-ink')} style={{ left: `${(arrives / 5) * 100}%` }} />
              </div>
              <p className="mt-2 text-[0.9375rem] text-soft">Stock lasts {left} days. The next truck needs {arrives} {arrives === 1 ? 'day' : 'days'}.</p>
            </div>
            <p className="lg:text-right"><Tag on={arrives > left}>{arrives > left ? `Short by ${arrives - left} ${arrives - left === 1 ? 'day' : 'days'}` : 'Covered'}</Tag></p>
          </li>
        ))}
      </ul>
      <p role="status" className="p-5 leading-relaxed sm:px-8">{short.length ? `Proposal: send supplies to the ${short.map(({ name }) => name.toLowerCase()).join(' and the ')} first. The duty officer decides.` : 'No shortage expected. The plan stays as it is.'}</p>
    </Screen>
  )
}
