'use client'

import clsx from 'clsx'
import { useState } from 'react'
import { deployment, type Place } from '@/data/platform'

/** The four setups, as real radio buttons, so the arrow keys work without any code. */
export function ControlPlaces({ value, onChange, className }: { value: Place['id']; onChange: (id: Place['id']) => void; className?: string }) {
  const [used, setUsed] = useState(false)
  return (
    <fieldset className={clsx('grid grid-cols-2 gap-2 sm:grid-cols-4', className)}>
      <legend className="sr-only">Where it runs</legend>
      {deployment.place.map(({ id, name }) => {
        const on = id === value
        return (
          <label key={id} className={clsx('relative flex min-h-12 items-center justify-center border px-2 text-center font-medium leading-tight transition-colors has-focus-visible:z-1 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 lg:max-xl:text-[0.9375rem]', on ? 'border-ink bg-white' : 'border-edge text-soft hover:border-ink hover:text-ink', !used && id === 'hybrid' && 'nudge')}>
            <input type="radio" name="place" value={id} checked={on} onChange={() => { setUsed(true); onChange(id) }} className="sr-only" />
            <span aria-hidden="true" className={clsx('absolute -inset-x-px -top-px h-1 origin-left bg-fox transition-transform duration-500 ease-out motion-reduce:transition-none', on ? 'scale-x-100' : 'scale-x-0')} />
            {name}
          </label>
        )
      })}
    </fieldset>
  )
}
