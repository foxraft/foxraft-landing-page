'use client'

import clsx from 'clsx'
import { Fragment, useState } from 'react'
import { Hint } from '@/components/ui/hint'
import { Note } from '@/components/ui/note'
import { Section, SectionHead } from '@/components/ui/section'
import { layers, wires, type Layer } from '@/data/platform'
import { Live } from '@/components/drawing/live'

const HEIGHT = 440
const middle = (layer: Layer, id: string) => ((layer.parts.findIndex((part) => part.id === id) + 0.5) / layer.parts.length) * HEIGHT

/** Every part and what it's wired to. Choosing one lights its whole path, from the source to the outcome. */
export function Architecture() {
  const [chosen, setChosen] = useState('documents')
  const [over, setOver] = useState<string | null>(null)
  const [used, setUsed] = useState(false)
  const shown = over ?? chosen
  const part = layers.flatMap((layer) => layer.parts).find((entry) => entry.id === shown)!
  const lit = new Set([shown, ...part.trace])

  return (
    <Section id="architecture" titled="architecture-title">
      <SectionHead id="architecture-title" title="From the systems you have to the outcomes you need"><p>Eighteen parts in four layers. Each one is there because something further along depends on it.</p></SectionHead>

      <Hint className="mt-10 lg:mt-14">Select any part to trace its path, from source to outcome.</Hint>
      <Live className="mt-8 lg:mt-6 lg:grid lg:grid-cols-[1.12fr_6.5vw_1.05fr_6.5vw_1.12fr_6.5vw_1.12fr]">
        {layers.map((layer, index) => (
          <Fragment key={layer.id}>
            <div className={clsx('relative max-lg:border-l max-lg:border-line max-lg:pb-9 max-lg:pl-5 max-lg:last:pb-0', index === 1 && 'z-10')}>
              <span aria-hidden="true" className="absolute -left-[4.5px] top-2 size-2 bg-ash lg:hidden" />
              <h3 className="text-sub lg:flex lg:h-16 lg:items-end lg:pb-5">{layer.name}</h3>
              <ul className={clsx('max-lg:mt-3 lg:relative lg:grid lg:h-[27.5rem] lg:auto-rows-fr', layer.id === 'foundation' && 'lg:bg-white lg:ring-1 lg:ring-line')}>
                {layer.parts.map((entry, at) => {
                  const on = lit.has(entry.id)
                  const current = entry.id === shown
                  return (
                    <li key={entry.id} className={clsx('grid', layer.id === 'foundation' && at > 0 && 'lg:border-t lg:border-line')}>
                      <button
                        type="button"
                        aria-pressed={entry.id === chosen}
                        onClick={() => { setChosen(entry.id); setOver(null); setUsed(true) }}
                        onPointerEnter={(event) => event.pointerType === 'mouse' && setOver(entry.id)}
                        onPointerLeave={() => setOver(null)}
                        className={'group flex items-center gap-3 py-1 text-left lg:py-0'}
                      >
                        {index > 0 && <Port on={on} />}
                        <span data-on={on} className={clsx('chip px-3 py-2 text-[0.9375rem] max-lg:order-2 max-lg:min-h-11 max-lg:flex-1 max-lg:content-center group-hover:border-ink', current && 'bg-fox', entry.id === 'apps' && !used && 'nudge')}>{entry.name}</span>
                        {index < layers.length - 1 && (
                          <>
                            <span aria-hidden="true" className={clsx('h-px flex-1 transition-colors duration-200 max-lg:hidden', on ? 'bg-fox' : 'bg-seam')} />
                            <Port on={on} className={clsx(index > 0 && 'max-lg:hidden')} />
                          </>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
              {layer.parts.includes(part) && <p className="mt-3 border-l-2 border-fox pl-4 text-soft lg:hidden">{part.text}</p>}
            </div>
            {index < layers.length - 1 && <Wiring from={layer} to={layers[index + 1]!} lit={lit} />}
          </Fragment>
        ))}
      </Live>

      <div className="mt-12 hidden min-h-24 grid-cols-12 gap-x-8 border-t border-line pt-7 lg:grid" aria-live="polite">
        <p className="col-span-4 text-head text-fox">{part.name}</p>
        <p className="col-span-6 max-w-[56ch] text-lead">{part.text}</p>
      </div>
      <Note status="direction" className="mt-10 text-soft lg:mt-4">A concept drawing. It shows how a deployment could fit together, not one that’s running today.</Note>
    </Section>
  )
}

function Port({ on, className }: { on: boolean; className?: string }) {
  return <span aria-hidden="true" className={clsx('size-2 shrink-0 transition-colors duration-200', on ? 'bg-fox' : 'bg-[#4a5156]', className)} />
}

/** Right-angled wiring between two layers. Each source has its own vertical lane, so wires cross but never merge. */
function Wiring({ from, to, lit }: { from: Layer; to: Layer; lit: Set<string> }) {
  const between = wires
    .filter(([a, b]) => from.parts.some((part) => part.id === a) && to.parts.some((part) => part.id === b))
    .map(([a, b]) => {
      const lane = 18 + (from.parts.findIndex((part) => part.id === a) / (from.parts.length - 1)) * 64
      return { id: `${a}-${b}`, on: lit.has(a) && lit.has(b), d: `M0 ${middle(from, a)}H${lane}V${middle(to, b)}H100` }
    })
    .sort((a, b) => Number(a.on) - Number(b.on))
  return (
    <svg viewBox={`0 0 100 ${HEIGHT}`} preserveAspectRatio="none" fill="none" className="hidden h-[27.5rem] w-full self-end lg:block" aria-hidden="true">
      {between.map((wire) => (
        <g key={wire.id}>
          <path d={wire.d} vectorEffect="non-scaling-stroke" strokeWidth={wire.on ? 1.5 : 1} className={clsx('transition-[stroke] duration-200', wire.on ? 'stroke-fox' : 'stroke-line')} />
          {wire.on && <path d={wire.d} pathLength={100} vectorEffect="non-scaling-stroke" strokeWidth="4" className="pulse stroke-fox" />}
        </g>
      ))}
    </svg>
  )
}
