import { Live } from '@/components/drawing/live'

const stops = ['Agree', 'Build', 'Check', 'Hand over', 'Learn'].map((name, i) => {
  const angle = -Math.PI / 2 + (i * Math.PI * 2) / 5
  return { name, x: Math.round(250 + 165 * Math.cos(angle)), y: Math.round(225 + 165 * Math.sin(angle)) }
})

/** Five stops on a circle, with a signal going round. */
export function Loop() {
  return (
    <Live className="mx-auto w-full max-w-[30rem]">
      <svg viewBox="0 0 500 450" fill="none" role="img" aria-label="A loop of five stops: agree, build, check, hand over, learn, and back to agree" className="w-full">
        <circle cx="250" cy="225" r="165" className="stroke-edge" strokeWidth="1.5" />
        <path d="M250 60a165 165 0 1 1-.01 0" pathLength={100} strokeWidth="4" className="pulse stroke-fox" />
        {stops.map(({ name, x, y }, i) => (
          <g key={name}>
            <rect x={x - 66} y={y - 25} width="132" height="50" rx="6" className={i ? 'fill-white stroke-line' : 'fill-fox'} />
            <text x={x} y={y + 8} textAnchor="middle" fontSize="23" className={i ? 'fill-ink' : 'fill-coal'}>{name}</text>
          </g>
        ))}
        <text x="250" y="222" textAnchor="middle" fontSize="23" className="fill-ink">One service</text>
        <text x="250" y="251" textAnchor="middle" fontSize="23" className="fill-ink">at a time</text>
      </svg>
    </Live>
  )
}
