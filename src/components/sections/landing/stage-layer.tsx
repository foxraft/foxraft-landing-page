/** The three sheets: the application, the data under it, and the test. */
export type LayerId = 'applications' | 'data' | 'evals'

/*
 * What each part of the work sees in the same picture, as one sheet of lines: data joins points, evaluation frames what it
 * checks, and an application carries a route through to its end. Drawn on 1600 by 900, and cropped like the film behind it.
 */
const points = [[250, 640], [420, 300], [600, 520], [760, 210], [860, 600], [1010, 380], [1180, 180], [1240, 620], [1400, 400], [560, 760], [1000, 780]] as const
const joins = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 5], [4, 5], [5, 6], [5, 7], [6, 8], [7, 8], [2, 9], [4, 10], [7, 10], [9, 10], [3, 6]] as const
const frames = [[330, 200, 300, 230], [700, 330, 330, 270], [1110, 210, 240, 190], [480, 610, 200, 150]] as const

const corners = ([x, y, w, h]: readonly [number, number, number, number], c = 44) =>
  `M${x} ${y + c}V${y}H${x + c}M${x + w - c} ${y}H${x + w}V${y + c}M${x + w} ${y + h - c}V${y + h}H${x + w - c}M${x + c} ${y + h}H${x}V${y + h - c}`

export function StageLayer({ id }: { id: LayerId }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="5" className="absolute inset-0 size-full" aria-hidden="true">
      {id === 'data' && (
        <>
          <path d={joins.map(([a, b]) => `M${points[a].join(' ')}L${points[b].join(' ')}`).join('')} opacity=".65" />
          {points.map(([x, y]) => <circle key={x} cx={x} cy={y} r="13" fill="currentColor" stroke="none" />)}
          <circle cx="1010" cy="380" r="34" />
        </>
      )}
      {id === 'evals' && (
        <>
          {frames.map((frame) => <path key={frame[0]} d={corners(frame)} />)}
          <path d="M865 405V525M805 465H925" />
          <path d="M630 315H700M1030 465H1110V400M680 685H865V600" opacity=".65" />
        </>
      )}
      {id === 'applications' && (
        <>
          <path d="M240 450H460C540 450 540 250 620 250H900C980 250 980 450 1060 450H1360M460 450C540 450 540 650 620 650H900C980 650 980 450 1060 450" />
          {[[240, 450], [620, 250], [900, 250], [620, 650], [900, 650]].map(([x, y]) => <path key={`${x} ${y}`} d={`M${x! - 26} ${y! - 26}h52v52h-52ZM${x! - 12} ${y}l9 10 16-19`} />)}
          <path d="M1318 408 1360 450 1318 492" />
        </>
      )}
    </svg>
  )
}
