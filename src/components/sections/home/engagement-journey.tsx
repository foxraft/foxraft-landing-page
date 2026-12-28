import { Plus } from 'lucide-react'
import { phases } from '@/data/engagement'
import { Line } from './engagement-line'

/** Why each phase exists, in the client’s terms. The facts themselves are in engagement.ts. */
const purpose: Record<string, string> = {
  understand: 'Learn the business before proposing anything.',
  engineer: 'Prove it on your own past cases.',
  deploy: 'Move it in, one system at a time.',
  operate: 'Answer for the outcome.',
  expand: 'Take what works to the next problem.',
}

/**
 * Five radio buttons on one line. The browser keeps the choice and CSS shows it, so it works before any script loads.
 * Wide screens run the line across and keep one place for the answer. On a phone it runs down, and a phase opens in place.
 */
export function EngagementJourney() {
  return (
    <div role="radiogroup" aria-label="Phases" className="mt-10 md:mt-16 md:grid md:grid-cols-5">
      {phases.map((phase, i) => (
        <div key={phase.id} className="group relative max-md:pl-14 md:contents">
          {/* What's behind the chosen phase is ink, the phase itself is orange, and what's ahead is grey. */}
          <Line down phase={phase.id} className="absolute inset-y-0 left-0 w-9 text-ink transition-colors duration-300 group-has-checked:text-fox! [.group:has(:checked)~.group_&]:text-edge md:hidden" />
          <label className="relative flex min-h-18 items-start justify-between gap-4 pb-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink md:row-start-1 md:flex-col md:gap-7 md:pb-0">
            <input type="radio" name="phase" value={phase.id} defaultChecked={i === 0} aria-describedby={`phase-${phase.id}`} className="sr-only" />
            <span className="md:pr-3">
              <span className="block text-head font-medium text-soft decoration-fox decoration-2 underline-offset-[6px] transition-colors group-has-checked:text-ink [label:hover_&]:text-ink [label:hover_&]:underline md:text-sub lg:text-head">{phase.name}</span>
              <span className="mt-1 block text-[0.9375rem] leading-snug text-soft">{phase.length}</span>
            </span>
            <Plus size={20} aria-hidden="true" className="mt-1.5 shrink-0 text-soft group-has-checked:invisible md:hidden" />
            <Line phase={phase.id} className="relative h-24 w-full text-ink transition-colors duration-300 group-has-checked:text-fox! [.group:has(:checked)~.group_&]:text-edge max-md:hidden" />
          </label>
          {/* On wide screens the five share one cell, so nothing below moves. */}
          <div className="invisible grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-has-checked:visible group-has-checked:grid-rows-[1fr] md:col-span-full md:col-start-1 md:row-start-2 md:grid-rows-[1fr]">
            <div id={`phase-${phase.id}`} className="grid min-h-0 gap-x-8 gap-y-2 overflow-hidden md:content-start md:pt-10 lg:grid-cols-5 lg:items-baseline lg:gap-x-0">
              <p className="text-soft md:text-lead lg:col-span-2 lg:pr-8">{purpose[phase.id]}</p>
              <p className="pb-7 md:pb-0 md:text-head lg:col-span-3"><span className="text-soft">You decide:</span> <span className="font-medium">{phase.gate}</span></p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
