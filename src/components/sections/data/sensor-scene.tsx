'use client'

import clsx from 'clsx'
import { AudioLines, Camera, Hand, Move3d, Scan } from 'lucide-react'
import { useState } from 'react'
import { Live } from '@/components/drawing/live'
import { Sim } from '@/components/ui/sim'

const layers = [
  { id: 'camera', icon: Camera, name: 'Camera', text: 'What it looked like', value: 'Frame 412, two views' },
  { id: 'depth', icon: Scan, name: 'Depth', text: 'How far away things are', value: 'Cup at 0.62 m' },
  { id: 'motion', icon: Move3d, name: 'Motion', text: 'Where the arm has been', value: 'Elbow at 74 degrees' },
  { id: 'touch', icon: Hand, name: 'Touch', text: 'How hard it’s holding', value: 'Grip at 2.1 N' },
  { id: 'words', icon: AudioLines, name: 'Words', text: 'What is going on', value: '“Lift the cup by its side”' },
] as const
type Id = (typeof layers)[number]['id']

/** The bench is drawn in isometric. One step is one unit on its top. */
const iso = (x: number, y: number, z = 0): [number, number] => [320 + (x - y) * 0.866, 190 + (x + y) * 0.5 - z]
const poly = (...points: [number, number][]) => `M${points.map((p) => p.join(' ')).join('L')}Z`
const W = 270, D = 230, H = 26
const dots = Array.from({ length: 12 }, (_, i) => Array.from({ length: 10 }, (_, j) => [12 + i * 22, 14 + j * 22] as const)).flat()

const arm = 'M196 272V120L292 62 372 128V176'
const joints = [[196, 120], [292, 62], [372, 128]] as const

