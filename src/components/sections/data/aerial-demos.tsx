'use client'

import clsx from 'clsx'
import { Check } from 'lucide-react'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Sim } from '@/components/ui/sim'

/** Aerial pictures, drawn. All three demos use the same few shapes. */
type Shot = { name: string; flood?: boolean; hole?: boolean; bridge?: boolean; turn: number }
const shots: Shot[] = [
  { name: 'A4', flood: true, turn: 0 }, { name: 'A7', turn: 90 }, { name: 'B1', hole: true, turn: 0 }, { name: 'B5', bridge: true, turn: 0 },
  { name: 'C2', hole: true, turn: 180 }, { name: 'C6', bridge: true, flood: true, turn: 180 }, { name: 'D3', turn: 0 }, { name: 'D8', flood: true, hole: true, turn: 180 },
]
const searches = [
  { name: 'Roads under water', fits: (shot: Shot) => shot.flood }, { name: 'Damaged roofs', fits: (shot: Shot) => shot.hole },
  { name: 'Bridges', fits: (shot: Shot) => shot.bridge },
]

function Aerial({ shot: { flood, hole, bridge, turn } }: { shot: Shot }) {
  return (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" className="block aspect-[4/3] w-full bg-night" aria-hidden="true">
      <g transform={`rotate(${turn} 80 60)${turn === 90 ? ' translate(80 60) scale(1.4) translate(-80 -60)' : ''}`} fill="none">
        <path d="M0 78H160M104 0V78" className="stroke-seam" strokeWidth="13" /><path d="M0 78H160M104 0V78" className="stroke-ash" strokeWidth="1" strokeDasharray="6 5" />
        {bridge && <><path d="M36 -10C50 30 20 80 44 130" className="stroke-edge" strokeWidth="24" /><path d="M14 71H62M14 85H62" className="stroke-bone" strokeWidth="2.5" /><path d="M14 78H62" className="stroke-seam" strokeWidth="11" /></>}
        {flood && <path d="M70 130C60 96 78 66 110 66S156 84 170 62V130Z" className="fill-edge" />}
        {[[62, 14, 28, 20], [62, 42, 24, 20], [122, 12, 26, 30], [122, 48, 24, 16]].map(([x, y, w, h], i) => <g key={i}><path d={`M${x} ${y}h${w}v${h}h${-w!}Z`} className="fill-raised stroke-ash" /><path d={`M${x} ${y! + h! / 2}h${w}`} className="stroke-ash" /></g>)}
        {hole && <path d="M126 16l14 4 4 10-8 8-10-6Z" className="fill-fox" />}
      </g>
    </svg>
  )
}

function Search() {
  const [at, setAt] = useState(0)
  const { name, fits } = searches[at]!
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Search for" className="flex flex-wrap gap-2">{searches.map((search, i) => <button key={search.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={clsx('min-h-11 rounded-md px-4 text-[0.9375rem] font-medium', i === at ? 'bg-fox' : 'bg-white hover:bg-seam')}>{search.name}</button>)}</div>
        <p aria-live="polite" className="text-[0.9375rem] text-soft">{shots.filter(fits).length} of {shots.length} pictures</p>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {shots.map((shot) => { const fit = Boolean(fits(shot)); return <li key={shot.name} className={clsx('overflow-hidden rounded-md ring-2 transition', fit ? 'ring-fox' : 'ring-seam')}><div className={clsx('transition-opacity', !fit && 'opacity-35')}><Aerial shot={shot} /></div><p className="flex items-center justify-between bg-white px-2.5 py-1.5 text-sm">{shot.name}{fit && <><Check size={15} aria-hidden="true" /><span className="sr-only">{name}</span></>}</p></li> })}
      </ul>
    </>
  )
}

