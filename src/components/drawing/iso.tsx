import clsx from 'clsx'

/**
 * A small isometric drawing kit. World x runs right and down the page, y runs left and down, z goes up.
 * The projection is 2:1, so it needs no trigonometry and every coordinate is the same on the server and in the browser.
 */
export const U = 26

export type Spot = readonly [x: number, y: number, z?: number]

const round = (value: number) => Math.round(value * 10) / 10

export const project = ([x, y, z = 0]: Spot) => ({ x: round((x - y) * U), y: round(((x + y) / 2 - z) * U) })

export const line = (...spots: Spot[]) => 'M' + spots.map((spot) => { const p = project(spot); return `${p.x} ${p.y}` }).join('L')

/** A closed rectangle lying flat. */
export const flat = (x: number, y: number, w: number, d: number, z = 0) => `${line([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z])}Z`

export const shift = (spot: Spot) => { const p = project(spot); return `translate(${p.x} ${p.y})` }

export interface Solid { x: number; y: number; z?: number; w: number; d: number; h: number; className?: string }

/** A block: w along x, d along y, h up. Draw the ones at the back first. */
export function Box({ x, y, z = 0, w, d, h, className }: Solid) {
  const up = z + h
  return (
    <g className={clsx(className)}>
      <path className="iso-left" d={`${line([x, y + d, up], [x + w, y + d, up], [x + w, y + d, z], [x, y + d, z])}Z`} />
      <path className="iso-right" d={`${line([x + w, y, up], [x + w, y + d, up], [x + w, y + d, z], [x + w, y, z])}Z`} />
      <path className="iso-top" d={flat(x, y, w, d, up)} />
    </g>
  )
}

/** Ground lines every `step` units. */
export function Ground({ reach = 34, step = 3 }: { reach?: number; step?: number }) {
  let d = ''
  for (let at = -reach; at <= reach; at += step) d += line([at, -reach], [at, reach]) + line([-reach, at], [reach, at])
  return <path d={d} fill="none" className="stroke-line" strokeWidth="1" opacity="0.55" />
}
