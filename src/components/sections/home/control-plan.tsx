import clsx from 'clsx'
import type { Part, Place, Site } from '@/data/platform'

const parts: { id: Part | 'applications'; name: string }[] = [
  { id: 'applications', name: 'Applications' },
  { id: 'data', name: 'Data' },
  { id: 'models', name: 'Models' },
  { id: 'agents', name: 'Agents' },
]

/** Half of the plan, less half of the space between the two sites. */
const HALF = 'calc(50% - var(--gap) / 2)'
const slide = 'transition-[left,width,opacity] duration-600 ease-out motion-reduce:transition-none'

/** The choices beyond the place itself, which only the planner on the Platform page has. */
export interface PlanTerms { models: string; updates: string; gated: boolean }

/**
 * Two sites inside one boundary. Each part keeps its row and only slides across when the setup moves it. Without a cloud
 * site, your own premises take the whole width.
 */
export function ControlPlan({ place, terms, className }: { place: Place; terms?: PlanTerms; className?: string }) {
  const across = place.box !== ''
  const site = (id: Part | 'applications'): Site => (id === 'applications' ? 'premises' : place.at[id])
  const inside = (where: Site) => parts.filter(({ id }) => site(id) === where).map(({ name }) => name.toLowerCase()).join(', ')

  return (
    <div
      role="img"
      aria-label={`Plan of the ${place.name.toLowerCase()} setup. On your premises: ${inside('premises')}. ${across ? `In ${place.box.toLowerCase()}: ${inside('cloud')}. ` : ''}The governance boundary holds all of it.`}
      className={clsx('relative border-2 border-dashed border-ink p-3 [--gap:0.75rem] [--pad:0.5rem] sm:p-6 sm:[--gap:2.5rem] sm:[--pad:1.25rem] lg:max-xl:[--gap:1.5rem] lg:max-xl:[--pad:0.75rem]', className)}
    >
      <p className="absolute left-3 top-0 flex -translate-y-1/2 gap-2 bg-ground px-2 text-[0.9375rem] leading-5 sm:left-5"><span className="font-medium">Governance boundary</span>{terms && <span className="text-soft max-sm:hidden">{terms.updates}</span>}</p>

      <div className="relative pb-[var(--pad)]">
        <Ground name="Your premises" owned style={{ left: 0, width: across ? HALF : '100%' }} />
        <Ground name={place.box} owned={place.owned} style={{ left: `calc(50% + var(--gap) / 2)`, width: HALF, opacity: across ? 1 : 0 }} />
        {/* The link between the two. */}
        <span aria-hidden="true" className={clsx('absolute left-1/2 top-1/2 h-0.5 w-[var(--gap)] -translate-x-1/2 bg-ink', slide, !across && 'opacity-0')} />

        <div className="relative space-y-2 pt-14 sm:space-y-3 lg:pt-16">
          {parts.map(({ id, name }) => (
            <div key={id} className="relative h-14 sm:h-18 xl:h-20">
              <div
                className={clsx('absolute inset-y-0 flex flex-col justify-center border px-2.5 leading-tight sm:px-4', slide, id === 'data' ? 'border-fox bg-fox' : 'border-ink bg-white')}
                style={{ left: site(id) === 'cloud' ? 'calc(50% + var(--gap) / 2 + var(--pad))' : 'var(--pad)', width: across ? 'calc(50% - var(--gap) / 2 - var(--pad) * 2)' : 'calc(100% - var(--pad) * 2)' }}
              >
                <p className="font-medium max-[359px]:text-[0.9375rem]">{name}</p>
                {id === 'models' && terms && <p className="mt-1 text-sm leading-tight text-soft">{terms.models}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {terms && <Exit open={terms.gated} />}
    </div>
  )
}

function Ground({ name, owned, style }: { name: string; owned: boolean; style: React.CSSProperties }) {
  return (
    <div className={clsx('absolute inset-y-0 bg-paper', slide, owned ? 'border-2 border-ink' : 'border border-edge')} style={style}>
      <p className="flex h-14 items-center px-[var(--pad)] font-medium leading-tight max-sm:text-[0.9375rem] lg:h-16">{name}</p>
    </div>
  )
}

/** The one way out, at the foot of the boundary. Open, a line runs through it. */
function Exit({ open }: { open: boolean }) {
  return (
    <div className="absolute -bottom-px right-8 flex translate-y-1/2 items-center gap-3 bg-ground px-2 sm:right-10">
      <p className="text-[0.9375rem] font-medium leading-5">{open ? 'Approved exit' : 'No way out'}</p>
      <span aria-hidden="true" className="relative h-10 w-5">
        <span className={clsx('absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-ink transition-transform duration-500 ease-out motion-reduce:transition-none', !open && 'scale-y-0')} />
        <span className={clsx('absolute left-0 top-1/2 h-1.5 -translate-y-1/2 bg-ink transition-[width] duration-300 motion-reduce:transition-none', open ? 'w-1.5' : 'w-2.5')} />
        <span className={clsx('absolute right-0 top-1/2 h-1.5 -translate-y-1/2 bg-ink transition-[width] duration-300 motion-reduce:transition-none', open ? 'w-1.5' : 'w-2.5')} />
      </span>
    </div>
  )
}