/** A robot arm at a bench, and what each sensor adds to the same moment. */
export function SensorScene() {
  const [on, setOn] = useState<Id[]>(['camera', 'motion'])
  const has = (id: Id) => on.includes(id)
  const flip = (id: Id) => setOn(has(id) ? on.filter((x) => x !== id) : [...on, id])
  const show = (id: Id) => clsx('transition-opacity duration-300', !has(id) && 'opacity-0')
  return (
    <div className="night mt-12 grid overflow-hidden rounded-xl lg:mt-16 lg:grid-cols-[1.9fr_1fr]">
      <Live className="flex items-center p-2 sm:p-6">
        <svg viewBox="0 0 640 470" fill="none" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" className="h-auto w-full" role="img" aria-label={`A robot arm lifting a cup at a workbench. Layers shown: ${on.join(', ') || 'none'}.`}>
          <g className="stroke-edge">
            <path d={poly(iso(0, D), iso(W, D), iso(W, D, -H), iso(0, D, -H))} className="fill-paper" />
            <path d={poly(iso(W, 0), iso(W, D), iso(W, D, -H), iso(W, 0, -H))} className="fill-night" />
            <path d={poly(iso(0, 0), iso(W, 0), iso(W, D), iso(0, D))} className="fill-white" />
            {([[8, D], [W, D], [W, 8]] as const).map(([x, y]) => <path key={`${x}${y}`} d={`M${iso(x, y, -H).join(' ')}v64`} />)}
            {/* A parts box at the back, and a tray in front. */}
            <path d={poly(iso(150, 10, 46), iso(210, 10, 46), iso(210, 60, 46), iso(150, 60, 46))} className="fill-paper" />
            <path d={poly(iso(150, 60, 46), iso(210, 60, 46), iso(210, 60), iso(150, 60))} className="fill-paper" />
            <path d={poly(iso(210, 10, 46), iso(210, 60, 46), iso(210, 60), iso(210, 10))} className="fill-night" />
            <path d={poly(iso(160, 150), iso(235, 150), iso(235, 210), iso(160, 210))} />
          </g>
          <g className={show('depth')}>{dots.map(([x, y]) => { const [a, b] = iso(x, y); return <circle key={`${x} ${y}`} cx={a} cy={b} r={1 + (x + y) / 170} className="fill-bone" /> })}</g>
          <g className={clsx(show('motion'), 'stroke-fox')}>
            <path d="M196 120 250 24 330 60V112" strokeWidth="2" strokeDasharray="4 8" className="opacity-80" />
            <path d="M330 112C336 84 352 84 372 176" strokeWidth="2.5" /><path d="M330 112C336 84 352 84 372 176" pathLength={100} className="pulse stroke-bone" strokeWidth="4" />
          </g>
          {/* Each limb is a thick line with a thinner one inside it, which leaves an outline. */}
          <path d="M164 290 196 308 228 290 228 274 196 258 164 274Z" className="fill-night stroke-ink" />
          <path d={arm} className="stroke-ink" strokeWidth="27" /><path d={arm} className="stroke-raised" strokeWidth="23" />
          {joints.map(([x, y]) => <circle key={x} cx={x} cy={y} r="17" className="fill-night stroke-ink" />)}
          {joints.map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" className="fill-ink" />)}
          <path d="M346 176H398V190H346ZM350 190V226M394 190V226" className="fill-raised stroke-ink" strokeWidth="3" />
          <path d="M355 206V246C355 254 389 254 389 246V206" className="fill-night stroke-ink" /><ellipse cx="372" cy="206" rx="17" ry="6" className="fill-night stroke-ink" />
          <g className={clsx(show('motion'), 'stroke-fox')} strokeWidth="2.5"><path d="M258 82A40 40 0 0 0 324 88" /></g>
          <g className={clsx(show('camera'), 'stroke-ink')}>
            <path d="M556 40 318 164V276L430 288 556 52" strokeDasharray="5 6" />
            <path d="M318 180V164H334M414 164H430V180M430 272V288H414M334 276H318V260" strokeWidth="3.5" />
            <path d="M540 26 586 14 594 44 548 56ZM586 20 604 10 610 36 593 38Z" className="fill-night" />
          </g>
          <g className={clsx(show('touch'), 'stroke-fox')} strokeWidth="3">
            <circle cx="350" cy="222" r="6" className="fill-fox" /><circle cx="394" cy="222" r="6" className="fill-fox" />
            <path d="M337 211A17 17 0 0 0 337 233M328 204A28 28 0 0 0 328 240M407 211A17 17 0 0 1 407 233M416 204A28 28 0 0 1 416 240" />
          </g>
          <g className={clsx(show('words'), 'text-[21px] font-medium')}>
            {([['Cup', 436, 236, 62, 'M436 236 392 232'], ['Parts box', 424, 300, 112, ''], ['Tray', 258, 340, 66, '']] as const).map(([word, x, y, w, line]) => <g key={word}>{line && <path d={line} className="stroke-fox" strokeWidth="2" />}<rect x={x} y={y - 17} width={w} height="34" rx="4" className="fill-fox" /><text x={x + w / 2} y={y + 7} textAnchor="middle" className="fill-coal">{word}</text></g>)}
          </g>
        </svg>
      </Live>
      <div className="flex flex-col border-line p-5 max-lg:border-t sm:p-8 lg:border-l">
        <p className="text-sub font-medium">One second of work</p>
        <p className="mt-1.5 text-soft">Switch a sensor on or off.</p>
        <ul className="mt-6 space-y-2">
          {layers.map(({ id, icon: Icon, name, text, value }) => (
            <li key={id}>
              <button type="button" aria-pressed={has(id)} onClick={() => flip(id)} className={clsx('flex min-h-18 w-full items-center gap-4 rounded-lg p-3 text-left ring-1 ring-inset transition-colors', has(id) ? 'bg-white ring-fox' : 'ring-edge hover:ring-ink')}>
                <span className={clsx('grid size-10 shrink-0 place-items-center rounded-md', has(id) ? 'bg-fox' : 'bg-paper')}><Icon size={19} aria-hidden="true" /></span>
                <span><span className="block font-medium">{name}</span><span className="block text-[0.9375rem] text-soft">{has(id) ? value : text}</span></span>
              </button>
            </li>
          ))}
        </ul>
        <Sim className="mt-auto pt-6">Sample data</Sim>
      </div>
    </div>
  )
}
