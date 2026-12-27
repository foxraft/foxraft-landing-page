'use client'

import clsx from 'clsx'
import { useState } from 'react'

/** One choice from a short row. For choices that need sliding or radio semantics, use Segmented. `nudge` pulses the next option until someone uses the row. */
export function Choices<T extends string>({ label, options, value, onChange, nudge, className }: { label: string; options: readonly { id: T; name: string }[]; value: T; onChange: (id: T) => void; nudge?: boolean; className?: string }) {
  const [used, setUsed] = useState(false)
  const next = nudge && !used ? options.find((option) => option.id !== value)?.id : undefined
  return (
    <div role="group" aria-label={label} className={clsx('flex flex-wrap gap-2', className)}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => {
            setUsed(true)
            onChange(option.id)
          }}
          className={clsx('chip min-h-11 px-3.5 py-2 text-left text-[0.9375rem]', option.id === next && 'nudge')}
        >
          {option.name}
        </button>
      ))}
    </div>
  )
}
