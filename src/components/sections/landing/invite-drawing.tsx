import type { CSSProperties } from 'react'
import { FOX_HEAD_PATH, FOX_LEGS_PATH } from '@/components/brand/logo'
import { Live } from '@/components/drawing/live'
import css from './invite-drawing.module.css'

/** The mark from the logo, cut down the middle and across: two ears, two cheeks and two legs. */
const pieces = [
  { d: 'M0 0 30.9 23.6 0 29.1Z', x: -46, y: -26, r: -38 },
  { d: 'M100 0 69.1 23.6 100 29.1Z', x: 40, y: -30, r: 44 },
  { d: 'M0 29.1 30.9 23.6H50V85.4Z', x: -30, y: 10, r: -14 },
  { d: 'M100 29.1 69.1 23.6H50V85.4Z', x: 34, y: 2, r: 18 },
  { d: 'M-1.8 112.7 29.5 62.3 44 78.6 22.7 112.7Z', x: -38, y: 20, r: -24 },
  { d: 'M101.8 112.7 70.5 62.3 56 78.6 77.3 112.7Z', x: 42, y: 16, r: 30 },
]
/** Fainter outlines around it, like the rings of a plan. */
const echoes = [1.28, 1.6, 1.98]

/** The fox mark as a line drawing that comes together from six pieces when it's reached. */
export function InviteDrawing({ className }: { className?: string }) {
  return (
    <Live className={className}>
      <svg viewBox="-64 -46 228 210" fill="none" className="h-auto w-full overflow-visible stroke-coal [stroke-linejoin:round] [stroke-width:1.25] [&_path]:[vector-effect:non-scaling-stroke]" aria-hidden="true">
        {echoes.map((scale, i) => (
          <g key={scale} className={css.echo} style={{ '--o': 0.42 - i * 0.12, '--d': `${1500 + i * 180}ms` } as CSSProperties}>
            <g transform={`translate(50 58) scale(${scale}) translate(-50 -58)`}>
              <path d={FOX_HEAD_PATH} />
              <path d={FOX_LEGS_PATH} />
            </g>
          </g>
        ))}
        {pieces.map(({ d, x, y, r }, i) => (
          <path key={d} d={d} className={css.piece} style={{ '--x': `${x}px`, '--y': `${y}px`, '--r': `${r}deg`, '--d': `${200 + i * 70}ms` } as CSSProperties} />
        ))}
      </svg>
    </Live>
  )
}
