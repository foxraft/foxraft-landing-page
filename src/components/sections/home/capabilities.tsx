'use client'

import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import { Note } from '@/components/ui/note'
import { Section, SectionHead } from '@/components/ui/section'
import { capabilities, type CapabilityId } from '@/data/platform'
import { useSteady } from '@/lib/use-steady'
import { AgentPlan, FieldMap, Graph, Matrix, Router, Threshold } from './instruments'
import { Live } from '@/components/drawing/live'

const instruments: Record<CapabilityId, () => React.ReactNode> = { data: FieldMap, models: Router, knowledge: Graph, agents: AgentPlan, execution: Threshold, governance: Matrix }
const PREFIX = '#capability-'

/** An index of six capabilities. Each opens a small working model of what it does: beside the list on wide screens, under its name on narrow ones. */
export function Capabilities() {
  const [open, setOpen] = useState<CapabilityId>('data')
  const section = useRef<HTMLDivElement>(null)
  const hold = useSteady(open)

  // Names in the hero drawing link straight to a capability.
  useEffect(() => {
    const follow = () => {
      const entry = capabilities.find(({ id }) => window.location.hash === PREFIX + id)
      if (!entry) return
      setOpen(entry.id)
      const wide = window.matchMedia('(min-width: 64rem)').matches
      requestAnimationFrame(() => (wide ? section.current : document.getElementById(`capability-${entry.id}`))?.scrollIntoView())
    }
    follow()
    window.addEventListener('hashchange', follow)
    return () => window.removeEventListener('hashchange', follow)
  }, [])

  return (
    <div ref={section}>
      <Section id="capabilities" titled="capabilities-title">
        <SectionHead id="capabilities-title" title={<span className="block max-w-[16ch]">A unified platform. Built for your environment.</span>} />

        <Live className="mt-12 lg:mt-16 lg:grid lg:grid-cols-12 lg:grid-rows-[repeat(6,minmax(4.75rem,auto))_1fr] lg:gap-x-8">
          {capabilities.map(({ id, name, text, role }, index) => {
            const on = open === id
            const Instrument = instruments[id]
            return (
              <div key={id} className="border-t border-line last:border-b lg:contents">
                <h3 id={`capability-${id}`} className="scroll-mt-20 lg:col-span-4 lg:col-start-1 lg:border-t lg:border-line" style={{ gridRow: index + 1 }}>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`panel-${id}`}
                    onClick={(event) => {
                      hold(event.currentTarget)
                      setOpen(id)
                    }}
                    className={clsx('group flex h-full min-h-16 w-full items-center gap-4 py-3 text-left text-head transition-colors duration-200', on ? 'text-ink' : 'text-soft hover:text-ink')}
                  >
                    <span aria-hidden="true" className={clsx('h-6 w-1 shrink-0 origin-center transition duration-300', on ? 'bg-fox' : 'scale-y-50 bg-seam group-hover:bg-ash')} />
                    {name}
                  </button>
                </h3>
                <div id={`panel-${id}`} className={clsx('pb-10 lg:col-span-8 lg:col-start-5 lg:pb-0', !on && 'hidden')} style={{ gridRow: '1 / -1' }}>
                  <div className="flex flex-col justify-center border border-line bg-paper p-4 sm:p-8 lg:h-[32rem] lg:px-10">{on && <Instrument />}</div>
                  <div className="mt-6 grid gap-x-8 gap-y-5 lg:mt-8 lg:grid-cols-2">
                    <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed">{text}</p>
                    <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-soft">{role}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </Live>
        <Note status="direction" className="mt-10 text-soft">These are working sketches of planned capabilities. The records, scores and names in them are made up.</Note>
      </Section>
    </div>
  )
}
