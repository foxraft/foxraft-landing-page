'use client'

import clsx from 'clsx'
import Link from 'next/link'
import { useState } from 'react'
import { Live } from '@/components/drawing/live'
import { PlatformLayers } from '@/components/sections/home/platform-layers'
import { PlatformSteps } from '@/components/sections/home/platform-steps'
import { Reveal } from '@/components/ui/reveal'
import { Section } from '@/components/ui/section'
import { Sim } from '@/components/ui/sim'
import { capabilities, partNames, type CapabilityId } from '@/data/platform'

/** The six layers of the platform, and one sentence about the one you select. The detail is on the Platform page. */
export function Platform() {
  const [selected, setSelected] = useState<CapabilityId>('data')
  const [pointed, setPointed] = useState<CapabilityId | null>(null)
  const lit = pointed ?? selected

  return (
    <Section id="platform" titled="platform-title">
      <Live className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[1fr_auto] lg:gap-x-8">
        <Reveal><h2 id="platform-title" className="text-plate">An intelligence architecture built for real operations.</h2></Reveal>
        <PlatformLayers selected={selected} pointed={pointed} onSelect={setSelected} onPoint={setPointed} className="[--drawing:26rem] max-lg:mt-14 max-md:hidden lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:[--drawing:66%]" />
        <PlatformSteps brief className="mt-10 md:hidden" />
        <div className="max-md:mt-10 md:max-lg:mt-8">
          <div className="grid max-md:hidden">
            {capabilities.map(({ id, does }) => (
              <p
                key={id}
                id={`layer-${id}-detail`}
                role="tabpanel"
                aria-labelledby={`layer-${id}`}
                className={clsx('col-start-1 row-start-1 max-w-[20ch] self-end text-head transition-[opacity,visibility] duration-300 md:max-lg:max-w-none', id === lit ? 'visible opacity-100' : 'invisible opacity-0')}
              >
                <span className="font-medium">{partNames[id]}</span> <span className="text-soft">{does}</span>
              </p>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-1 md:mt-6">
            <Link href="/products/#layers" className="textlink inline-flex min-h-11 items-center">See every layer</Link>
            <Sim>Platform concept</Sim>
          </div>
        </div>
      </Live>
    </Section>
  )
}
