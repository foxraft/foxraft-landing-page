'use client'

import clsx from 'clsx'
import { useRef, useState, type KeyboardEvent } from 'react'
import { StackLevels } from '@/components/drawing/stack'
import { Hint } from '@/components/ui/hint'
import { capabilities, partNames, type CapabilityId } from '@/data/platform'

const steps: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }

interface LayersProps {
  selected: CapabilityId
  /** The layer the mouse is over, which lights up until it leaves. */
  pointed: CapabilityId | null
  onSelect: (id: CapabilityId) => void
  onPoint: (id: CapabilityId | null) => void
  /** Sets `--drawing`, the width of the drawing next to the names. */
  className?: string
}

/** Six plates and six names. Every name sits level with its plate, because the list is exactly as tall as the drawing's six levels. Each tab shows the panel `layer-{id}-detail`. Needs a `Live` around it. */
export function PlatformLayers({ selected, pointed, onSelect, onPoint, className }: LayersProps) {
  const [used, setUsed] = useState(false)
  const tabs = useRef<HTMLDivElement>(null)
  const lit = pointed ?? selected

  const select = (id: CapabilityId) => {
    setUsed(true)
    onSelect(id)
  }

  const onKey = (event: KeyboardEvent) => {
    const at = capabilities.findIndex(({ id }) => id === selected)
    const step = steps[event.key]
    const to = event.key === 'Home' ? 0 : event.key === 'End' ? capabilities.length - 1 : step ? (at + step + capabilities.length) % capabilities.length : -1
    if (to < 0) return
    event.preventDefault()
    onPoint(null)
    select(capabilities[to]!.id)
    tabs.current?.querySelectorAll<HTMLElement>('[role=tab]')[to]?.focus()
  }

  return (
    <div className={clsx('relative pb-18 pt-10', className)} onPointerLeave={() => onPoint(null)}>
      <Hint className="absolute left-[var(--drawing)] top-0">Select a layer.</Hint>
      <div className="grid grid-cols-[var(--drawing)_minmax(0,1fr)]">
        <StackLevels lit={[lit]} onPoint={onPoint} onPick={select} className="w-full" />
        <div ref={tabs} role="tablist" aria-label="The six layers, from the top" aria-orientation="vertical" onKeyDown={onKey} className="grid grid-cols-1 grid-rows-[repeat(6,minmax(0,1fr))]">
          {capabilities.map(({ id }, index) => {
            const on = id === selected
            const shown = id === lit
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`layer-${id}`}
                aria-selected={on}
                aria-controls={`layer-${id}-detail`}
                tabIndex={on ? 0 : -1}
                onClick={() => select(id)}
                onPointerEnter={(event) => event.pointerType === 'mouse' && onPoint(id)}
                className="flex items-center text-left -outline-offset-2"
              >
                <LayerMark on={on} lit={shown} className={!used && id === 'knowledge' ? 'nudge' : undefined} />
                <span className={clsx('ml-4 flex items-baseline gap-3 text-head font-medium transition-colors duration-300', shown ? 'text-ink' : 'text-soft')}>
                  <span className="text-[1.0625rem] tabular-nums tracking-normal">{index + 1}</span>
                  {partNames[id]}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/** The square where a layer's line ends. Filled for the one that's selected. */
export function LayerMark({ on, lit = on, className }: { on: boolean; lit?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={clsx('grid size-4 shrink-0 place-items-center border-[1.5px] bg-ground transition-colors duration-200', lit ? 'border-fox' : 'border-edge', className)}>
      <span className={clsx('size-2 bg-fox transition-transform duration-300', on ? 'scale-100' : 'scale-0')} />
    </span>
  )
}
