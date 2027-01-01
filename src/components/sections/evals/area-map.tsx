import { Live } from '@/components/drawing/live'

/** The research areas, in the order a system meets them. `x` and `y` place them on the map, in hundredths. */
export const areas = [
  { id: 'data', name: 'Data', x: 9, y: 62 },
  { id: 'evaluation', name: 'Evaluation', x: 32, y: 26 },
  { id: 'agents', name: 'Agents', x: 52, y: 70 },
  { id: 'people', name: 'People', x: 72, y: 30 },
  { id: 'physical', name: 'Physical world', x: 88, y: 72 },
] as const
const line = 'M0 217H90V217L320 91L520 245L720 105L880 252H1000'

/** A route through the five areas on squared paper. Each stop leads to its part of the page. */
export function AreaMap() {
  return (
    <Live className="relative mt-12 border-y border-line lg:mt-16 lg:h-[22rem]">
      <svg viewBox="0 0 1000 350" preserveAspectRatio="none" fill="none" aria-hidden="true" className="absolute inset-0 size-full max-lg:hidden">
        <path d={Array.from({ length: 19 }, (_, i) => `M${(i + 1) * 50} 0V350`).join('') + Array.from({ length: 5 }, (_, i) => `M0 ${(i + 1) * 58}H1000`).join('')} className="stroke-line" vectorEffect="non-scaling-stroke" />
        <path d={line} className="stroke-edge" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d={line} pathLength="100" className="pulse stroke-fox" strokeWidth="5" />
      </svg>
      <ul className="max-lg:divide-y max-lg:divide-line">
        {areas.map(({ id, name, x, y }) => (
          <li key={id} className="lg:absolute lg:-translate-x-1/2 lg:-translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
            <a href={`#${id}`} className="group flex min-h-14 items-center gap-3 whitespace-nowrap text-sub font-medium transition-colors lg:rounded-md lg:bg-ink lg:px-5 lg:text-white lg:hover:bg-fox lg:hover:text-coal">
              <span aria-hidden="true" className="size-2.5 bg-fox transition-colors lg:group-hover:bg-coal" />{name}
            </a>
          </li>
        ))}
      </ul>
    </Live>
  )
}

/** One small drawing per area, all on the same square and with the same line. */
const art: Record<(typeof areas)[number]['id'], { plain: string; fox: string }> = {
  data: { plain: 'M30 40H130V60H30ZM30 80H130V100H30ZM30 120H130V140H30ZM30 160H130V180H30ZM150 50H190M150 130H190M150 170H190', fox: 'M30 80H130V100H30ZM150 90H190L180 80M190 90L180 100' },
  evaluation: { plain: 'M30 180V60M30 180H190M55 180V130H75V180M95 180V100H115V180M135 180V145H155V180', fox: 'M30 115H190M95 115V100H115V115' },
  agents: { plain: 'M30 95H60V125H30ZM90 40H120V70H90ZM90 95H120V125H90ZM90 150H120V180H90ZM160 95H190V125H160ZM60 110L90 55M60 110L90 165M120 55L160 110M120 165L160 110', fox: 'M60 110H90M120 110H160M98 110L104 116L113 103' },
  people: { plain: 'M85 65A25 25 0 1 0 135 65A25 25 0 1 0 85 65M60 180V150A30 30 0 0 1 90 120H130A30 30 0 0 1 160 150V180', fox: 'M30 30H60M30 30V60M190 30H160M190 30V60M30 190H60M30 190V160M190 190H160M190 190V160' },
  physical: { plain: 'M30 180H190M55 180V150H95V180M75 150V95L125 60L160 90', fox: 'M150 80L175 100L160 120M175 100L190 110M75 95L75 95.1M145 150H175V180H145Z' },
}
export function AreaArt({ id }: { id: keyof typeof art }) {
  return (
    <svg viewBox="0 0 220 220" fill="none" strokeWidth="2.5" className="w-full max-w-56 rounded-xl bg-paper" aria-hidden="true">
      <path d={art[id].plain} className="stroke-ink" />
      <path d={art[id].fox} className="stroke-fox" strokeWidth="5" />
    </svg>
  )
}
