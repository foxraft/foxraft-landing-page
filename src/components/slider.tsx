import clsx from 'clsx'
import { Slider as Radix } from 'radix-ui'
import { useId, type ReactNode } from 'react'

interface Props {
  label: ReactNode
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  step?: number
  /** What to show, and read out, for the current value. */
  show?: (value: number) => string
  className?: string
}

/** A slider with the fox's head as its handle. */
export function Slider({ label, value, onChange, min, max, step = 1, show = (n) => n.toLocaleString('en-US'), className }: Props) {
  const id = useId()
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4">
        <span id={id} className="text-base">{label}</span>
        <output className="text-head font-semibold whitespace-nowrap">{show(value)}</output>
      </div>
      <Radix.Root
        className="relative flex h-12 touch-none items-center select-none"
        value={[value]} min={min} max={max} step={step}
        onValueChange={([next]) => next !== undefined && onChange(next)}
      >
        <Radix.Track className="relative h-0.5 grow cursor-pointer bg-line before:absolute before:-inset-y-5 before:inset-x-0">
          <Radix.Range className="absolute -top-px h-1 bg-fg" />
        </Radix.Track>
        <Radix.Thumb
          aria-labelledby={id} aria-valuetext={show(value)}
          className="group grid size-11 cursor-grab place-items-center active:cursor-grabbing"
        >
          <span className={clsx('fox-head block w-8 bg-[var(--head)] transition-transform duration-200 ease-snap', 'group-hover:scale-115 group-active:scale-95')} />
        </Radix.Thumb>
      </Radix.Root>
    </div>
  )
}
