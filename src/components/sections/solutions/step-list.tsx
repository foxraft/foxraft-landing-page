import clsx from 'clsx'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export interface StepText { name: string; text: string }

/** Back and next, for a story told in steps. */
export function StepButtons({ at, count, onGo }: { at: number; count: number; onGo: (to: number) => void }) {
  const look = 'grid size-12 place-items-center rounded-md ring-1 ring-inset ring-edge transition hover:ring-ink aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:ring-edge'
  return (
    <div className="flex items-center gap-2">
      {/* `aria-disabled` and not `disabled`, so the keyboard keeps its place at either end. */}
      <button type="button" aria-label="Previous step" aria-disabled={at === 0} onClick={() => at > 0 && onGo(at - 1)} className={look}><ArrowLeft size={20} aria-hidden="true" /></button>
      <button type="button" aria-label="Next step" aria-disabled={at === count - 1} onClick={() => at < count - 1 && onGo(at + 1)} className={look}><ArrowRight size={20} aria-hidden="true" /></button>
      <p role="status" className="ml-3 text-[0.9375rem] text-soft">Step {at + 1} of {count}</p>
    </div>
  )
}

/** Every step with its text, so the story can be read whole. Choosing one shows it on the screens beside or below. */
export function StepList({ steps, at, onGo, across }: { steps: StepText[]; at: number; onGo: (to: number) => void; /** Side by side on wide screens. */ across?: boolean }) {
  return (
    <ol className={clsx(across && 'grid gap-x-4 lg:grid-cols-5')}>
      {steps.map(({ name, text }, i) => (
        <li key={name}>
          <button type="button" aria-current={i === at ? 'step' : undefined} onClick={() => onGo(i)} className={clsx('group relative block h-full w-full text-left', across ? 'py-4 pl-6 lg:pb-0 lg:pl-0 lg:pt-7' : 'py-4 pl-7')}>
            <span aria-hidden="true" className={clsx('absolute left-0 top-0 transition-colors duration-300', across ? 'h-full w-1 lg:h-1 lg:w-full' : 'h-full w-1', i <= at ? 'bg-fox' : 'bg-line')} />
            <span className={clsx('block text-sub font-medium transition-colors', i !== at && 'text-soft group-hover:text-ink')}>{name}</span>
            <span className="mt-1.5 block max-w-[38ch] leading-relaxed text-soft">{text}</span>
          </button>
        </li>
      ))}
    </ol>
  )
}
