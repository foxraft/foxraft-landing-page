import clsx from 'clsx'
import { FOX_HEAD_PATH } from '@/components/brand/logo'
import type { ProductId } from '@/types'

/*
 * One line of work, cut into three drawings of the same size: scattered records join up (Span), one of three options is
 * chosen (Bearing), and the steps are carried out until there's a result (Den). The line leaves each drawing at the height
 * it enters the next, so side by side they read as one. The orange mark in each is what that product adds.
 */
const MID = 60

const systems = [[14, 26], [14, 92], [66, 56], [112, 16], [106, 104]] as const
const options = [{ y: 22, to: 128 }, { y: MID, to: 168 }, { y: 98, to: 204 }]
const steps = [[34, MID], [104, 22], [104, MID], [104, 98], [174, MID]] as const

/** The route through each drawing. It turns orange when the entry is pointed at or focused. */
const routes: Record<ProductId, string> = {
  span: `M14 26 66 56 190 ${MID}M14 92 66 56M112 16 190 ${MID}M106 104 190 ${MID}M190 ${MID}H300`,
  bearing: `M-1 ${MID}H40V22H66M128 22H246V${MID}H300`,
  den: `M-1 ${MID}H34M34 ${MID}H64V22H142V${MID}H174M64 ${MID}H142M64 ${MID}V98H142V${MID}M174 ${MID}H244`,
}

/** The single way through each drawing that the signal takes. */
const signals: Record<ProductId, string> = {
  span: `M14 26 66 56 190 ${MID}H300`,
  bearing: `M-1 ${MID}H40V22H246V${MID}H300`,
  den: `M-1 ${MID}H64V22H142V${MID}H244`,
}

/** `lit` keeps the route orange, with a signal running along it. */
export function ProductLine({ id, lit, className }: { id: ProductId; lit?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 300 120" fill="none" className={clsx('overflow-visible [stroke-width:1.5]', className)} aria-hidden="true">
      <path d={routes[id]} className="stroke-edge" />
      {id === 'span' && <path d="M14 26 112 16M14 92 106 104" className="stroke-edge" />}
      {id === 'bearing' && <path d={`M40 ${MID}H66M40 ${MID}V98H66`} className="stroke-edge" />}
      {lit && <><path d={routes[id]} className="stroke-fox" /><path d={signals[id]} pathLength="100" className="pulse stroke-ink [stroke-width:2.5] motion-reduce:hidden" /></>}
      <path d={routes[id]} pathLength="100" strokeDasharray="100 100" className="stroke-fox [stroke-dashoffset:100] transition-[stroke-dashoffset] duration-500 ease-out group-hover/entry:[stroke-dashoffset:0] group-focus-visible/entry:[stroke-dashoffset:0]" />

      {id === 'span' && (
        <>
          {systems.map(([x, y]) => <rect key={y} x={x - 6} y={y - 6} width="12" height="12" className="fill-night stroke-bone" />)}
          <circle cx="190" cy={MID} r="13" className="fill-fox" />
        </>
      )}
      {id === 'bearing' && (
        <>
          {options.map(({ y, to }, i) => <rect key={y} x="66" y={y - 7} width={to - 66} height="14" className={clsx('stroke-bone', i === 0 ? 'fill-bone' : 'fill-night')} />)}
          <path d={`M246 ${MID - 14}L260 ${MID}L246 ${MID + 14}L232 ${MID}Z`} className="fill-fox" />
        </>
      )}
      {id === 'den' && (
        <>
          {steps.map(([x, y]) => (
            <g key={`${x} ${y}`} transform={`translate(${x} ${y})`} className="stroke-bone">
              <rect x="-10" y="-10" width="20" height="20" className="fill-night" />
              <path d="M-4.5 .5-1.5 3.5 4.5-3.5" />
            </g>
          ))}
          <path d={FOX_HEAD_PATH} transform={`translate(238 ${MID - 17}) scale(.4)`} className="fill-fox" />
        </>
      )}
    </svg>
  )
}
