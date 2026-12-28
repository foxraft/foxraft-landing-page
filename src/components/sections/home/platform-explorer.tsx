'use client'

import clsx from 'clsx'
import { useState } from 'react'
import { Live } from '@/components/drawing/live'
import { PlatformDetail } from '@/components/sections/home/platform-detail'
import { PlatformLayers } from '@/components/sections/home/platform-layers'
import { capabilities, type CapabilityId } from '@/data/platform'

/** The full explorer on the Platform page: the six layers, with everything about the selected one beside them. */
export function PlatformExplorer({ className }: { className?: string }) {
  const [selected, setSelected] = useState<CapabilityId>('data')
  const [pointed, setPointed] = useState<CapabilityId | null>(null)

  return (
    <Live className={clsx('lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]', className)}>
      <PlatformLayers selected={selected} pointed={pointed} onSelect={setSelected} onPoint={setPointed} className="self-start [--drawing:26rem] lg:[--drawing:63%]" />
      {/* All six share one cell, so the space never changes with the choice. */}
      <div className="grid border-line max-lg:mt-6 max-lg:border-t max-lg:pt-10 lg:border-l lg:pl-9">
        {capabilities.map((layer) => (
          <div
            key={layer.id}
            id={`layer-${layer.id}-detail`}
            role="tabpanel"
            aria-labelledby={`layer-${layer.id}`}
            className={clsx('col-start-1 row-start-1 transition-[opacity,visibility] duration-300', layer.id === selected ? 'visible opacity-100 delay-100' : 'invisible opacity-0')}
          >
            <PlatformDetail layer={layer} />
          </div>
        ))}
      </div>
    </Live>
  )
}
