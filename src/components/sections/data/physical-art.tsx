import clsx from 'clsx'
import { Sim } from '@/components/ui/sim'

/** An outlined limb: a thick line with a thinner one inside it. */
const Limb = ({ d, w = 22 }: { d: string; w?: number }) => <><path d={d} stroke="#171717" strokeWidth={w} /><path d={d} stroke="#ffffff" strokeWidth={w - 4} /></>
const frame = { viewBox: '0 0 400 300', fill: 'none', strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round', className: 'h-auto w-full', 'aria-hidden': true } as const

export const TwoArms = () => (
  <svg {...frame} stroke="#171717">
    <path d="M40 262H360M176 262V120H224V262" fill="#ffffff" />
    <Limb d="M176 130 112 92 78 164 128 216" /><Limb d="M224 130 288 92 322 164 272 216" />
    {[[112, 92], [78, 164], [288, 92], [322, 164]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="8" fill="#171717" />)}
    <path d="M166 76H234V112H166Z" fill="#171717" /><circle cx="186" cy="94" r="7" className="fill-fox" stroke="none" /><circle cx="214" cy="94" r="7" className="fill-fox" stroke="none" />
    <path d="M166 204H234V262H166Z" className="fill-fox" /><path d="M136 208 158 220V240M264 208 242 220V240" strokeWidth="5" />
  </svg>
)
export const Wearable = () => (
  <svg {...frame} stroke="#171717">
    <path d="M128 300V210C128 168 160 150 200 150S272 168 272 210V300" fill="#ffffff" /><circle cx="200" cy="92" r="42" fill="#ffffff" />
    <path d="M157 88C157 34 243 34 243 88Z" className="fill-fox" /><path d="M222 54H262V78H240" fill="#171717" /><circle cx="262" cy="66" r="7" fill="#ffffff" />
    <path d="M160 156 174 300M240 156 226 300M170 222H230" strokeWidth="5" />
    <Limb d="M136 206 92 262 158 276" w={26} /><Limb d="M264 206 308 262 242 276" w={26} />
    <path d="M108 250 116 268M292 250 284 268" strokeWidth="9" className="stroke-fox" />
  </svg>
)
export const YourMachine = () => (
  <svg {...frame} stroke="#171717">
    <path d="M94 88 200 34 306 88V204L200 258 94 204ZM94 88 200 142 306 88M200 142V258" strokeDasharray="7 8" />
    <path d="M152 118 200 94 248 118V174L200 198 152 174Z" className="fill-fox" /><path d="M152 118 200 142 248 118M200 142V198" />
    {[[94, 88], [200, 34], [306, 88], [94, 204], [200, 258], [306, 204]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x! - 6} ${y! - 6}h12v12h-12Z`} fill="#ffffff" />)}
  </svg>
)

const tracks = [
  ['Action', [[0, 29, 'Reach'], [31, 19, 'Grip'], [52, 48, 'Carry']]],
  ['Hand', [[0, 30, 'Open'], [32, 68, 'Closed']]],
  ['Result', [[66, 34, 'Placed']]],
] as const
/** A few seconds of one recording, described on three tracks. */
export function TimelineArt() {
  return (
    <div className="flex h-full flex-col justify-center gap-4 p-5 sm:p-10">
      {tracks.map(([name, parts], row) => (
        <div key={name} className="max-sm:flex max-sm:items-center"><p className="w-12 shrink-0 text-sm text-soft">{name}</p>
          <div className="relative h-10 grow rounded-sm sm:mt-1.5 bg-line sm:h-12">{parts.map(([from, size, word]) => <span key={word} style={{ left: `${from}%`, width: `${size}%` }} className={`absolute inset-y-0 flex items-center truncate rounded-sm px-1.5 text-sm sm:px-3 sm:text-[0.9375rem] ${row === 2 ? 'bg-fox' : 'bg-ink text-white'}`}>{word}</span>)}</div>
        </div>
      ))}
      <Sim className="mt-1">Sample data</Sim>
    </div>
  )
}

/** Recordings kept apart for a test, drawn as a tray of squares with a few pulled out. */
export function HeldBackArt() {
  const held = [3, 11, 16, 26, 29]
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-5 sm:gap-5 sm:p-10">
      <div className="grid grid-cols-8 gap-1.5 sm:gap-2">{Array.from({ length: 32 }, (_, i) => <span key={i} className={clsx('aspect-square rounded-sm', held.includes(i) ? 'bg-fox' : 'bg-ink', i > 23 && 'max-sm:hidden')} />)}</div>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]"><span className="flex items-center gap-2"><span className="size-3 bg-ink" />For training</span><span className="flex items-center gap-2"><span className="size-3 bg-fox" />Kept back for the test</span></div>
      <Sim>Sample data</Sim>
    </div>
  )
}
