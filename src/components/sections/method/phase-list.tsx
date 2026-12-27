import { Plus } from 'lucide-react'
import { Live } from '@/components/drawing/live'
import { Reveal } from '@/components/ui/reveal'
import { phases } from '@/data/engagement'
import { PhaseArt } from './phase-art'

/** The five phases in full, each closing on the decision that has to be made before the next. */
export function PhaseList() {
  return (
    <ol>
      {phases.map((phase, index) => (
        <li key={phase.id} id={phase.id} className="border-t border-line pt-10 lg:pt-14">
          <div className="grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-12">
            <Live className="md:max-lg:col-span-2 lg:col-span-4"><PhaseArt phase={phase.id} className="-mt-4 w-full max-w-sm max-lg:mx-auto" /></Live>
            <Reveal className="lg:col-span-4">
              <h3 className="text-title">{phase.name}</h3>
              <p className="mt-2 text-soft">{phase.length}</p>
              <p className="mt-5 max-w-[42ch] text-lead">{phase.text}</p>
            </Reveal>
            <details open={index === 0} className="group self-start border-y border-line lg:col-span-4">
              <summary className="flex min-h-14 items-center justify-between gap-4 py-3 font-medium decoration-fox decoration-2 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                <span>What’s in this phase<span className="sr-only">: {phase.name}</span></span> <Plus size={20} aria-hidden="true" className="shrink-0 text-fox transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <h4 className="text-soft">Typical deliverables</h4>
              <ul className="mt-2">
                {phase.youGet.map((item) => <li key={item} className="border-b border-line py-3">{item}</li>)}
              </ul>
              <h4 className="mt-6 text-soft">What we’d need</h4>
              <p className="mt-2 max-w-[42ch] pb-6">{phase.weNeed}</p>
            </details>
          </div>
          <p className="mt-10 flex items-center gap-4 pb-10 lg:mt-12 lg:pb-14">
            <span aria-hidden="true" className="size-3 shrink-0 rotate-45 bg-fox" />
            <span className="whitespace-nowrap text-soft">You decide:</span> <span className="text-sub font-medium">{phase.gate}</span>
          </p>
        </li>
      ))}
    </ol>
  )
}
