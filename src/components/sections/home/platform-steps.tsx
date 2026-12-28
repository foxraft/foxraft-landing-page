'use client'

import clsx from 'clsx'
import { ArrowDown, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef, useState } from 'react'
import { Plate } from '@/components/drawing/stack'
import { PlatformDetail } from '@/components/sections/home/platform-detail'
import { LayerMark } from '@/components/sections/home/platform-layers'
import { Hint } from '@/components/ui/hint'
import { capabilities, partNames, type CapabilityId } from '@/data/platform'
import { useSteady } from '@/lib/use-steady'

/** The same stack for a phone. Selecting a plate pulls the stack apart there, and its detail opens in the gap. `brief` opens one sentence instead, for the homepage. */
export function PlatformSteps({ brief, className }: { brief?: boolean; className?: string }) {
  const [open, setOpen] = useState<CapabilityId | null>('data')
  const hold = useSteady(open)
  const list = useRef<HTMLOListElement>(null)

  const onNext = (id: CapabilityId) => {
    const button = list.current?.querySelector<HTMLElement>(`#step-${id}`)
    if (!button) return
    hold(button)
    setOpen(id)
    button.focus({ preventScroll: true })
    requestAnimationFrame(() => button.scrollIntoView({ block: 'start' }))
  }

  return (
    <div className={className}>
      <Hint>Select a layer.</Hint>
      <ol ref={list} className="mt-8 [--plate:5.5rem] min-[360px]:[--plate:7.5rem]">
        {capabilities.map((layer, index) => {
          const on = layer.id === open
          const next = capabilities[index + 1]
          const post = 'absolute bottom-[calc(var(--plate)*-0.32)] top-[calc(var(--plate)*0.32)] w-px transition-colors duration-300'
          return (
            <li key={layer.id} className="relative">
              {/* The post at the left corner, which holds the stack together even when it's open. */}
              {next && <span aria-hidden="true" className={clsx(post, 'left-px', on || open === 'governance' ? 'bg-fox' : 'bg-edge/60')} />}
              {next && !on && <span aria-hidden="true" className={clsx(post, 'left-[calc(var(--plate)-0.1rem)]', open === 'governance' ? 'bg-fox' : 'bg-edge/60')} />}
              <h3>
                <button
                  type="button"
                  id={`step-${layer.id}`}
                  aria-expanded={on}
                  aria-controls={`step-${layer.id}-detail`}
                  onClick={(event) => {
                    hold(event.currentTarget)
                    setOpen(on ? null : layer.id)
                  }}
                  className="relative flex w-full items-center text-left"
                >
                  <Plate id={layer.id} lit={on} className="w-[var(--plate)] shrink-0" />
                  <span aria-hidden="true" className={clsx('h-px w-3 shrink-0 min-[360px]:w-4 transition-colors duration-300', on ? 'bg-fox' : 'bg-line')} />
                  {brief && <LayerMark on={on} />}
                  <span className="ml-1.5 flex flex-1 items-baseline gap-2 text-head font-medium max-[359px]:text-[1.25rem] min-[360px]:ml-2 min-[360px]:gap-2.5">
                    <span className="text-[1.0625rem] tabular-nums tracking-normal text-soft">{index + 1}</span>
                    {partNames[layer.id]}
                  </span>
                  {!brief && (
                    <span className="chip grid size-8 shrink-0 place-items-center min-[360px]:size-9" data-on={on}>
                      <Plus size={18} aria-hidden="true" className={clsx('transition-transform duration-300', on && 'rotate-45')} />
                    </span>
                  )}
                </button>
              </h3>
              <div id={`step-${layer.id}-detail`} hidden={!on}>
                {on && brief && <p className="pb-9 pl-6 pt-4 text-sub text-soft">{layer.does[0]!.toUpperCase() + layer.does.slice(1)}</p>}
                {on && !brief && (
                  <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="pb-12 pl-6 pt-5">
                    <PlatformDetail layer={layer} />
                    {next && (
                      <button type="button" onClick={() => onNext(next.id)} className="mt-5 flex min-h-12 items-center gap-3 font-medium decoration-fox decoration-2 underline-offset-[6px] hover:underline">
                        Next layer: {partNames[next.id]}
                        <ArrowDown size={18} aria-hidden="true" />
                      </button>
                    )}
                  </motion.div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
