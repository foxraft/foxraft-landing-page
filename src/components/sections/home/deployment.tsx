'use client'

import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Carry } from '@/components/ui/carry'
import { Choices } from '@/components/ui/choices'
import { Hint } from '@/components/ui/hint'
import { Note } from '@/components/ui/note'
import { Reveal } from '@/components/ui/reveal'
import { Section, SectionHead } from '@/components/ui/section'
import { deployment } from '@/data/platform'
import { Live } from '@/components/drawing/live'

type Pick<K extends keyof typeof deployment> = (typeof deployment)[K][number]['id']

const smooth = { type: 'spring', bounce: 0, duration: 0.6 } as const

/** A floor plan of one deployment. The choices underneath redraw it. */
export function Deployment() {
  const [place, setPlace] = useState<Pick<'place'>>('premises')
  const [models, setModels] = useState<Pick<'models'>>('both')
  const [boundary, setBoundary] = useState<Pick<'boundary'>>('closed')
  const [policy, setPolicy] = useState<Pick<'policy'>>('review')

  const site = deployment.place.find((entry) => entry.id === place)!
  const model = deployment.models.find((entry) => entry.id === models)!
  const edge = deployment.boundary.find((entry) => entry.id === boundary)!
  const rule = deployment.policy.find((entry) => entry.id === policy)!
  const apart = place === 'dedicated'
  const gated = boundary === 'gated'

  return (
    <Section id="deployment" titled="deployment-title" deck>
      <Reveal>
        <SectionHead id="deployment-title" title={<><span className="block">Your infrastructure.</span> <span className="block">Your models.</span> <span className="block text-fox">Your control.</span></>}>
          <p>We’re designing the platform so that each organization has its own, with models, data and access kept apart from everyone else’s.</p>
        </SectionHead>
      </Reveal>

      <Live className="mt-14 grid grid-cols-1 lg:mt-20 lg:h-[27rem] lg:grid-cols-[17rem_5.5rem_1fr_9rem_10rem]">
        {/* The organization's edge. It takes in the platform unless that lives in a dedicated environment. */}
        <motion.div layout transition={smooth} aria-hidden="true" className={clsx('pointer-events-none relative col-start-1 row-start-1 -m-3 border border-dashed border-soft/60 lg:-m-5 lg:row-end-2', apart ? 'row-end-2 lg:col-end-2' : 'row-end-4 lg:col-end-4')}>
          <motion.span layout="position" className="absolute -top-3 left-4 bg-paper px-2 leading-6 text-soft">Your organization</motion.span>
        </motion.div>

        <div className="col-start-1 row-start-1 flex flex-col bg-white p-5 lg:p-6">
          <p className="font-medium">Your systems</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 lg:mt-auto lg:grid-cols-1">
            {['People', 'Applications', 'Databases', 'Documents'].map((name) => <li key={name} className="border-t border-line py-2.5 text-soft lg:py-3">{name}</li>)}
          </ul>
        </div>

        <Link className="col-start-1 row-start-2 lg:col-start-2 lg:row-start-1" name={apart ? 'Private link' : undefined} />

        <div className="relative col-start-1 row-start-3 flex flex-col border-2 border-fox bg-night p-5 lg:col-start-3 lg:row-start-1 lg:p-7">
          <Fabric place={place} />
          <p className="relative flex flex-wrap justify-between gap-x-6 text-soft"><span className="font-medium text-ink">{site.box}</span> <span>Platform boundary</span></p>
          <div className="relative mt-5 grid flex-1 gap-2 lg:mt-7 lg:grid-rows-[1fr_1.25fr_1fr]">
            <Block name="Agents and workflows" />
            <div className="grid auto-cols-fr grid-flow-col gap-2">
              <AnimatePresence initial={false} mode="popLayout">
                {model.parts.map((part) => (
                  <motion.div key={part} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={smooth} className="grid">
                    <Block name={part} model />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <Block name="Data and knowledge" />
          </div>
          <p className="relative mt-4 border-t border-line pt-3.5 text-[0.9375rem] text-soft">Security policy: <span className="text-ink">{rule.name.toLowerCase()}</span></p>
        </div>

        <div className="relative col-start-1 row-start-4 flex items-center max-lg:h-20 max-lg:flex-col max-lg:justify-center lg:col-start-4 lg:row-start-1">
          <span aria-hidden="true" className={clsx('transition-colors duration-300 max-lg:w-px max-lg:flex-1 lg:h-px lg:flex-1', gated ? 'bg-fox' : 'bg-transparent')} />
          <span className={clsx('border px-2.5 py-1.5 text-[0.9375rem] font-medium transition-colors duration-300', gated ? 'border-fox text-ink' : 'border-soft/60 text-soft')}>{gated ? 'Approved exit' : 'Closed'}</span>
          <span aria-hidden="true" className={clsx('transition-colors duration-300 max-lg:w-px max-lg:flex-1 lg:h-px lg:flex-1', gated ? 'bg-fox' : 'bg-seam')} />
        </div>

        <div className={clsx('col-start-1 row-start-5 flex flex-col border p-5 transition-colors duration-300 lg:col-start-5 lg:row-start-1 lg:justify-center', gated ? 'border-soft/60 text-ink' : 'border-line text-soft')}>
          <p className="font-medium">Outside world</p>
          <p className="mt-2 text-[0.9375rem] leading-snug text-soft">Public models, vendors and the open internet</p>
        </div>
      </Live>

      <Hint className="mt-14 lg:mt-20">Select your own setup. The plan above redraws as you go.</Hint>
      <Live className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        <Setting name="Where it runs"><Choices nudge label="Where it runs" options={deployment.place} value={place} onChange={setPlace} /></Setting>
        <Setting name="Which models"><Choices label="Which models" options={deployment.models} value={models} onChange={setModels} /></Setting>
        <Setting name="Data boundary"><Choices label="Data boundary" options={deployment.boundary} value={boundary} onChange={setBoundary} /></Setting>
        <Setting name="Security policy"><Choices label="Security policy" options={deployment.policy} value={policy} onChange={setPolicy} /></Setting>
      </Live>

      <p className="mt-12 max-w-[46ch] text-head lg:mt-16" aria-live="polite">{site.line}, {model.line}. {edge.line} {rule.line}</p>
      <Carry className="mt-8" action="Discuss this setup" text={`The setup we’d like to discuss. Where it runs: ${site.name.toLowerCase()}. Models: ${model.name.toLowerCase()}. Data boundary: ${edge.name.toLowerCase()}. Security policy: ${rule.name.toLowerCase()}.`} />
      <Note status="direction" className="mt-8 max-w-[70ch] text-soft">This is a design concept, not a list of certified or finished options. Hosting, model ownership and security terms are agreed for each engagement.</Note>
    </Section>
  )
}

function Setting({ name, children }: { name: string; children: React.ReactNode }) {
  return <div className="border-t border-line pt-4"><h3 className="mb-4 text-[1.0625rem]">{name}</h3>{children}</div>
}

function Block({ name, model }: { name: string; model?: boolean }) {
  return (
    <div className={clsx('flex min-h-14 items-center gap-3 px-4 py-3 font-medium leading-tight', model ? 'bg-seam' : 'bg-white')}>
      {model && <span aria-hidden="true" className="size-2 shrink-0 bg-fox" />}
      {name}
    </div>
  )
}

function Link({ className, name }: { className?: string; name?: string }) {
  return (
    <div className={clsx('relative grid place-items-center max-lg:h-16', className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full max-lg:hidden" fill="none" aria-hidden="true">
        {[30, 50, 70].map((y) => <path key={y} d={`M0 ${y}H100`} vectorEffect="non-scaling-stroke" className="stroke-ash" />)}
      </svg>
      <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-ash lg:hidden" />
      {name && <span className="relative bg-paper px-1 text-center text-[0.9375rem] leading-tight">{name}</span>}
    </div>
  )
}

/** What the building is made of: racks on the floor, a cloud's zones, or a sealed room. */
function Fabric({ place }: { place: Pick<'place'> }) {
  return (
    <AnimatePresence initial={false}>
      <motion.svg key={place} className="absolute inset-0 size-full text-seam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true">
        <defs>
          <pattern id="fabric-premises" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 22V0H22" fill="none" stroke="currentColor" /></pattern>
          <pattern id="fabric-cloud" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="currentColor" /></pattern>
          <pattern id="fabric-dedicated" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M-2 12L12-2M-2 2L2-2M8 12L12 8" fill="none" stroke="currentColor" /></pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#fabric-${place})`} />
      </motion.svg>
    </AnimatePresence>
  )
}
