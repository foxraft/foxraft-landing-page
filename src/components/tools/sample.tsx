import clsx from 'clsx'
import { Copy, Minus, Plus, Shuffle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '@/components/button'
import { Mark } from '@/components/mark'
import { Rolling } from '@/components/rolling'
import { Segmented } from '@/components/segmented'
import { Slider } from '@/components/slider'
import { copy } from '@/lib/copy'
import { announce } from '@/lib/news'
import { seeded } from '@/lib/random'
import { MOST, mostWrong, toCheck } from '@/lib/sampling'

const SQUARES = 240
const random = seeded(5)
/** The order the squares light up in, so the picture looks like a random pick. */
const order = Array.from({ length: SQUARES }, (_, i) => ({ i, at: random() })).sort((a, b) => a.at - b.at).map(({ i }) => i)
const place = order.reduce<number[]>((all, square, rank) => ((all[square] = rank), all), [])

const count = (n: number) => n.toLocaleString('en-US')

function draw(total: number, many: number) {
  const numbers = new Set<number>()
  const spin = new Uint32Array(1)
  while (numbers.size < many) {
    crypto.getRandomValues(spin)
    // Skip the few values that would make low numbers slightly more likely.
    if (spin[0]! < Math.floor(2 ** 32 / total) * total) numbers.add((spin[0]! % total) + 1)
  }
  return [...numbers].sort((a, b) => a - b)
}

export function Sample() {
  const [total, setTotal] = useState(400)
  const [limit, setLimit] = useState(5)
  const [sure, setSure] = useState<'0.9' | '0.95' | '0.99'>('0.95')
  const [found, setFound] = useState(0)
  const [picked, setPicked] = useState<number[] | null>(null)

  const confidence = Number(sure)
  const allowed = Math.floor((total * limit) / 100)
  const check = useMemo(() => toCheck(total, allowed, confidence), [total, allowed, confidence])
  const wrong = Math.min(found, check)
  const worst = useMemo(() => mostWrong(total, check, wrong, confidence), [total, check, wrong, confidence])
  const more = useMemo(() => toCheck(total, allowed, confidence, wrong) - check, [total, allowed, confidence, wrong, check])
  const percent = Math.round(confidence * 100)
  const accept = wrong === 0
  const sendBack = wrong / check > limit / 100

  const change = (act: () => void) => {
    act()
    setFound(0)
    setPicked(null)
  }
  const lit = Math.max(1, Math.round((check / total) * SQUARES))
  const dark = wrong ? Math.max(1, Math.round((wrong / check) * lit)) : 0

  return (
    <div className="grid gap-x-20 gap-y-14 lg:grid-cols-2">
      <div className="space-y-6">
        <Slider label="How many you got back" value={total} onChange={(n) => change(() => setTotal(n))} min={20} max={MOST} step={20} />
        <Slider label="Wrong ones you could live with" value={limit} onChange={(n) => change(() => setLimit(n))} min={1} max={10} show={(n) => `${n} in 100`} />
        <div>
          <p className="mb-3">How sure you want to be</p>
          <Segmented label="How sure you want to be" className="max-w-sm grid-cols-3" options={[{ value: '0.9', label: '90%' }, { value: '0.95', label: '95%' }, { value: '0.99', label: '99%' }]} value={sure} onChange={(next) => change(() => setSure(next))} />
        </div>
        <div aria-hidden="true" className="grid grid-cols-[repeat(24,1fr)] gap-[3px] pt-4">
          {Array.from({ length: SQUARES }, (_, i) => {
            const rank = place[i]!
            return <span key={i} className={clsx('aspect-square transition-colors duration-300', rank < dark ? 'bg-black' : rank < lit ? 'bg-white' : 'shadow-[inset_0_0_0_1px_var(--line)]')} style={{ transitionDelay: `${(i % 24) * 6}ms` }} />
          })}
        </div>
      </div>

      <div className="flex flex-col">
        <p className="text-hero font-semibold whitespace-nowrap">Check <Rolling value={check} /></p>
        <p className="mt-4 max-w-[30em] text-lead">
          Pick {count(check)} of the {count(total)} at random. If every one is right, you can be {percent}% sure that {mostWrong(total, check, 0, confidence) === 0 ? 'none of them are wrong' : `no more than ${count(mostWrong(total, check, 0, confidence))} of the ${count(total)} are wrong`}.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => setPicked(draw(total, check))}><Shuffle className="size-5" aria-hidden="true" /> {picked ? 'Pick again' : 'Pick them for me'}</Button>
          {picked && <Button look="line" onClick={async () => announce((await copy(picked.join(', '))) ? 'Numbers copied' : 'Couldn’t copy the numbers')}><Copy className="size-5" aria-hidden="true" /> Copy the numbers</Button>}
        </div>
        {picked && <p tabIndex={0} aria-label="Numbers to check" className="mt-5 max-h-36 overflow-y-auto border-2 border-black p-4 leading-relaxed tabular-nums">{picked.join(', ')}</p>}

        <div data-tone="black" className="mt-9 bg-bg p-6 text-fg sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <p className="text-head font-semibold">How many were wrong?</p>
            <div className="flex items-center">
              <button type="button" aria-label="One fewer" disabled={wrong === 0} onClick={() => setFound(wrong - 1)} className="grid size-12 place-items-center shadow-[inset_0_0_0_1px_var(--line)] hover:bg-white hover:text-black disabled:opacity-35"><Minus aria-hidden="true" /></button>
              <output className="w-16 text-center text-big font-semibold">{wrong}</output>
              <button type="button" aria-label="One more" disabled={wrong >= check} onClick={() => setFound(wrong + 1)} className="grid size-12 place-items-center shadow-[inset_0_0_0_1px_var(--line)] hover:bg-white hover:text-black disabled:opacity-35"><Plus aria-hidden="true" /></button>
            </div>
          </div>
          <div role="status" className="mt-6 flex min-h-28 items-start gap-5 border-t border-line pt-6">
            <Mark done={accept} className="w-11" />
            <div>
              <p className="text-head font-semibold">{accept ? 'Accept the batch.' : sendBack ? 'Send it back.' : `Check ${count(more)} more.`}</p>
              <p className="mt-1 text-soft">
                {accept ? 'It’s within what you said you could live with.'
                  : sendBack ? `About ${count(Math.round((wrong / check) * total))} of the ${count(total)} are probably wrong, and it could be up to ${count(worst)}.`
                  : `If those are all right, accept it. For now, up to ${count(worst)} of the ${count(total)} could be wrong.`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
