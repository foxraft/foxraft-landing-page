import clsx from 'clsx'
import type { ProductId } from '@/types'

/** One sign per product: a beam across two posts, a needle in a ring, a door in a house. The orange part is what the product adds. */
export function ProductMark({ id, className }: { id: ProductId; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" strokeWidth="2.75" className={clsx('shrink-0 stroke-current', className)} aria-hidden="true">
      {id === 'span' && <><path d="M7 28V12M25 28V12" /><path d="M2 9H30" className="stroke-fox" strokeWidth="5" /></>}
      {id === 'bearing' && <><circle cx="16" cy="16" r="12.5" /><path d="M16 16 21.5 3.5" className="stroke-fox" strokeWidth="5" /></>}
      {id === 'den' && <><path d="M4.5 28.5V13L16 4 27.5 13V28.5" /><path d="M16 29V17" className="stroke-fox" strokeWidth="6" /></>}
    </svg>
  )
}
