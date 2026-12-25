import clsx from 'clsx'
import { RotateCcw, Undo2 } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Button } from '@/components/button'
import { Mark } from '@/components/mark'
import { Rolling } from '@/components/rolling'
import { bills, type Bill } from '@/content/products'

const money = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const total = (bill: Bill, side: 'order' | 'bill') => bill.lines.reduce((sum, line) => sum + line[side].qty * line[side].price, 0)
const matching = bills.filter((bill) => !bill.issue)

function Sheet({ bill, settled, onSettle }: { bill: Bill; settled: number | undefined; onSettle: (choice: number | undefined) => void }) {
  const cell = (differs: boolean) => clsx('px-2 py-3 text-right whitespace-nowrap tabular-nums sm:px-3', differs && 'bg-fox font-semibold text-black')
  return (
    <div className="flex h-full flex-col">
      <h3 className="text-big font-semibold">{bill.supplier}</h3>
      <p className="mt-1 text-soft">Invoice {bill.number}</p>
      <div className="mt-6">
        <table className="w-full border-collapse text-small sm:text-base">
          <thead>
            <tr className="border-b border-line text-left text-soft">
              <th className="py-2 pr-2 font-normal">Item</th>
              <th className="px-2 py-2 text-right font-normal sm:px-3">Order</th>
              <th className="px-2 py-2 text-right font-normal sm:px-3">Invoice</th>
            </tr>
          </thead>
          <tbody>
            {bill.lines.map(({ item, order, bill: billed }) => {
              const differs = order.qty !== billed.qty || order.price !== billed.price
              return (
                <tr key={item} className="border-b border-line">
                  <th scope="row" className="py-3 pr-2 text-left font-medium">{item}</th>
                  <td className={cell(false)}>{order.qty} × {money(order.price)}</td>
                  <td className={cell(differs)}>{billed.qty} × {money(billed.price)}</td>
                </tr>
              )
            })}
            <tr>
              <th scope="row" className="py-3 pr-2 text-left font-semibold">Total</th>
              <td className="px-2 py-3 text-right font-semibold tabular-nums sm:px-3">{money(total(bill, 'order'))}</td>
              <td className="px-2 py-3 text-right font-semibold tabular-nums sm:px-3">{money(total(bill, 'bill'))}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="mt-auto pt-7">
        {settled !== undefined ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p role="status" className="max-w-[24em] text-lead font-medium">{bill.issue ? bill.issue.choices[settled]!.outcome : 'Approved. It matches its order.'}</p>
            <Button look="line" onClick={() => onSettle(undefined)}><Undo2 className="size-4.5" aria-hidden="true" /> Undo</Button>
          </div>
        ) : (
          <>
            <p className="text-lead font-medium">{bill.issue?.long ?? 'The order and the invoice agree.'}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {bill.issue ? bill.issue.choices.map((choice, i) => <Button key={choice.label} look={i ? 'line' : 'accent'} onClick={() => onSettle(i)}>{choice.label}</Button>) : <Button onClick={() => onSettle(0)}>Approve it</Button>}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export function InvoiceDesk() {
  const [settled, setSettled] = useState<Record<string, number>>({})
  const [open, setOpen] = useState('norwick')
  const bill = bills.find((one) => one.id === open)!
  const count = Object.keys(settled).length
  const left = matching.filter((one) => settled[one.id] === undefined)
  const pay = bills.reduce((sum, one) => {
    const choice = settled[one.id]
    return choice === undefined ? sum : sum + (one.issue ? one.issue.choices[choice]!.pay : total(one, 'bill'))
  }, 0)

  const settle = (id: string, choice: number | undefined) => {
    const { [id]: _, ...rest } = settled
    const next: Record<string, number> = choice === undefined ? rest : { ...rest, [id]: choice }
    setSettled(next)
    // Move on to the next one that needs a decision.
    const waiting = bills.find((one) => one.issue && next[one.id] === undefined)
    if (choice !== undefined && waiting) setTimeout(() => setOpen((now) => (now === id ? waiting.id : now)), 1500)
  }

  return (
    <div className="border-2 border-black">
      <div className="grid lg:grid-cols-[5fr_7fr]">
        <ul className="border-black lg:border-r-2">
          {bills.map((one) => {
            const on = one.id === open
            const done = settled[one.id] !== undefined
            return (
              <li key={one.id} className="border-b border-line last:border-b-0">
                <button
                  type="button" aria-pressed={on} onClick={() => setOpen(one.id)}
                  className={clsx('flex w-full items-center gap-4 px-5 py-4 text-left -outline-offset-3 transition-colors duration-200', on ? 'bg-black text-white [--soft:rgb(255_255_255/0.7)]' : 'hover:bg-tint')}
                >
                  <Mark done={done} className={clsx('w-7 transition-opacity', !done && 'opacity-35')} />
                  <span className="grow">
                    <span className="block text-lead font-semibold">{one.supplier}</span>
                    <span className="text-soft">{done ? 'Settled' : (one.issue?.short ?? 'Matches its order')}</span>
                  </span>
                  <span className="font-medium tabular-nums">{money(total(one, 'bill'))}</span>
                </button>
                {on && <div className="px-5 pt-6 pb-7 lg:hidden"><Sheet bill={one} settled={settled[one.id]} onSettle={(choice) => settle(one.id, choice)} /></div>}
              </li>
            )
          })}
        </ul>
        <div className="min-h-104 overflow-hidden p-9 max-lg:hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={open} className="h-full" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <Sheet bill={bill} settled={settled[bill.id]} onSettle={(choice) => settle(bill.id, choice)} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 bg-black p-6 text-white sm:px-9" data-tone="black">
        <p className="text-head font-semibold">
          Ready to pay: <Rolling value={pay} format={money} />
          <span className="ml-4 text-base font-normal text-soft">{count} of {bills.length} settled</span>
        </p>
        {left.length > 0 ? <Button onClick={() => setSettled({ ...settled, ...Object.fromEntries(left.map((one) => [one.id, 0])) })}>Approve the {left.length} that {left.length === 1 ? 'matches' : 'match'}</Button>
          : count === bills.length ? <Button look="line" onClick={() => { setSettled({}); setOpen('norwick') }}><RotateCcw className="size-4.5" aria-hidden="true" /> Start over</Button>
          : <span>{bills.length - count} left to decide</span>}
      </div>
    </div>
  )
}
