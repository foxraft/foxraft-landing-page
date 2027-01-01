'use client'

import clsx from 'clsx'
import { useState } from 'react'
import { Sim } from '@/components/ui/sim'

const results = [
  { name: 'System 1', line: 'Scores 71. Fails on long files, every time.', view: 'A fair pick, but this one is easy to plan for. It fails in one known place, so you can send long files to a person and fix the cause.' },
  { name: 'System 2', line: 'Scores 94. Was 78 last week. Nothing was changed.', view: 'This is where we’d start. A jump with no cause often means the test leaked or the scoring broke. Until we know, the 94 tells us nothing.' },
  { name: 'System 3', line: 'Scores 83. Two reviewers disagree on a third of cases.', view: 'Worth a close second look. The problem may be the question and not the system: the reviewers need a clearer rule before the score means much.' },
]

/** A taste of the work: three results, and one question about them. */
export function Exercise() {
  const [pick, setPick] = useState<number | null>(null)
  return (
    <div className="night mt-12 rounded-xl p-5 sm:p-8 lg:mt-16 lg:p-12">
      <div className="flex flex-wrap items-start justify-between gap-4"><h3 className="max-w-[20em] text-title font-normal">Three results on one test. Which would you look into first?</h3><Sim>Sample data</Sim></div>
      <div role="group" aria-label="Pick a result" className="mt-8 grid gap-3 lg:mt-12 lg:grid-cols-3">
        {results.map(({ name, line }, i) => (
          <button key={name} type="button" aria-pressed={pick === i} onClick={() => setPick(i)} className={clsx('flex flex-col gap-8 rounded-lg p-5 text-left transition-colors lg:min-h-52 lg:justify-between', pick === i ? 'bg-fox' : 'bg-white hover:bg-line')}>
            <span className={clsx('text-[0.9375rem]', pick !== i && 'text-soft')}>{name}</span><span className="text-sub">{line}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-6 min-h-[9em] max-w-[56ch] text-lead sm:min-h-[6em]">{pick === null ? <span className="text-soft">Pick one to see how we’d think about it. There’s more than one sensible answer.</span> : results[pick]!.view}</p>
    </div>
  )
}
