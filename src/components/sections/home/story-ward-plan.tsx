import clsx from 'clsx'
import type { ReactNode } from 'react'
import { hospital, type ResponseId } from '@/data/hospital'
import { readyAt, wards, type Bed } from '@/data/stories'

/** Which beds each response frees. */
const frees: Record<ResponseId, Bed> = { rides: 'cleared', ward: 'closed', transfer: 'movable' }

export type Look = Exclude<Bed, 'cleared' | 'movable'> | 'soon' | 'ready'

/** Five wards and the emergency department, from above, at an hour of the evening. `brief` leaves out the names and notes of the wards. */
export function WardPlan({ response, hour, waiting, brief }: { response: ResponseId; hour: number; waiting: number; brief?: boolean }) {
  // The beds this response frees, in the order it frees them.
  const freed = wards.flatMap((ward) => ward.beds.flatMap((bed, i) => (bed === frees[response] ? [`${ward.name} ${i}`] : [])))
  const look = (ward: string, bed: Bed, i: number): Look => {
    const turn = freed.indexOf(`${ward} ${i}`)
    if (turn >= 0) return readyAt[response][turn]! <= hour ? 'ready' : 'soon'
    return bed === 'cleared' || bed === 'movable' ? 'taken' : bed
  }
  const rooms = wards.map((ward, n) => <Room key={ward.name} name={brief ? undefined : ward.name} side={n < 2 ? 'top' : n < 3 ? 'turn' : 'bottom'} note={!brief && ward.name === 'Ward 6' && response !== 'ward' ? 'Closed' : undefined} looks={ward.beds.map((bed, i) => look(ward.name, bed, i))} />)
  return (
    <div className={clsx('grid grid-cols-2 sm:grid-cols-3 sm:gap-y-9', brief ? 'gap-y-2 max-sm:items-end' : 'gap-y-5')}>
      {rooms.slice(0, 3)}
      <Emergency waiting={waiting} note={brief ? undefined : `${waiting} waiting`} />
      {rooms.slice(3)}
    </div>
  )
}

/** What the beds look like, for the looks a drawing needs explained. */
export function BedKey({ looks, className }: { looks: readonly (readonly [look: Look, name: string])[]; className?: string }) {
  return (
    <ul className={clsx('flex flex-wrap gap-x-6 gap-y-2 text-sm text-soft', className)}>
      {looks.map(([look, name]) => (
        <li key={look} className="flex items-center gap-2"><svg viewBox="-1 -1 22 34" aria-hidden="true" className="h-6"><BedMark look={look} /></svg>{name}</li>
      ))}
    </ul>
  )
}

/** A bed from above, 20 by 32, with its head at the top. */
function BedMark({ look }: { look: Look }) {
  return (
    <g className="[&>*]:transition-[fill,stroke] [&>*]:duration-300">
      <path d="M0 0H20V32H0Z" strokeWidth="1.5" strokeDasharray={look === 'closed' || look === 'soon' ? '3 2.5' : undefined} className={clsx(look === 'taken' && 'fill-white stroke-line', look === 'free' && 'fill-none stroke-ink', look === 'soon' && 'fill-white stroke-fox', look === 'ready' && 'fill-fox stroke-fox', look === 'closed' && 'fill-none stroke-edge')} />
      <path d="M4 4H16V9H4Z" strokeWidth="1.25" className={clsx(look === 'free' ? 'fill-none stroke-ink' : 'stroke-none', look === 'ready' && 'fill-coal', (look === 'taken' || look === 'soon') && 'fill-edge', look === 'closed' && 'fill-line')} />
      <path d="M0 14H20V32H0Z" className={look === 'taken' || look === 'soon' ? 'fill-[#474d51]' : 'fill-transparent'} />
    </g>
  )
}

/** Where a room sits. Its door faces the corridor: below the top row, above the bottom one. `turn` is in the top row, except on a phone. */
type Side = 'top' | 'bottom' | 'turn'

/** Four walls and an open door. */
function Walls({ children, label, note, side }: { children: ReactNode; label?: string; note?: string; side: Side }) {
  return (
    <div className={clsx('flex flex-col gap-1.5', side === 'bottom' && 'sm:flex-col-reverse')}>
      {label && <p className="flex justify-between gap-2 pr-5 text-sm"><span className="font-medium">{label}</span><span className="whitespace-nowrap text-soft max-[22rem]:hidden">{note}</span></p>}
      <svg viewBox="0 0 214 108" fill="none" aria-hidden="true" className={clsx('block w-full overflow-visible', side === 'bottom' && '-scale-y-100', side === 'turn' && 'max-sm:-scale-y-100')}>
        <path d="M122 107H213V1H1V107H92" strokeWidth="2" className="stroke-edge" />
        <path d="M122 107V77A30 30 0 0 0 92 107" strokeWidth="1" className="stroke-edge" />
        {children}
      </svg>
    </div>
  )
}

/** Six beds along the far wall, and three on each side of the door. */
function Room({ name, looks, note, side }: { name?: string; looks: Look[]; note?: string; side: Side }) {
  return (
    <Walls label={name} note={note} side={side}>
      {looks.map((look, i) => (
        <g key={i} transform={i < 6 ? `translate(${12 + i * 34} 7)` : `translate(${i < 9 ? 28 + (i - 6) * 28 : 150 + (i - 9) * 28} 101) rotate(180)`}><BedMark look={look} /></g>
      ))}
    </Walls>
  )
}

/** The 14 patients, counted from the top left (the room is drawn upside down). A filled mark has no bed yet. */
function Emergency({ waiting, note }: { waiting: number; note?: string }) {
  return (
    <Walls label="Emergency" note={note} side="bottom">
      {Array.from({ length: hospital.waiting }, (_, i) => (
        <circle key={i} cx={23 + (i % 7) * 28} cy={54 - Math.floor(i / 7) * 28} r="8" strokeWidth="1.5" className={clsx('transition-[fill,stroke] duration-300', i < waiting ? 'fill-fox stroke-fox' : 'fill-transparent stroke-edge')} />
      ))}
    </Walls>
  )
}
