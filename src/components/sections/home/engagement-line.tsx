import clsx from 'clsx'

/**
 * The line through the five phases: loose strands become one, the line gets stronger as the work goes live, then it opens out again.
 * Each phase draws its own piece, in a box of 100 by 100 that stretches to fit. `down` turns the piece to run down the page.
 */

type Point = [along: number, over: number]
interface Stroke { from: Point; curve?: [Point, Point]; to: Point; width: number }

const straight = (width: number): Stroke => ({ from: [0, 50], to: [100, 50], width })

const pieces: Record<string, { strokes: Stroke[]; /** The last phase stays open, so nothing closes it. */ open?: true }> = {
  understand: { strokes: [4, 27, 50, 73, 96].map((over) => ({ from: [0, over], curve: [[48, over], [44, 50]], to: [100, 50], width: 1.5 })) },
  engineer: { strokes: [straight(1.5)] },
  deploy: { strokes: [straight(3)] },
  operate: { strokes: [straight(6)] },
  expand: { open: true, strokes: [4, 50, 96].map((over) => ({ from: [0, 50], curve: [[56, 50], [52, over]], to: [100, over], width: 1.5 })) },
}

export function Line({ phase, down, className }: { phase: string; down?: boolean; className?: string }) {
  const { strokes, open } = pieces[phase]!
  const at = ([along, over]: Point) => (down ? `${over} ${along}` : `${along} ${over}`)
  return (
    <span aria-hidden="true" className={clsx('block', className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="currentColor" className="block size-full overflow-visible">
        {strokes.map(({ from, curve, to, width }) => (
          <path key={at(to)} d={`M${at(from)}${curve ? `C${curve.map(at).join(' ')} ` : 'L'}${at(to)}`} strokeWidth={width} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {!open && <span className={clsx(down ? 'left-1/2 top-full' : 'left-full top-1/2', 'absolute z-10 size-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border-[1.5px] border-current bg-ground group-has-checked:bg-current')} />}
    </span>
  )
}