/** `real` is whether the roof is damaged. `sure` is how sure the sample model is. */
const roofs = [
  { x: 34, y: 30, w: 74, h: 50, real: true, sure: 94 }, { x: 140, y: 26, w: 60, h: 58, real: false, sure: 22 }, { x: 236, y: 34, w: 82, h: 46, real: true, sure: 71 },
  { x: 372, y: 28, w: 64, h: 54, real: false, sure: 58 }, { x: 470, y: 30, w: 92, h: 50, real: true, sure: 88 }, { x: 40, y: 168, w: 62, h: 66, real: false, sure: 35 },
  { x: 136, y: 172, w: 92, h: 56, real: true, sure: 43 }, { x: 262, y: 166, w: 58, h: 62, real: false, sure: 76 }, { x: 374, y: 170, w: 86, h: 58, real: true, sure: 82 }, { x: 496, y: 168, w: 62, h: 64, real: true, sure: 29 },
]
function Detector() {
  const [limit, setLimit] = useState(50)
  const id = useId()
  const flagged = roofs.filter(({ sure }) => sure >= limit)
  const found = flagged.filter(({ real }) => real).length
  const counts = [['Found', found], ['Missed', roofs.filter(({ real }) => real).length - found], ['False alarms', flagged.length - found]] as const
  return (
    <div className="grid gap-6 lg:grid-cols-[2.3fr_1fr]">
      <svg viewBox="0 0 600 264" fill="none" className="h-auto w-full rounded-md bg-deck" role="img" aria-label={`Ten roofs from above. The model flags ${flagged.length} as damaged.`}>
        <path d="M0 124H600M346 0V264" className="stroke-seam" strokeWidth="26" /><path d="M0 124H600M346 0V264" className="stroke-ash" strokeDasharray="12 10" />
        {roofs.map(({ x, y, w, h, real, sure }) => (
          <g key={`${x}${y}`}>
            <path d={`M${x} ${y}h${w}v${h}h${-w}ZM${x} ${y + h / 2}h${w}`} className="fill-raised stroke-ash" />
            {real && <path d={`M${x + 12} ${y + 10}l18 3 6 14-12 10-14-8Z`} className="fill-coal stroke-ash" />}
            {sure >= limit && <path d={`M${x - 8} ${y - 8}h${w + 16}v${h + 16}h${-w - 16}Z`} className={real ? 'stroke-fox' : 'stroke-bone'} strokeWidth="3.5" strokeDasharray={real ? undefined : '8 6'} />}
          </g>
        ))}
      </svg>
      <div>
        <label htmlFor={id} className="flex justify-between gap-4 font-medium">Flag when sure by <span>{limit}%</span></label>
        <input id={id} type="range" min={20} max={95} step={5} value={limit} onChange={(event) => setLimit(Number(event.target.value))} className="range mt-3" style={{ '--at': `${((limit - 20) / 75) * 100}%` } as React.CSSProperties} />
        <dl aria-live="polite" className="mt-4 border-t border-line">{counts.map(([name, count]) => <div key={name} className="flex items-baseline justify-between border-b border-line py-3"><dt className="text-soft">{name}</dt><dd className="text-head">{count}</dd></div>)}</dl>
        <p className="mt-4 text-[0.9375rem] text-soft">A solid frame is right. A dashed one is a false alarm.</p>
      </div>
    </div>
  )
}

/** The model's first guesses. Two are wrong, and `truth` is what a person would change them to. */
const guesses = [
  { guess: 'Road', d: 'M0 108H600V142H0Z' }, { guess: 'Warehouse', d: 'M40 26H236V84H40Z' }, { guess: 'Parking lot', truth: 'Sports field', d: 'M392 24H560V86H392Z' },
  { guess: 'Trees', d: 'M44 170H214V238H44Z' }, { guess: 'Lake', truth: 'Solar panels', d: 'M300 168H556V240H300Z' },
]
function Labels() {
  const [done, setDone] = useState<Record<number, string>>({})
  const count = Object.keys(done).length
  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <svg viewBox="0 0 600 264" fill="none" className="h-auto w-full self-center rounded-md bg-deck" role="img" aria-label="Five areas seen from above, each with a numbered outline">
        <path d="M0 125H600" className="stroke-seam" strokeWidth="26" /><path d="M0 125H600" className="stroke-ash" strokeDasharray="12 10" />
        <path d="M48 34H228V76H48ZM48 55H228M93 34V76M138 34V76M183 34V76" className="fill-raised stroke-ash" />
        <path d="M402 32H550V78H402ZM476 32V78M402 44H418V66H402M550 44H534V66H550" className="stroke-ash" /><circle cx="476" cy="55" r="10" className="stroke-ash" />
        {[62, 92, 122, 152, 184].map((x, i) => <g key={x}><circle cx={x} cy={190 + (i % 2) * 24} r="17" className="fill-raised stroke-ash" /><circle cx={x + 10} cy={218 - (i % 2) * 28} r="11" className="fill-raised stroke-ash" /></g>)}
        {[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((c) => <path key={`${r}${c}`} d={`M${310 + c * 40} ${176 + r * 20}h34v14h-34Z`} className="fill-raised stroke-ash" />))}
        {guesses.map(({ d }, i) => { const [, x, y] = d.match(/M(\d+) (\d+)/)!; return <g key={d}><path d={d} className={done[i] ? 'stroke-fox' : 'stroke-bone'} strokeWidth="3" strokeDasharray={done[i] ? undefined : '8 6'} /><path d={`M${x} ${y}h28v28h-28Z`} className={done[i] ? 'fill-fox' : 'fill-bone'} /><text x={Number(x) + 14} y={Number(y) + 21} textAnchor="middle" className="fill-coal text-[19px] font-medium">{i + 1}</text></g> })}
      </svg>
      <div>
        <ol className="border-t border-line">
          {guesses.map(({ guess, truth }, i) => (
            <li key={guess} className="flex min-h-15 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-line py-2">
              <span>{i + 1}. {done[i] ?? guess}{done[i] && done[i] !== guess && <span className="text-soft"> (was {guess.toLowerCase()})</span>}</span>
              {done[i]
                ? <span className="flex items-center gap-2 text-[0.9375rem] text-soft"><Check size={16} aria-hidden="true" />Checked</span>
                : <button type="button" onClick={() => setDone({ ...done, [i]: truth ?? guess })} className="min-h-11 rounded-md px-3 text-[0.9375rem] font-medium ring-1 ring-inset ring-edge hover:ring-ink">{truth ? `Change to ${truth.toLowerCase()}` : 'Accept'}<span className="sr-only">, area {i + 1}</span></button>}
            </li>
          ))}
        </ol>
        <p className="mt-4 flex min-h-11 items-center justify-between gap-4 text-[0.9375rem] text-soft"><span aria-live="polite">{count} of {guesses.length} checked</span><button type="button" aria-disabled={!count} onClick={() => setDone({})} className="min-h-11 px-2 font-medium text-ink underline decoration-fox decoration-2 underline-offset-4 aria-disabled:cursor-default aria-disabled:text-soft aria-disabled:no-underline">Start again</button></p>
      </div>
    </div>
  )
}

