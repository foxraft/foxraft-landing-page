import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

/** The main action: a label, and an arrow on its own tile that slides when you reach for it. `light` is for pictures and dark ground. */
export function GetStarted({ href = '/contact', light, className, children = 'Get started' }: { href?: string; light?: boolean; className?: string; children?: ReactNode }) {
  return (
    <Link href={href} className={clsx('group inline-flex min-h-12 items-center gap-4 whitespace-nowrap rounded-md py-1.5 pl-5 pr-1.5 font-medium transition active:scale-[0.98]', light ? 'bg-[#ffffff] text-coal hover:bg-bone' : 'bg-coal text-[#ffffff] hover:bg-coal/85', className)}>
      {children}
      <span aria-hidden="true" className={clsx('grid size-9 place-items-center overflow-hidden rounded-sm', light ? 'bg-coal text-[#ffffff]' : 'bg-fox text-coal')}>
        <ArrowRight size={18} className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
      </span>
    </Link>
  )
}
