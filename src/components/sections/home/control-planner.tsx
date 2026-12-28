'use client'

import { useState, type ReactNode } from 'react'
import { Live } from '@/components/drawing/live'
import { ControlPlaces } from '@/components/sections/home/control-places'
import { ControlPlan } from '@/components/sections/home/control-plan'
import { Carry } from '@/components/ui/carry'
import { Choices } from '@/components/ui/choices'
import { Note } from '@/components/ui/note'
import { deployment, type Place } from '@/data/platform'

type Setting<K extends 'models' | 'boundary' | 'policy'> = (typeof deployment)[K][number]['id']

/** The full planner on the Platform page: where it runs, which models, what may leave and how updates arrive. The plan and the summary follow every choice. */
export function ControlPlanner({ className }: { className?: string }) {
  const [placeId, setPlace] = useState<Place['id']>('private')
  const [modelsId, setModels] = useState<Setting<'models'>>('both')
  const [boundaryId, setBoundary] = useState<Setting<'boundary'>>('closed')
  const [policyId, setPolicy] = useState<Setting<'policy'>>('review')

  const place = deployment.place.find(({ id }) => id === placeId)!
  const models = deployment.models.find(({ id }) => id === modelsId)!
  const boundary = deployment.boundary.find(({ id }) => id === boundaryId)!
  const policy = deployment.policy.find(({ id }) => id === policyId)!

  return (
    <div className={className}>
      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <Live className="lg:col-span-7">
          <ControlPlaces value={placeId} onChange={setPlace} />
          <ControlPlan place={place} terms={{ models: models.plan, updates: policy.plan, gated: boundaryId === 'gated' }} className="mt-10" />
        </Live>
        <div className="grid content-between gap-y-10 lg:col-span-4 lg:col-start-9">
          <div className="grid gap-x-8 gap-y-8 md:max-lg:grid-cols-3">
            <Group name="Models"><Choices label="Models" options={deployment.models} value={modelsId} onChange={setModels} /></Group>
            <Group name="Data boundary"><Choices label="Data boundary" options={deployment.boundary} value={boundaryId} onChange={setBoundary} /></Group>
            <Group name="Updates"><Choices label="Updates" options={deployment.policy} value={policyId} onChange={setPolicy} /></Group>
          </div>
          <div>
            <p className="min-h-[7lh] text-lead text-soft md:max-lg:min-h-[3lh]" aria-live="polite"><span className="text-ink">{place.line}</span> {models.line} {boundary.line}, and {policy.line}.</p>
            <Carry className="mt-6" action="Start a conversation" text={`The setup we’d like to discuss. Where it runs: ${place.name.toLowerCase()}. Models: ${models.name.toLowerCase()}. Data boundary: ${boundary.name.toLowerCase()}. Updates: ${policy.name.toLowerCase()}.`} />
          </div>
        </div>
      </div>
      <Note className="mt-12 max-w-[64ch]">This is a design concept, not a list of certified or finished options. Hosting, model ownership and security terms are agreed for each engagement.</Note>
    </div>
  )
}

function Group({ name, children }: { name: string; children: ReactNode }) {
  return <div><h3 className="mb-3 text-[1.0625rem]">{name}</h3>{children}</div>
}
