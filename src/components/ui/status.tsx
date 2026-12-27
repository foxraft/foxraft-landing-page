import clsx from 'clsx'
import Link from 'next/link'
import { statusById, type StatusId } from '@/data/status'

/** Full for what exists, half for what's built to order, empty for what's still ahead. */
export function StatusMark({ id, className }: { id: StatusId; className?: string }) {
  return (
    <svg viewBox="0 0 14 14" className={clsx('shrink-0', className ?? 'size-3')} aria-hidden="true">
      {id !== 'direction' && <path d={id === 'today' ? 'M1 1H13V13H1Z' : 'M1 7H13V13H1Z'} className="fill-fox" />}
      <path d="M1 1H13V13H1Z" fill="none" strokeWidth="2" className="stroke-fox" />
    </svg>
  )
}

/** Says how real something is, and links to what the label means. */
export function Status({ id, label, className }: { id: StatusId; /** Other words for the same status, such as “In development”. */ label?: string; className?: string }) {
  return (
    <Link href="/how-we-work/#status" className={clsx('inline-flex items-center gap-2.5 text-[0.9375rem] font-medium text-ink decoration-fox decoration-2 underline-offset-4 hover:underline', className)}>
      <StatusMark id={id} /> {label ?? statusById(id).name}
    </Link>
  )
}
