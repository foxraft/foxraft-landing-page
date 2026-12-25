'use client'

import { motion } from 'motion/react'
import { useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Segmented } from '@/components/ui/segmented'
import { DemoFrame } from './demo-frame'

type MetricId = 'orders' | 'margin' | 'late'
interface Metric {
  label: string
  values: number[]
  min: number
  max: number
  ticks: number[]
  format: (value: number) => string
  notes: Record<number, string>
}

const weeks = Array.from({ length: 12 }, (_, i) => `Week ${i + 1}`)
const metrics: Record<MetricId, Metric> = {
  orders: {
    label: 'Orders', min: 0, max: 1600, ticks: [0, 800, 1600], format: (v) => v.toLocaleString('en-US'),
    values: [980, 1010, 1040, 1025, 1090, 1130, 870, 905, 1080, 1190, 1260, 1310],
    notes: { 6: 'Down 23%. Checkout was offline for most of Tuesday.', 11: 'A new high. Repeat customers explain most of the rise.' },
  },
  margin: {
    label: 'Margin', min: 0, max: 40, ticks: [0, 20, 40], format: (v) => `${v}%`,
    values: [31, 31, 30, 30, 29, 27, 26, 26, 28, 29, 31, 32],
    notes: { 6: 'Down since week 4, when freight costs went up.', 11: 'Recovered after two carrier contracts were renegotiated.' },
  },
  late: {
    label: 'Late deliveries', min: 0, max: 12, ticks: [0, 6, 12], format: (v) => `${v}%`,
    values: [4, 4, 5, 4, 5, 7, 10, 9, 6, 4, 3, 3],
    notes: { 6: 'Doubled in two weeks. One depot accounts for most of it.', 11: 'Lowest this quarter, after the depot added a second shift.' },
  },
}
const W = 560
const H = 220
const L = 48
const R = 16
const T = 14
const B = 30

export function InsightsDemo() {
  const [id, setId] = useState<MetricId>('orders')
  const [at, setAt] = useState(11)
  const [table, setTable] = useState(false)
  const metric = metrics[id]
  const x = (index: number) => L + (index * (W - L - R)) / (weeks.length - 1)
  const y = (value: number) => T + (1 - (value - metric.min) / (metric.max - metric.min)) * (H - T - B)
  const path = metric.values.map((value, index) => `${index ? 'L' : 'M'}${x(index)} ${y(value)}`).join('')
  const value = metric.values[at]!
  const before = metric.values[at - 1]
  const note =
    metric.notes[at] ??
    (before === undefined ? 'The first week in this view.' : value === before ? 'No change from the week before.' : `${value > before ? 'Up' : 'Down'} from ${metric.format(before)} the week before. Nothing unusual.`)

  const track = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const position = ((event.clientX - box.left) / box.width) * W
    setAt(Math.max(0, Math.min(weeks.length - 1, Math.round(((position - L) / (W - L - R)) * (weeks.length - 1)))))
  }
  const onKey = (event: KeyboardEvent) => {
    const next = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: weeks.length - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setAt(Math.max(0, Math.min(weeks.length - 1, next)))
  }

  return (
    <DemoFrame name="Insights">
      <div className="p-4 lg:p-6">
        <Segmented<MetricId> label="Number to look at" value={id} onChange={setId} stretch options={(Object.keys(metrics) as MetricId[]).map((key) => ({ value: key, label: metrics[key].label }))} />
        <div className="mt-6 min-h-[9.5rem] sm:min-h-[7.5rem]" aria-live="polite">
          <p className="flex items-baseline gap-3">
            <span className="font-display text-[3rem] font-medium leading-none tracking-tight">{metric.format(value)}</span>
            <span className="text-soft">{metric.label}, {weeks[at]!.toLowerCase()}</span>
          </p>
          <p className="mt-3 max-w-[46ch] text-lead">{note}</p>
        </div>
        {table ? (
          <div className="max-h-[15rem] overflow-y-auto" tabIndex={0} role="region" aria-label={`${metric.label} by week`}>
            <table className="w-full text-left text-[0.9375rem] tabular-nums">
              <thead className="sticky top-0 bg-white"><tr><th className="border-b border-ink py-2 font-medium">Week</th><th className="border-b border-ink py-2 text-right font-medium">{metric.label}</th></tr></thead>
              <tbody>{weeks.map((week, index) => <tr key={week}><td className="border-b border-line py-1.5">{week}</td><td className="border-b border-line py-1.5 text-right">{metric.format(metric.values[index]!)}</td></tr>)}</tbody>
            </table>
          </div>
        ) : (
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="block w-full cursor-crosshair touch-pan-y select-none"
            role="slider"
            tabIndex={0}
            aria-label={`${metric.label} by week. Use the arrow keys to move.`}
            aria-valuemin={1}
            aria-valuemax={12}
            aria-valuenow={at + 1}
            aria-valuetext={`${weeks[at]}, ${metric.format(value)}`}
            onPointerMove={track}
            onPointerDown={track}
            onKeyDown={onKey}
          >
            {metric.ticks.map((tick) => (
              <g key={tick}>
                <line x1={L} x2={W - R} y1={y(tick)} y2={y(tick)} stroke="#eeeeec" strokeWidth="1" />
                <text x={L - 10} y={y(tick) + 4} textAnchor="end" fontSize="12.5" className="fill-soft">{metric.format(tick)}</text>
              </g>
            ))}
            {[0, 5, 11].map((index) => <text key={index} x={x(index)} y={H - 6} textAnchor={index === 0 ? 'start' : index === 11 ? 'end' : 'middle'} fontSize="12.5" className="fill-soft">{weeks[index]}</text>)}
            <line x1={x(at)} x2={x(at)} y1={T} y2={H - B} stroke="#171717" strokeOpacity="0.35" />
            <motion.path key={id} d={path} fill="none" stroke="#171717" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }} />
            {Object.keys(metric.notes).map((key) => <circle key={key} cx={x(+key)} cy={y(metric.values[+key]!)} r="4" fill="#fff" stroke="#171717" strokeWidth="2" />)}
            <circle cx={x(at)} cy={y(value)} r="6" fill="#f47735" stroke="#fff" strokeWidth="2" />
          </svg>
        )}
        <div className="mt-3 flex items-center justify-between gap-4 text-[0.9375rem]">
          <p className="text-soft">Move along the line. Rings mark a written note.</p>
          <button type="button" onClick={() => setTable(!table)} className="textlink shrink-0">{table ? 'Show chart' : 'Show table'}</button>
        </div>
      </div>
    </DemoFrame>
  )
}
