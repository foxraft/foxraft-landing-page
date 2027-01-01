import type { ReactNode } from 'react'

const art: Record<'reasons' | 'doors' | 'clock', ReactNode> = {
  // Four reasons leading to one yes.
  reasons: <><path d="M20 50h90l60 70M20 110h90l60 30M20 190h90l60-30M20 250h90l60-70" />{[50, 110, 190, 250].map((y) => <rect key={y} x="12" y={y - 9} width="18" height="18" fill="currentColor" />)}<rect x="170" y="100" width="100" height="100" rx="8" fill="currentColor" /><path d="m196 150 18 18 32-38" strokeWidth="6" className="stroke-fox" /></>,
  // Three ways in, and one file behind them.
  doors: <><path d="M20 90V20h50v70M120 90V20h50v70M220 90V20h50v70M10 90h270M45 90v60l100 50M145 90v110M245 90v60l-100 50" /><circle cx="60" cy="58" r="3" fill="currentColor" /><circle cx="160" cy="58" r="3" fill="currentColor" /><circle cx="260" cy="58" r="3" fill="currentColor" /><rect x="105" y="190" width="80" height="90" rx="6" className="fill-fox stroke-fox" /><path d="M123 218h44M123 236h44M123 254h24" className="stroke-coal" /></>,
  // A day, with an hour given back.
  clock: <><circle cx="145" cy="150" r="125" /><path d="M145 150V25a125 125 0 0 1 108 62z" fill="currentColor" />{[90, 120, 150, 180, 210, 240, 270, 300, 330].map((turn) => <path key={turn} d="M145 35v16" transform={`rotate(${turn} 145 150)`} />)}<path d="M145 150 75 190" strokeWidth="5" /></>,
}

/** A small line drawing beside one of our principles. */
export function Mark({ of }: { of: keyof typeof art }) {
  return <svg viewBox="0 0 290 300" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-44 self-end justify-self-end lg:w-full lg:max-w-72 lg:self-center">{art[of]}</svg>
}
