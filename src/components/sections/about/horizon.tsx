import type { ReactNode } from 'react'
import { Box, flat, project } from '@/components/drawing/iso'
import { Reveal } from '@/components/ui/reveal'
import { horizon } from '@/data/about'

/** One module: a plate with four parts, one of which may be lit. */
function Module({ x, y, lit }: { x: number; y: number; lit: number }) {
  const p = project([x, y])
  return (
    <g transform={`translate(${p.x} ${p.y})`}>
      <Box x={-1.7} y={-1.7} w={3.4} d={3.4} h={0.25} />
      {([[-1.4, -1.4, 1], [0.15, -1.4, 0.6], [-1.4, 0.15, 0.45], [0.15, 0.15, 1.2]] as const).map(([a, b, h], i) => <Box key={i} x={a} y={b} z={0.25} w={1.25} d={1.25} h={h} className={i === lit ? 'iso-fox' : undefined} />)}
    </g>
  )
}

const field = (count: number, step: number) => Array.from({ length: count * count }, (_, i) => ({ x: ((i % count) - (count - 1) / 2) * step, y: (Math.floor(i / count) - (count - 1) / 2) * step, i }))

const scenes: ReactNode[] = [
  <Module key="one" x={0} y={0} lit={3} />,
  <g key="few">
    <Box x={-4.6} y={-4.6} z={-1.4} w={9.2} d={9.2} h={0.4} />
    {field(2, 4.4).map(({ x, y, i }) => <Module key={i} x={x} y={y} lit={3} />)}
  </g>,
  <g key="many" transform="scale(0.62)">
    <path className="iso-mark" d={field(5, 4).map(({ x, y }) => flat(x - 2, y - 2, 4, 4)).join('')} />
    {field(5, 4).map(({ x, y, i }) => <Module key={i} x={x} y={y} lit={i % 3 === 0 ? 3 : -1} />)}
  </g>,
]

/** Where this goes, as three states of the same drawing. */
export function Horizon() {
  return (
    <ol className="grid gap-x-8 gap-y-16 lg:grid-cols-[3fr_4fr_5fr]">
      {horizon.map((stage, i) => (
        <li key={stage.when} className="flex flex-col justify-end">
          <svg viewBox={['-150 -120 300 230', '-260 -170 520 340', '-330 -200 660 390'][i]} className="iso mb-8 block w-full max-lg:max-h-64" aria-hidden="true">{scenes[i]}</svg>
          <Reveal className="border-t border-line pt-5 lg:min-h-56">
            <p className="text-soft">{stage.when}</p>
            <h3 className="mt-2 text-head">{stage.title}</h3>
            <p className="mt-3 max-w-[42ch] text-[1.0625rem] leading-relaxed text-soft">{stage.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