const demos = [
  { name: 'Find the pictures that matter', text: 'Search a large collection in plain words.', body: <Search />, thumb: <path d="M10 14h26v20H10ZM44 14h26v20H44ZM78 14h26v20H78ZM10 42h26v20H10ZM44 42h26v20H44ZM78 42h26v20H78Z" />, mark: <path d="M44 14h26v20H44ZM78 42h26v20H78Z" /> },
  { name: 'See what a model misses', text: 'Move the limit, and watch misses trade places with false alarms.', body: <Detector />, thumb: <path d="M8 38H106M14 14h26v14H14ZM54 12h20v18H54ZM84 46h20v16H84Z" />, mark: <path d="M48 6h32v30H48Z" /> },
  { name: 'Check labels, don’t draw them', text: 'The model goes first. A person accepts or corrects.', body: <Labels />, thumb: <path d="M12 12h40v24H12ZM66 20h38M66 44h38M12 46h40v18H12Z" />, mark: <path d="m62 56 8 8 16-16" strokeWidth="4" /> },
]

/** Three small working demos: the chosen one large, and all three to pick from below it. */
export function AerialDemos() {
  const [at, setAt] = useState(0)
  const id = useId()
  const list = useRef<HTMLDivElement>(null)
  const onKey = (event: KeyboardEvent) => {
    const to = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at - 1, ArrowUp: at - 1, Home: 0, End: demos.length - 1 }[event.key]
    if (to === undefined) return
    event.preventDefault()
    const next = (to + demos.length) % demos.length
    setAt(next)
    list.current?.querySelectorAll('button')[next]?.focus()
  }
  const demo = demos[at]!
  return (
    <div className="mt-12 lg:mt-16">
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${at}`} className="night flex flex-col rounded-xl p-4 sm:p-8 lg:min-h-[43rem] lg:p-10">
        <h3 className="text-title font-normal">{demo.name}</h3>
        <p className="mb-8 mt-3 text-lead text-soft">{demo.text}</p>
        <div key={at} className="page-enter my-auto">{demo.body}</div>
        <Sim className="mt-7">Sample data. The areas are drawings, not real places</Sim>
      </div>
      <div ref={list} role="tablist" aria-label="Demos" onKeyDown={onKey} className="mt-3 grid gap-3 sm:grid-cols-3">
        {demos.map(({ name, thumb, mark }, i) => (
          <button key={name} type="button" role="tab" id={`${id}-${i}`} aria-selected={i === at} aria-controls={`${id}-panel`} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)} className={clsx('flex items-center gap-4 rounded-xl p-3 text-left transition-colors sm:flex-col sm:items-stretch', i === at ? 'bg-fox' : 'bg-paper hover:bg-line')}>
            <span className="night block shrink-0 rounded-lg p-2 max-sm:w-24 sm:p-5"><svg viewBox="0 0 114 76" fill="none" strokeWidth="2" className="mx-auto h-auto w-full max-w-44 stroke-ash" aria-hidden="true">{thumb}<g className="stroke-fox">{mark}</g></svg></span>
            <span className="font-medium sm:px-2 sm:pb-2 sm:text-sub">{name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
