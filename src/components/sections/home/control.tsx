'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Live } from '@/components/drawing/live'
import { ControlPlaces } from '@/components/sections/home/control-places'
import { ControlPlan } from '@/components/sections/home/control-plan'
import { Reveal } from '@/components/ui/reveal'
import { Section } from '@/components/ui/section'
import { Sim } from '@/components/ui/sim'
import { deployment, type Place } from '@/data/platform'

/** Where the platform could run. One choice moves the parts and changes the sentence. The planner is on the Platform page. */
export function Control() {
  const [placeId, setPlace] = useState<Place['id']>('private')
  const place = deployment.place.find(({ id }) => id === placeId)!

  return (
    <Section id="deployment" titled="deployment-title" day>
      <div className="lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto] lg:gap-x-8">
        <Reveal><h2 id="deployment-title" className="text-plate"><span className="block">Your intelligence.</span> <span className="block">Your infrastructure.</span> <span className="block">Your control.</span></h2></Reveal>
        <Live className="max-lg:mt-10 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ControlPlaces value={placeId} onChange={setPlace} />
          <ControlPlan place={place} className="mt-8 lg:mt-10" />
          <Sim className="mt-4">Concept. Terms are agreed for each engagement.</Sim>
        </Live>
        <div className="max-lg:mt-8">
          <p className="grid min-h-[3lh] max-w-[24ch] text-head sm:max-lg:min-h-0 sm:max-lg:max-w-none lg:items-end" aria-live="polite">{place.line}</p>
          <Link href="/products/#control" className="textlink mt-4 inline-flex min-h-11 items-center lg:mt-6">Plan a setup</Link>
        </div>
      </div>
    </Section>
  )
}
