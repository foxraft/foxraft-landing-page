import { Live } from '@/components/drawing/live'

const tools = [
  { name: 'Orders', x: 20, y: 30 }, { name: 'Finance', x: 320, y: 10 }, { name: 'Email', x: 0, y: 190 },
  { name: 'Sensors', x: 340, y: 180 }, { name: 'Stock', x: 50, y: 350 }, { name: 'Contracts', x: 300, y: 350 },
]

/** The tools a company already runs, each joined to one place in the middle. */
export function Systems() {
  return (
    <Live className="mx-auto w-full max-w-[32rem]">
      <svg viewBox="0 0 480 420" fill="none" role="img" aria-label="Orders, finance, email, sensors, stock and contracts, each connected to one system in the middle" className="w-full">
        {tools.map(({ name, x, y }, i) => {
          const d = `M${x + 70} ${y + 28}L240 210`
          return <g key={name}><path d={d} className="stroke-edge" /><path d={d} pathLength={100} strokeWidth="3" className="pulse stroke-fox" style={{ animationDelay: `${i * -0.6}s` }} /></g>
        })}
        {tools.map(({ name, x, y }) => (
          <g key={name}><rect x={x + 1} y={y} width="138" height="56" rx="6" className="fill-white stroke-line" /><text x={x + 70} y={y + 35} textAnchor="middle" fontSize="20" className="fill-ink">{name}</text></g>
        ))}
        <rect x="190" y="160" width="100" height="100" rx="10" className="fill-fox" />
        <path d="M218 212l16 16 30-36" strokeWidth="5" className="stroke-coal" />
      </svg>
    </Live>
  )
}
