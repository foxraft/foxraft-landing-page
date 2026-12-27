'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { useId, type ReactNode } from 'react'

interface Option<T extends string> {
  value: T
  label: ReactNode
  /** For options that show only an icon. */
  name?: string
}

/** One choice out of a few, as real radio buttons. */
export function Segmented<T extends string>({ label, options, value, onChange, className, stretch }: {
  label: string
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
  stretch?: boolean
}) {
  const id = useId()
  return (
    <div role="radiogroup" aria-label={label} className={clsx('rounded-md bg-white p-1 ring-1 ring-inset ring-ink/15', stretch ? 'grid auto-cols-fr grid-flow-col' : 'inline-flex', className)}>
      {options.map((option) => (
        <label key={option.value} className="relative flex min-h-10 items-center justify-center rounded-sm px-3 text-center text-[0.9375rem] font-medium leading-tight has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
          <input type="radio" name={id} value={option.value} checked={value === option.value} onChange={() => onChange(option.value)} aria-label={option.name} className="sr-only" />
          {value === option.value && <motion.span layoutId={id} className="absolute inset-0 rounded-sm bg-fox" transition={{ type: 'spring', bounce: 0.12, duration: 0.45 }} />}
          <span className={clsx('relative', value === option.value && 'text-coal')}>{option.label}</span>
        </label>
      ))}
    </div>
  )
}
