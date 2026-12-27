import clsx from 'clsx'

export interface HandoverStep { label: string; person?: true }

const PEOPLE = 27
const PLATFORM = 73
const lane = (step: HandoverStep) => (step.person ? PEOPLE : PLATFORM)

/** One piece of work crossing between two lanes: what the platform prepares, and what stays with people. Runs across on wide screens and down on narrow ones. */
export function Handover({ steps, className }: { steps: HandoverStep[]; className?: string }) {
  const at = (i: number) => ((i + 0.5) / steps.length) * 100
  const across = steps.map((step, i) => (i ? `H${(at(i - 1) + at(i)) / 2}V${lane(step)}H${at(i)}` : `M0 ${lane(step)}H${at(0)}`)).join('') + 'H100'
  // On narrow screens the lanes are two rails: the platform at 25, people at 75.
  const rail = (step: HandoverStep) => (step.person ? 75 : 25)
  const down = steps.map((step, i) => (i ? `V${(at(i - 1) + at(i)) / 2}H${rail(step)}V${at(i)}` : `M${rail(step)} 0V${at(0)}`)).join('') + 'V100'
  return (
    <div className={className}>
      <ol className="sr-only">
        {steps.map((step) => <li key={step.label}>{step.label}: {step.person ? 'your people' : 'the platform'}</li>)}
      </ol>
      <div aria-hidden="true">
        <div className="hidden grid-cols-[7rem_1fr] md:grid">
          <div className="relative text-[0.9375rem] text-soft">
            <span className="absolute -translate-y-1/2" style={{ top: `${PEOPLE}%` }}>Your people</span>
            <span className="absolute -translate-y-1/2" style={{ top: `${PLATFORM}%` }}>Platform</span>
          </div>
          <div className="relative h-60">
            <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-line" />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
              <path d={across} vectorEffect="non-scaling-stroke" strokeWidth="1.5" className="stroke-soft" />
              <path d={across} pathLength={100} vectorEffect="non-scaling-stroke" strokeWidth="4" className="pulse stroke-fox" />
            </svg>
            {steps.map((step, i) => (
              <div key={step.label} className="absolute flex justify-center" style={{ left: `${at(i)}%`, top: `${lane(step)}%`, width: 0 }}>
                <Node step={step} className="absolute -translate-y-1/2" />
                <span className={clsx('absolute w-32 text-center text-[0.9375rem] leading-tight', step.person ? 'bottom-4 font-medium text-ink' : 'top-4 text-soft')}>{step.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:hidden">
          <p className="flex gap-6 text-sm text-soft"><span className="flex items-center gap-2"><Node step={{ label: '' }} /> Platform</span><span className="flex items-center gap-2"><Node step={{ label: '', person: true }} /> Your people</span></p>
          <div className="relative mt-5" style={{ height: `${steps.length * 3.5}rem` }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-y-0 left-0 h-full w-16">
              <path d={down} vectorEffect="non-scaling-stroke" strokeWidth="1.5" className="stroke-soft" />
              <path d={down} pathLength={100} vectorEffect="non-scaling-stroke" strokeWidth="4" className="pulse stroke-fox" />
            </svg>
            {steps.map((step, i) => (
              <div key={step.label} className="absolute inset-x-0 flex -translate-y-1/2 items-center" style={{ top: `${at(i)}%` }}>
                <span className="relative h-3.5 w-16 shrink-0"><Node step={step} className={clsx('absolute -translate-x-1/2', step.person ? 'left-3/4' : 'left-1/4')} /></span>
                <span className={clsx('pl-3 leading-tight', step.person ? 'font-medium text-ink' : 'text-soft')}>{step.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Node({ step, className }: { step: HandoverStep; className?: string }) {
  return <span className={clsx('block size-3.5 shrink-0 border-2', step.person ? 'border-fox bg-fox' : 'border-soft bg-night', className)} />
}
