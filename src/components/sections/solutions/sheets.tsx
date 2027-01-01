/** Four corners of a sheet lying flat, seen from above at an angle. */
const sheet = (y: number) => `M280 ${y}l220 110-220 110L60 ${y + 110}Z`
/** A point on a sheet, from 0 to 1 along its two sides. */
const on = (y: number, a: number, b: number) => `${280 + (a - b) * 220} ${y + (a + b) * 110}`

const dots = [[0.2, 0.25], [0.5, 0.18], [0.8, 0.35], [0.3, 0.6], [0.6, 0.55], [0.5, 0.85], [0.85, 0.75]] as const

/** Three sheets over each other: the facts, the checks, and the decision on top. Coloured by the ground it stands on. */
export function Sheets({ className }: { className?: string }) {
  const [top, middle, bottom] = [20, 150, 280]
  return (
    <svg viewBox="0 0 560 520" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={sheet(bottom)} className="fill-(--sheet)" />
      <path d={`M${dots.slice(0, 6).map(([a, b]) => on(bottom, a, b)).join('L')}M${on(bottom, 0.6, 0.55)}L${on(bottom, 0.85, 0.75)}`} opacity=".6" />
      {dots.map(([a, b]) => { const [x, y] = on(bottom, a, b).split(' '); return <circle key={`${a} ${b}`} cx={x} cy={y} r="6" fill="currentColor" stroke="none" /> })}
      <path d={`M60 ${middle + 110}v130M500 ${middle + 110}v130M60 ${top + 110}v130M500 ${top + 110}v130`} strokeDasharray="4 6" opacity=".6" />
      <path d={sheet(middle)} className="fill-(--sheet)" />
      {[0.2, 0.4, 0.6, 0.8].map((b) => <path key={b} d={`M${on(middle, 0.12, b)}L${on(middle, 0.12 + 0.75 * (1.1 - b), b)}`} strokeWidth="7" opacity=".8" />)}
      <path d={sheet(top)} className="fill-(--sheet)" />
      <path d={`M${on(top, 0.1, 0.5)}L${on(top, 0.35, 0.5)}L${on(top, 0.5, 0.25)}L${on(top, 0.7, 0.25)}M${on(top, 0.35, 0.5)}L${on(top, 0.5, 0.75)}L${on(top, 0.7, 0.75)}`} strokeWidth="3" />
      <path d={`M${on(top, 0.7, 0.15)}L${on(top, 0.9, 0.15)}L${on(top, 0.9, 0.35)}L${on(top, 0.7, 0.35)}Z`} className="fill-(--mark)" />
      <path d={`M${on(top, 0.7, 0.65)}L${on(top, 0.9, 0.65)}L${on(top, 0.9, 0.85)}L${on(top, 0.7, 0.85)}Z`} />
    </svg>
  )
}
