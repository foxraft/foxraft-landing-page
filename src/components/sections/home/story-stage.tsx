'use client'

import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useRef, useState, type KeyboardEvent } from 'react'
import { RouteMap } from '@/components/sections/home/story-map'
import { PlantView } from '@/components/sections/home/story-plant-view'
import { WardPlan } from '@/components/sections/home/story-ward-plan'
import { beds, evening, plant, port, type StoryId } from '@/data/stories'

const stories = [plant, port, beds]
const steps: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 }

/** One industry at a time, on a stage as wide as the screen. It opens on the map, the strongest of the three pictures. */
export function StoryStage() {
  const [active, setActive] = useState<StoryId>('logistics')
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const name = stories.find(({ id }) => id === active)!.name

  const onKeyDown = (event: KeyboardEvent, from: number) => {
    const last = stories.length - 1
    const step = steps[event.key]
    const to = event.key === 'Home' ? 0 : event.key === 'End' ? last : step ? (from + step + stories.length) % stories.length : -1
    if (to < 0) return
    event.preventDefault()
    setActive(stories[to]!.id)
    tabs.current[to]?.focus()
  }

  return (
    <>
      <div className="shell mt-8 lg:mt-12">
        <div role="tablist" aria-label="Industry" className="-mx-2 flex justify-between sm:justify-start sm:gap-x-8">
          {stories.map(({ id, name }, i) => (
            <button
              key={id}
              ref={(tab) => { tabs.current[i] = tab }}
              type="button"
              role="tab"
              id={`story-tab-${id}`}
              aria-selected={id === active}
              aria-controls="story-panel"
              tabIndex={id === active ? 0 : -1}
              onClick={() => setActive(id)}
              onKeyDown={(event) => onKeyDown(event, i)}
              className={clsx('relative min-h-13 px-2 font-medium transition-colors focus-visible:-outline-offset-4 sm:text-sub', id === active ? 'text-ink' : 'text-soft hover:text-ink')}
            >
              {name}
              <span aria-hidden="true" className={clsx('absolute inset-x-2 bottom-0 h-1 bg-fox transition-opacity duration-200', id === active ? 'opacity-100' : 'opacity-0')} />
            </button>
          ))}
        </div>
      </div>

      <div id="story-panel" role="tabpanel" aria-labelledby={`story-tab-${active}`} className="night overflow-clip">
        <div className="shell grid grid-cols-1 bg-paper shadow-[0_0_0_100vmax_var(--color-paper)] lg:h-[37rem] lg:grid-cols-[20rem_minmax(0,1fr)] lg:grid-rows-[1fr_auto] lg:gap-x-8 xl:grid-cols-[23rem_minmax(0,1fr)]">
          {/* All three lie in the same place, so the longest sets the height and nothing below moves. */}
          <div className="relative z-10 grid pt-8 lg:pt-14">
            {stories.map(({ id, overview: { title, text } }) => (
              <div key={id} className={clsx('col-start-1 row-start-1', id !== active && 'invisible')}>
                <h3 className="text-title">{title}</h3>
                <p className="mt-4 max-w-[34ch] text-[1.0625rem] leading-relaxed text-soft lg:mt-5">{text}</p>
              </div>
            ))}
          </div>

          <div className="-mx-[clamp(1.25rem,4vw,3rem)] mt-4 flex h-[22rem] items-center max-sm:overflow-clip sm:mx-0 sm:mt-8 sm:aspect-[3/2] sm:h-auto lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:aspect-auto">
            {active === 'manufacturing' && <PlantView brief moment="alarm" className="size-full sm:h-auto" />}
            {active === 'logistics' && <RouteMap brief route="north" />}
            {active === 'healthcare' && (
              <div className="w-full px-[clamp(1.25rem,4vw,3rem)] sm:px-0">
                <WardPlan brief response="rides" hour={evening.to} waiting={0} />
              </div>
            )}
          </div>

          <Link href={`/industries/?industry=${active}`} className="group z-10 mb-8 mt-4 inline-flex min-h-12 items-center gap-2.5 self-end justify-self-start font-medium decoration-fox decoration-2 underline-offset-[6px] hover:underline lg:mb-14">
            See an example in {name.toLowerCase()}
            <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="shell mt-6">
        <Link href="/industries" className="textlink inline-flex min-h-11 items-center">Explore all industries</Link>
      </div>
    </>
  )
}
