import { Live } from '@/components/drawing/live'

/** Isometric position on the drawing. */
const at = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z] as const
const tile = ([x, y]: readonly [number, number], s: number) => `M${x} ${y - s * 0.5}L${x + s * 0.866} ${y}L${x} ${y + s * 0.5}L${x - s * 0.866} ${y}Z`
const ways = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]] as const

/** A shelf of datasets seen from above: six branches, and small sheets along each. */
export function CatalogTree({ className }: { className?: string }) {
  return (
    <Live className={className}>
      <svg viewBox="-330 -300 660 600" fill="none" strokeLinejoin="round" className="h-auto w-full" aria-hidden="true">
        {ways.map(([x, y, z], i) => {
          const far = at(x * 250, y * 250, z * 220)
          const line = `M0 0L${far.join(' ')}`
          // Sheets stand to the side of their branch, on the two axes it doesn't use.
          const side = (d: number, k: number) => at(x * d + (x ? 0 : k), y * d + (x ? k : 0), z * d * 0.9)
          return (
            <g key={i}>
              <path d={line} className="stroke-edge" strokeWidth="1.5" />
              <path d={line} pathLength={100} className="pulse stroke-fox" strokeWidth="3" style={{ animationDelay: `${i * -0.6}s` }} />
              {[[95, 48], [140, -52], [190, 56]].map(([d, k]) => {
                const from = side(d!, 0), to = side(d!, k!)
                return <g key={d} className="stroke-ink" strokeWidth="1.5"><path d={`M${from.join(' ')}L${to.join(' ')}`} className="stroke-edge" /><path d={tile([to[0], to[1] + 7], 20)} className="fill-night" /><path d={tile(to, 20)} className="fill-white" /></g>
              })}
              <path d={tile([far[0], far[1] + 10], 34)} className="fill-night stroke-ink" strokeWidth="1.5" />
              <path d={tile(far, 34)} className={i === 0 ? 'fill-fox stroke-fox' : 'fill-white stroke-ink'} strokeWidth="1.5" />
            </g>
          )
        })}
        <path d={tile([0, 12], 52)} className="fill-night stroke-ink" strokeWidth="1.5" />
        <path d={tile([0, 0], 52)} className="fill-fox" />
      </svg>
    </Live>
  )
}
