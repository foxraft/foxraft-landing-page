import clsx from 'clsx'
import { Link2, Plus } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { Button } from '@/components/button'
import { Rolling } from '@/components/rolling'
import { Segmented } from '@/components/segmented'
import { Slider } from '@/components/slider'
import { addNote, editBrief } from '@/lib/brief'
import { cost, currencies, money, type CostInput, type Currency } from '@/lib/cost'
import { copy } from '@/lib/copy'
import { announce } from '@/lib/news'

const START: CostInput = { currency: 'USD', volume: 400, minutes: 7, rate: currencies.USD.rate.start, redo: 12, software: currencies.USD.software.start }
const MOST = { volume: 5000, minutes: 60, redo: 50 }

/** Reads the numbers back out of a shared link. Anything odd is ignored. */
function fromLink(search: string): CostInput | null {
  const query = new URLSearchParams(search)
  const currency = query.get('c') as Currency
  if (!Object.hasOwn(currencies, currency ?? '')) return null
  const { rate, software } = currencies[currency]
  const read = (key: string, min: number, max: number) => {
    const value = Number(query.get(key))
    return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min
  }
  return { currency, volume: read('n', 10, MOST.volume), minutes: read('m', 1, MOST.minutes), rate: read('r', rate.min, rate.max), redo: read('a', 0, MOST.redo), software: read('s', 0, software.max) }
}

export function Cost() {
  const quoteId = useId()
  const [input, setInput] = useState(START)
  const [quote, setQuote] = useState('')
  const { currency, volume, minutes, rate, redo, software } = input
  const range = currencies[currency]
  const now = cost(input)
  const change = (part: Partial<CostInput>) => setInput({ ...input, ...part })

  useEffect(() => {
    const shared = fromLink(location.search)
    if (shared) setInput(shared)
  }, [])

  const offered = Number(quote.replace(/[^\d.]/g, ''))
  const saving = offered > 0 ? (now.each - offered) * volume : null
  const rows = [
    { name: 'People’s time', amount: now.people, fill: 'bg-black' },
    { name: 'Doing it again', amount: now.again, fill: 'hatch border-2 border-black' },
    { name: 'Software', amount: now.software, fill: 'bg-fox' },
  ]

  const share = async () => {
    const link = `${location.origin}${location.pathname}?${new URLSearchParams({ c: currency, n: String(volume), m: String(minutes), r: String(rate), a: String(redo), s: String(software) })}#cost`
    announce((await copy(link)) ? 'Link copied' : 'Couldn’t copy the link')
  }

  return (
    <div className="grid gap-x-20 gap-y-14 lg:grid-cols-2">
      <div className="space-y-5">
        <Segmented
          label="Currency" className="mb-8 max-w-sm grid-cols-4" options={(Object.keys(currencies) as Currency[]).map((code) => ({ value: code, label: code }))} value={currency}
          onChange={(code) => { change({ currency: code, rate: currencies[code].rate.start, software: currencies[code].software.start }); setQuote('') }}
        />
        <Slider label="How many a month" value={volume} onChange={(volume) => change({ volume })} min={10} max={MOST.volume} step={10} />
        <Slider label="Minutes on each one" value={minutes} onChange={(minutes) => change({ minutes })} min={1} max={MOST.minutes} show={(n) => `${n} min`} />
        <Slider label="What an hour of that person costs you" value={rate} onChange={(rate) => change({ rate })} min={range.rate.min} max={range.rate.max} step={range.rate.step} show={(n) => money(n, currency, false)} />
        <Slider label="How many have to be done again" value={redo} onChange={(redo) => change({ redo })} min={0} max={MOST.redo} show={(n) => `${n}%`} />
        <Slider label="Software for it, a month" value={software} onChange={(software) => change({ software })} min={0} max={range.software.max} step={range.software.step} show={(n) => money(n, currency, false)} />
      </div>

      <div className="flex flex-col">
        <p className="text-head font-semibold">Each one costs you</p>
        <p className="text-hero font-semibold"><Rolling value={now.each} format={(n) => money(n, currency)} /></p>
        <div aria-hidden="true" className="mt-8 flex h-16 [&>*]:transition-[width] [&>*]:duration-500 [&>*]:ease-out">
          {rows.map(({ name, amount, fill }) => <div key={name} className={clsx(fill, !amount && 'border-0!')} style={{ width: `${(amount / now.month) * 100}%` }} />)}
        </div>
        <dl className="mt-5">
          {rows.map(({ name, amount, fill }) => (
            <div key={name} className="flex items-center gap-4 border-b border-line py-3">
              <span aria-hidden="true" className={clsx('size-4 shrink-0', fill)} />
              <dt className="grow">{name}</dt>
              <dd className="font-medium tabular-nums">{money(amount / volume, currency)} each</dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-4 py-4 text-lead font-semibold">
            <dt>All together, a month</dt>
            <dd><Rolling value={Math.round(now.month)} format={(n) => money(n, currency, false)} /></dd>
          </div>
        </dl>

        <div className="mt-3 bg-black p-6 text-white sm:p-7" data-tone="black">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-lead">
            <label htmlFor={quoteId}>If someone quoted you</label>
            <input id={quoteId} value={quote} onChange={(event) => setQuote(event.target.value)} inputMode="decimal" placeholder={money(now.each * 0.6, currency)} autoComplete="off" className="w-32 border-b-2 border-fox bg-transparent py-1 text-center text-head font-semibold outline-none focus:bg-tint" />
            <span>each</span>
          </div>
          <p role="status" className="mt-3 min-h-[1.5em] text-soft">
            {saving === null ? 'Type a price per result to compare it.' : Math.abs(saving) < 1 ? 'You’d pay about the same as now.' : saving > 0 ? <>You’d save <strong className="text-white">{money(saving, currency, false)} a month</strong>, before the time you spend checking.</> : <>You’d pay <strong className="text-white">{money(-saving, currency, false)} a month more</strong> than now.</>}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => { editBrief({ volume }); addNote('Costs us today: ', `${money(now.each, currency)} each`); announce('Added to your brief') }}><Plus className="size-5" aria-hidden="true" /> Add this to my brief</Button>
          <Button look="line" onClick={share}><Link2 className="size-5" aria-hidden="true" /> Copy a link to these numbers</Button>
        </div>
      </div>
    </div>
  )
}
