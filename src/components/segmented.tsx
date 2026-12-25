import clsx from 'clsx'
import { motion } from 'motion/react'
import { ToggleGroup } from 'radix-ui'
import { useId } from 'react'

/** Pick one. The filled block slides to the choice. */
export function Segmented<T extends string>({ label, options, value, onChange, className }: {
  label: string
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  className?: string
}) {
  const id = useId()
  return (
    <ToggleGroup.Root
      type="single" aria-label={label} value={value}
      onValueChange={(next) => next && onChange(next as T)}
      className={clsx('grid gap-px bg-line p-px', className)}
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option.value} value={option.value}
          className="relative isolate min-h-12 bg-bg px-4 py-2 text-small leading-tight font-medium transition-colors duration-200 focus-visible:z-10 data-[state=off]:hover:bg-[color-mix(in_srgb,var(--fg)_10%,var(--bg))] data-[state=on]:text-bg sm:text-base"
        >
          {option.value === value && (
            <motion.span layoutId={id} className="absolute inset-0 -z-10 bg-fg" transition={{ type: 'spring', stiffness: 520, damping: 42 }} />
          )}
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  )
}
