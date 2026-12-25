import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from '@/lib/router'

const looks = {
  accent: 'bg-accent text-on-accent',
  solid: 'bg-fg text-bg [--fill:var(--accent)] [--on-fill:var(--on-accent)]',
  line: 'text-fg shadow-[inset_0_0_0_1px_var(--fg)]',
}

const sizes = {
  md: 'min-h-12 px-5 text-base',
  lg: 'min-h-15 px-7 text-[1.1875rem]',
}

interface Shared {
  look?: keyof typeof looks
  size?: keyof typeof sizes
  arrow?: boolean
  children: ReactNode
  className?: string
}

const shape = ({ look = 'accent', size = 'md', className }: Omit<Shared, 'children'>) =>
  clsx('btn inline-flex items-center justify-center gap-3 font-medium select-none disabled:opacity-45', looks[look], sizes[size], className)

const Arrow = () => <ArrowRight aria-hidden="true" className="arrow size-5 shrink-0" strokeWidth={2.25} />

export function Button({ look, size, arrow, children, className, ...rest }: Shared & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={shape({ look, size, className })} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  )
}

export function ButtonLink({ look, size, arrow = true, children, className, href, onClick }: Shared & { href: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={shape({ look, size, className })}>
      {children}
      {arrow && <Arrow />}
    </Link>
  )
}
