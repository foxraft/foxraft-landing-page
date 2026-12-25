import clsx from 'clsx'
import type { HTMLAttributes } from 'react'

export type Tone = 'black' | 'white' | 'fox'

export function Section({ tone, className, ...rest }: HTMLAttributes<HTMLElement> & { tone: Tone }) {
  return <section data-tone={tone} className={clsx('relative bg-bg text-fg', className)} {...rest} />
}

export function Wrap({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={clsx('mx-auto w-full max-w-[110rem] px-gutter', className)} {...rest} />
}
