'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Icon, type IconName } from '@/components/ui/icon'
import { DemoFrame } from './demo-frame'

const systems: { name: string; icon: IconName }[] = [
  { name: 'Online store', icon: 'store' },
  { name: 'Accounting', icon: 'receipt' },
  { name: 'Support desk', icon: 'inbox' },
]
const fields = [
  { name: 'Delivery address', values: ['14 Mill Lane', '9 Harbour Road', '2 Station Yard'] },
  { name: 'Order status', values: ['Packed', 'On its way', 'Delivered'] },
]

export function ConnectDemo() {
  // record[system][field] is an index into that field's values
  const [record, setRecord] = useState([[0, 0], [0, 0], [0, 0]])
  const [change, setChange] = useState<{ from: number; field: number; value: number; id: number } | null>(null)
  const [log, setLog] = useState<{ id: number; text: string }[]>([])
  const settled = !change || record.every((row) => row[change.field] === change.value)

  useEffect(() => {
    if (!change || settled) return
    const timer = setTimeout(() => {
      setRecord((now) => now.map((row) => row.map((value, i) => (i === change.field ? change.value : value))))
      setLog((now) => [{ id: change.id, text: `${fields[change.field]!.name} changed in ${systems[change.from]!.name.toLowerCase()}, then updated in 2 other systems` }, ...now].slice(0, 2))
    }, 750)
    return () => clearTimeout(timer)
  }, [change, settled])

  const edit = (from: number, field: number) => {
    if (!settled) return
    const value = (record[from]![field]! + 1) % fields[field]!.values.length
    setRecord(record.map((row, i) => (i === from ? row.map((old, j) => (j === field ? value : old)) : row)))
    setChange({ from, field, value, id: (change?.id ?? 0) + 1 })
  }

  return (
    <DemoFrame name="Connect">
      <div className="p-4 lg:p-6">
        <p className="text-[0.9375rem] text-soft">Order 5520, in three systems. Select any value to change it.</p>
        <div className="mt-4 grid gap-2.5">
          {systems.map((system, index) => (
            <div key={system.name} className={clsx('rounded-md border p-4 transition-colors', change?.from === index && !settled ? 'border-ink' : 'border-line')}>
              <p className="flex items-center gap-2.5 font-medium"><Icon name={system.icon} size={18} />{system.name}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {fields.map((field, f) => {
                  const fresh = change?.field === f && record[index]![f] === change.value
                  return (
                    <button key={field.name} type="button" onClick={() => edit(index, f)} aria-label={`Change ${field.name.toLowerCase()} in ${system.name}, now ${field.values[record[index]![f]!]}`} className="relative overflow-hidden rounded-sm bg-paper px-3 py-2.5 text-left ring-1 ring-inset ring-line hover:ring-ink">
                      {fresh && <motion.span key={change.id} className="absolute inset-0 bg-fox" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 1.4, delay: 0.5 }} />}
                      <span className="relative block text-sm text-soft">{field.name}</span>
                      <span className="relative block font-medium">{field.values[record[index]![f]!]}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        <div role="status" className="mt-4 min-h-20 border-t border-ink pt-3 text-[0.9375rem]">
          {!settled ? 'Updating the other two…' : log.length ? log.map((entry, index) => <p key={entry.id} className={clsx('py-0.5', index > 0 && 'text-soft')}>{entry.text}</p>) : 'All three systems agree.'}
        </div>
      </div>
    </DemoFrame>
  )
}
