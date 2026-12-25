import clsx from 'clsx'
import { FoxHead } from '@/components/brand/logo'
import { Icon } from '@/components/ui/icon'
import { actors } from '@/data/actors'
import type { FlowStep } from '@/types'

/** Who does each step, ending in a delivered result. */
export function FlowLine({ flow, className }: { flow: FlowStep[]; className?: string }) {
  return (
    <div className={clsx('flex items-center', className)} role="img" aria-label={`Steps: ${flow.map((step) => `${step.label} (${actors[step.by].name})`).join(', ')}. Then the result.`}>
      {flow.map((step, index) => (
        <span key={step.label} className="flex flex-1 items-center" title={`${step.label}: ${actors[step.by].name}`}>
          <span
            className="grid size-9 shrink-0 place-items-center rounded-md border border-ink/20 bg-white transition-colors duration-200 group-hover:border-ink"
            style={{ transitionDelay: `${index * 60}ms` }}
          >
            <Icon name={actors[step.by].icon} size={17} />
          </span>
          <span className="relative h-px flex-1 bg-ink/20">
            <span className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-200 group-hover:scale-x-100" style={{ transitionDelay: `${index * 60 + 40}ms` }} />
          </span>
        </span>
      ))}
      <FoxHead className="ml-1.5 h-6 w-auto fill-fox" />
    </div>
  )
}
