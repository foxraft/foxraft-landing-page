import clsx from 'clsx'
import { Check as Tick, Plus } from 'lucide-react'
import { useState } from 'react'
import { Button, ButtonLink } from '@/components/button'
import { Mark } from '@/components/mark'
import { Section } from '@/components/section'
import { tasks, waysToBuy } from '@/content/ways'
import { editBrief, useBrief } from '@/lib/brief'
import { announce } from '@/lib/news'

/**
 * Eight jobs, eight switches. Choosing a way to buy flips them all. Flipping
 * them by hand finds the way that comes closest to what the visitor wants.
 */
export function Switchboard() {
  const brief = useBrief()
  const [sides, setSides] = useState(waysToBuy[1]!.sides)
  const ranked = waysToBuy.map((way) => ({ way, apart: way.sides.filter((side, i) => side !== sides[i]).length }))
  const { way, apart } = ranked.reduce((best, next) => (next.apart < best.apart ? next : best))
  const ours = sides.filter((side) => side === 'us').length
  const chosen = brief.way === way.id

  return (
    <Section tone="white" className="lg:grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[6fr_7fr]" aria-labelledby="services-title">
      <div className="flex flex-col px-gutter pt-10 pb-12 lg:pr-14 lg:pb-14">
        <h1 id="services-title" className="rise text-title">Three ways to buy a result</h1>
        <p className="mt-5 max-w-[30em] text-lead text-soft">They differ in who does what. Pick one, or flip the switches and we’ll find the closest.</p>

        <ul className="mt-9 border-b border-line">
          {waysToBuy.map((option) => {
            const on = option.id === way.id
            return (
              <li key={option.id} className="border-t border-line">
                <button type="button" aria-pressed={on} onClick={() => setSides(option.sides)} className="group flex w-full items-center gap-5 py-4 text-left">
                  <Mark done={on} className={clsx('w-9 transition-opacity', !on && 'opacity-25 group-hover:opacity-100')} />
                  <span>
                    <span className="block text-head font-semibold">{option.name}</span>
                    <span className="text-soft">{option.short}</span>
                  </span>
                </button>
                <div inert={!on} className={clsx('grid transition-[grid-template-rows] duration-400 ease-out', on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                  <div className="overflow-hidden">
                    <dl className="space-y-3 pb-6 pl-14">
                      {[['You pay', option.pay], ['Good when', option.good], ['Skip it when', option.avoid]].map(([name, text]) => (
                        <div key={name} className="grid gap-x-4 sm:grid-cols-[7rem_1fr]">
                          <dt className="font-semibold">{name}</dt>
                          <dd>{text}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          {chosen ? <ButtonLink href="/contact.html" size="lg">In your brief. Finish it</ButtonLink> : (
            <Button size="lg" onClick={() => { editBrief({ way: way.id }); announce('Added to your brief') }}>
              <Plus className="size-5" aria-hidden="true" /> Choose this way
            </Button>
          )}
        </div>
      </div>

      <div data-tone="black" className="bg-bg text-fg">
        <div className="flex h-full flex-col lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)]">
        <div className="grid grid-cols-2 border-b border-line text-head font-semibold">
          <p className="px-5 py-4 sm:px-8">You: {8 - ours}</p>
          <p className="border-l border-line px-5 py-4 sm:px-8">foxraft: {ours}</p>
        </div>
        <ul className="grid grow auto-rows-fr">
          {tasks.map((task, i) => {
            const us = sides[i] === 'us'
            return (
              <li key={task} className="relative min-h-17 border-b lg:min-h-0 border-line">
                <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-line" />
                <button
                  type="button" role="switch" aria-checked={us} aria-label={`${task}: ${us ? 'foxraft does it' : 'you do it'}`}
                  onClick={() => setSides(sides.map((side, other) => (other === i ? (side === 'us' ? 'you' : 'us') : side)))}
                  className="absolute inset-0 -outline-offset-3"
                >
                  <span
                    className={clsx(
                      'absolute inset-y-0 left-0 flex w-1/2 items-center justify-between gap-3 px-5 text-left leading-tight font-medium transition-[translate,background-color,color] duration-450 ease-out sm:px-8 sm:text-lead lg:px-5 lg:text-base xl:px-8 xl:text-lead',
                      us ? 'translate-x-full bg-fox text-black [--head:#fff]' : 'bg-white text-black',
                    )}
                    style={{ transitionDelay: `${i * 28}ms` }}
                  >
                    {task}
                    <Mark done={us} className="w-6 sm:w-8" />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        <p role="status" className="flex min-h-16 items-center gap-3 px-5 sm:px-8">
          <Tick className="size-5 shrink-0 text-fox" strokeWidth={3} aria-hidden="true" />
          {apart === 0 ? `This is ${way.name.toLowerCase().replace('ai', 'AI')}.` : `Closest: ${way.name.toLowerCase().replace('ai', 'AI')}. ${apart === 1 ? 'One switch differs' : `${apart} switches differ`}, and we can talk about that.`}
        </p>
        </div>
      </div>
    </Section>
  )
}
