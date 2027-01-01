import { Plus } from 'lucide-react'
import { Live } from '@/components/drawing/live'
import { phases } from '@/data/engagement'
import { PhaseArt } from './phase-art'

/** The five phases in full, each closing on the decision that has to be made before the next. It fits the text column of the documentation. */
export function PhaseList() {
  return (
    <ol className="space-y-3">
      {phases.map((phase, index) => (
        <li key={phase.id} id={phase.id} className="rounded-xl bg-paper p-3">
          <div className="grid gap-x-6 sm:grid-cols-[13rem_minmax(0,1fr)]">
            <Live className="night grid place-items-center self-start overflow-hidden rounded-lg p-4 sm:aspect-square"><PhaseArt phase={phase.id} className="w-full max-w-56" /></Live>
            <div className="px-3 pt-5 sm:px-0 sm:pr-4 sm:pt-3">
              <h3 className="text-head font-medium">{phase.name}</h3>
              <p className="mt-1 text-[0.9375rem] text-soft">{phase.length}</p>
              <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-relaxed">{phase.text}</p>
            </div>
          </div>
          <details open={index === 0} className="group mx-3 mt-4 border-t border-line">
            <summary className="flex min-h-14 items-center justify-between gap-4 py-3 font-medium decoration-fox decoration-2 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              <span>What’s in this phase<span className="sr-only">: {phase.name}</span></span> <Plus size={20} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <div className="grid gap-x-8 gap-y-5 pb-6 pt-1 sm:grid-cols-2">
              <div>
                <h4 className="text-[0.9375rem] text-soft">Typical deliverables</h4>
                <ul className="mt-2 space-y-2">{phase.youGet.map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-fox" />{item}</li>)}</ul>
              </div>
              <div>
                <h4 className="text-[0.9375rem] text-soft">What we’d need</h4>
                <p className="mt-2">{phase.weNeed}</p>
              </div>
            </div>
          </details>
          <p className="mx-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line py-4">
            <span aria-hidden="true" className="size-2.5 shrink-0 rotate-45 bg-fox" />
            <span className="whitespace-nowrap text-soft">You decide:</span> <span className="font-medium">{phase.gate}</span>
          </p>
        </li>
      ))}
    </ol>
  )
}
