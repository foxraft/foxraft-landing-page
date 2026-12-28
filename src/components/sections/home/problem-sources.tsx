import clsx from 'clsx'
import type { CSSProperties } from 'react'
import styles from './problem.module.css'

/** Five kinds of system, each with the one row that matters. They stand for any business, so there are no figures in them. */
const scattered: { id: 'records' | 'sheet' | 'email' | 'sensors' | 'erp'; name: string; row: string; value?: string }[] = [
  { id: 'records', name: 'CRM', row: 'Customer', value: 'Waiting' },
  { id: 'sheet', name: 'Spreadsheet', row: 'Stock count', value: 'Old' },
  { id: 'email', name: 'Email', row: '“Is this still on track?”' },
  { id: 'sensors', name: 'Sensors', row: 'Equipment' },
  { id: 'erp', name: 'ERP', row: 'Delivery', value: 'Late' },
]

/** What each system looks like: a card in a folder, cells, a mailbox, a monitoring screen, a dense coded table. */
const looks: Record<(typeof scattered)[number]['id'], { window: string; head: string }> = {
  records: { window: 'day', head: styles.tab! },
  sheet: { window: 'day bg-white', head: 'border-b border-line' },
  email: { window: 'bg-white', head: 'text-sub' },
  sensors: { window: 'bg-ground', head: '' },
  erp: { window: 'bg-paper', head: 'bg-line' },
}

/** Five fragments of five systems. Each has its name and the one row that matters. Once they're connected, only the rows stay. */
export function Sources() {
  return (
    <ul>
      {scattered.map(({ id, name, row, value }, i) => {
        const { window, head } = looks[id]
        return (
          <li key={id} style={{ '--i': i } as CSSProperties}>
            <div className={clsx(styles.piece, styles[id], window, 'text-[0.9375rem] font-medium')}>
              <p className={clsx(styles.head, head, 'flex items-center px-3')}>{name}</p>
              <p className={clsx(styles.row, 'flex items-center justify-between gap-3 px-3')}>
                {id === 'sheet' && <span aria-hidden="true" className="-ml-3 flex w-9 shrink-0 items-center justify-center self-stretch border-r border-line bg-paper text-sm font-normal text-soft">17</span>}
                <span className={clsx('text-balance leading-[1.15rem]', id === 'sheet' && 'flex-1')}>{row}</span>
                {id === 'sensors' && <Trace />}
                {value && <span className={clsx('shrink-0 tabular-nums', id === 'records' && 'text-sub', id === 'sheet' && '-mr-3 flex w-14 items-center justify-center self-stretch ring-2 ring-inset ring-ink')}>{value}</span>}
              </p>
            </div>
            <span className={styles.wire} aria-hidden="true" />
          </li>
        )
      })}
    </ul>
  )
}

function Trace() {
  return (
    <svg viewBox="0 0 100 22" preserveAspectRatio="none" className="h-5.5 min-w-0 flex-1 fill-none stroke-ink" aria-hidden="true">
      <path d="M0 13H12L15 8 18 17 21 4 24 19 27 13H48L51 8 54 17 57 4 60 19 63 13H84L87 8 90 17 93 4 96 19 100 13" vectorEffect="non-scaling-stroke" strokeWidth="1.5" />
    </svg>
  )
}
