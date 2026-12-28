import clsx from 'clsx'
import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

type Look = 'primary' | 'secondary' | 'ink' | 'line'

const looks: Record<Look, string> = {
  primary: 'bg-fox text-ink hover:bg-ember',
  secondary: 'bg-white text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink',
  ink: 'bg-ink text-white hover:bg-ink/85',
  line: 'text-ink ring-1 ring-inset ring-ink/35 hover:bg-ink hover:text-ground hover:ring-ink',
}

const base =
  'group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[2px] px-5 py-2.5 text-base font-medium transition duration-150 active:scale-[0.98]'

export function ButtonLink({ href, look = 'primary', className, children }: { href: string; look?: Look; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={clsx(base, looks[look], className)}>
      {children}
    </Link>
  )
}

export function Button({ look = 'primary', className, ...props }: { look?: Look } & ComponentProps<'button'>) {
  return <button type="button" className={clsx(base, looks[look], 'disabled:cursor-not-allowed disabled:opacity-50', className)} {...props} />
}
