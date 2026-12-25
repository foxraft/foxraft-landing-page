'use client'

import type { CSSProperties } from 'react'

export function RangeField({ label, value, min, max, step, onChange, text }: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  /** How the value is written and read out. */
  text: string
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4 text-[0.9375rem]">
        <span className="text-soft">{label}</span>
        <span className="font-medium tabular-nums">{text}</span>
      </span>
      <input
        type="range"
        className="range mt-2"
        style={{ '--at': `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={text}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  )
}
