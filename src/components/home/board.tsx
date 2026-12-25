import clsx from 'clsx'
import { Check as Tick, RotateCcw, UserRound, X } from 'lucide-react'
import { useInView, useReducedMotion } from 'motion/react'
import { Popover } from 'radix-ui'
import { memo, useCallback, useEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { Button } from '@/components/button'
import { Check } from '@/components/check'
import { Mark } from '@/components/mark'
import { Rolling } from '@/components/rolling'
import { Segmented } from '@/components/segmented'
import { COUNT, examples, type Example, type Piece } from '@/content/board'
import { seeded } from '@/lib/random'

type Stage = 'todo' | 'asking' | 'ready'
type Phase = 'waiting' | 'ai' | 'person' | 'done'

const all = (stage: Stage) => Array.from({ length: COUNT }, () => stage)
const AI_TIME = 2100
const PERSON_TIME = 460

/** When each piece is finished: a wave from left to right, then the unsure ones, one at a time. */
function plan({ pieces, id }: Example, columns: number) {
  const random = seeded(id.length * 7 + columns)
  const order = pieces
    .map((_, i) => ({ i, at: (i % columns) / columns + random() * 0.24 }))
    .sort((a, b) => a.at - b.at)
  const times = pieces.map(() => ({ ai: 0, ready: 0 }))
  order.forEach(({ i }, rank) => {
    const ai = 200 + (rank / COUNT) * AI_TIME
    times[i] = { ai, ready: ai }
  })
  let next = AI_TIME + 900
  pieces.forEach((piece, i) => {
    if (!piece.unsure) return
    times[i]!.ready = next
    next += PERSON_TIME
  })
  return times
}

function useRun(grid: RefObject<HTMLElement | null>) {
  const calm = useReducedMotion()
  const [stages, setStages] = useState(() => all('todo'))
  const [phase, setPhase] = useState<Phase>('waiting')
  const frame = useRef(0)

  const start = useCallback((example: Example) => {
    cancelAnimationFrame(frame.current)
    if (calm || !grid.current) {
      setStages(all('ready'))
      setPhase('done')
      return
    }
    const times = plan(example, getComputedStyle(grid.current).gridTemplateColumns.split(' ').length)
    const last = Math.max(...times.map((time) => time.ready))
    const begun = performance.now()
    let shown = ''
    setStages(all('todo'))
    setPhase('ai')
    const tick = (now: number) => {
      const t = now - begun
      const next = times.map(({ ai, ready }): Stage => (t < ai ? 'todo' : t < ready ? 'asking' : 'ready'))
      if (next.join() !== shown) {
        shown = next.join()
        setStages(next)
      }
      setPhase(t >= last ? 'done' : t > AI_TIME + 200 ? 'person' : 'ai')
      if (t < last) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [calm, grid])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  return { stages, phase, start }
}

type Look = 'todo' | 'asking' | 'missed' | 'fox'

const Cell = memo(function Cell({ index, label, look, open, tabbable, onOpen }: {
  index: number
  label: string
  look: Look
  open: boolean
  tabbable: boolean
  onOpen: (index: number) => void
}) {
  const ready = look === 'fox' || look === 'missed'
  return (
    <button
      type="button" data-index={index} tabIndex={tabbable ? 0 : -1} aria-disabled={!ready} aria-haspopup="dialog" aria-expanded={open}
      aria-label={`${label}: ${look === 'fox' ? 'finished' : look === 'missed' ? 'misses the standard' : look === 'asking' ? 'with a person' : 'not started'}`}
      onClick={() => ready && onOpen(index)}
      className={clsx(
        'group grid place-items-center border-r border-b border-line -outline-offset-3 transition-colors duration-200',
        open ? 'bg-white text-black' : ready ? 'hover:bg-white/14' : 'cursor-default',
      )}
    >
      <Mark
        done={look === 'fox'}
        className={clsx(
          'w-[min(46%,3.6rem)] transition-[opacity,scale] duration-300 ease-out',
          look === 'todo' && 'opacity-30',
          look === 'missed' && !open && 'opacity-45',
          look === 'asking' && 'animate-pulse',
          ready && 'group-hover:scale-112',
        )}
      />
    </button>
  )
})

function Inside({ piece, example, on, turned, fine, onTurn }: {
  piece: Piece
  example: Example
  on: boolean[]
  turned: boolean
  fine: boolean
  onTurn: () => void
}) {
  return (
    <>
      <div className="flex items-start gap-4">
        <Mark done={fine && !turned} className="w-10" />
        <div>
          <h3 className="text-head font-semibold">{piece.title}</h3>
          <p className="text-soft">{turned ? 'You turned this one down. Not billed.' : fine ? 'Meets the standard. On the bill.' : 'Misses the standard. Not billed.'}</p>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
        {piece.facts.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-soft">{label}</dt>
            <dd className="text-right font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {piece.text && <p className="mt-3 border-l-3 border-fox pl-4 leading-snug">{piece.text}</p>}
      <ul className="mt-5 space-y-3 border-t border-line pt-4">
        {piece.findings.map(({ ok, why }, i) => (
          <li key={i} className={clsx('grid grid-cols-[1.5rem_1fr] gap-3 leading-snug', !on[i] && 'opacity-50')}>
            <span className={clsx('grid size-6 place-items-center', on[i] && !ok ? 'bg-black text-white' : on[i] ? 'bg-fox text-black' : 'shadow-[inset_0_0_0_1px_var(--line)]')}>
              {on[i] && (ok ? <Tick className="size-4" strokeWidth={3} aria-label="Passes:" /> : <X className="size-4" strokeWidth={3} aria-label="Fails:" />)}
            </span>
            <span>
              <span className="font-medium">{example.rules[i]}</span>
              <span className="block text-small text-soft">{on[i] ? why : 'Not part of the standard right now.'}</span>
            </span>
          </li>
        ))}
      </ul>
      {piece.unsure && (
        <p className="mt-4 flex items-center gap-2 text-small text-soft">
          <UserRound className="size-4" aria-hidden="true" /> The AI wasn’t sure, so a person checked this one.
        </p>
      )}
      {fine && (
        <Button look={turned ? 'accent' : 'line'} className="mt-5 w-full" onClick={onTurn}>
          {turned ? 'Accept it after all' : 'Turn it down'}
        </Button>
      )}
    </>
  )
}

export function Board() {
  const grid = useRef<HTMLDivElement>(null)
  const anchor = useRef<HTMLElement>(null)
  const inView = useInView(grid, { once: true, amount: 0.35 })
  const { stages, phase, start } = useRun(grid)
  const [example, setExample] = useState(examples[0]!)
  const [on, setOn] = useState([true, true, true])
  const [turned, setTurned] = useState<ReadonlySet<number>>(new Set())
  const [open, setOpen] = useState<number | null>(null)
  const [active, setActive] = useState(0)
  const [wide, setWide] = useState(false)

  // Beside the piece where there's room, below it on a phone.
  useEffect(() => {
    const query = matchMedia('(min-width: 48rem)')
    const update = () => setWide(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!inView) return
    const timer = setTimeout(() => start(examples[0]!), 500)
    return () => clearTimeout(timer)
  }, [inView, start])

  const run = (next: Example) => {
    setExample(next)
    setTurned(new Set())
    setOpen(null)
    start(next)
  }

  const fine = (i: number) => example.pieces[i]!.findings.every((finding, rule) => !on[rule] || finding.ok)
  const looks = stages.map((stage, i): Look => (stage !== 'ready' ? stage : fine(i) && !turned.has(i) ? 'fox' : 'missed'))
  const billed = looks.filter((look) => look === 'fox').length
  const missed = stages.filter((stage, i) => stage === 'ready' && !fine(i)).length
  const down = [...turned].filter(fine).length
  const unsure = example.pieces.filter((piece) => piece.unsure).length

  const openCell = useCallback((index: number) => {
    anchor.current = grid.current?.querySelector<HTMLElement>(`[data-index="${index}"]`) ?? null
    setActive(index)
    setOpen(index)
  }, [])

  const move = (event: KeyboardEvent) => {
    const columns = getComputedStyle(grid.current!).gridTemplateColumns.split(' ').length
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns }[event.key]
    const to = event.key === 'Home' ? 0 : event.key === 'End' ? COUNT - 1 : step ? active + step : -1
    if (to < 0 || to >= COUNT) return
    event.preventDefault()
    setActive(to)
    grid.current?.querySelector<HTMLElement>(`[data-index="${to}"]`)?.focus()
  }

  const nothingAgreed = !on.includes(true)
  const status = {
    waiting: `Each x is one ${example.one} to do.`,
    ai: 'AI is working through them.',
    person: `A person is checking the ${unsure} it wasn’t sure about.`,
    done: 'Finished. Open any one to see inside.',
  }[phase]

  return (
    <div className="overflow-x-clip">
      <div className="flex flex-wrap items-stretch justify-between border-t border-line">
        <Segmented
          label="Example job" className="w-full grid-cols-2 !p-0 max-lg:border-b max-lg:border-line lg:w-auto lg:grid-cols-4 lg:border-r lg:border-line"
          options={examples.map(({ id, tab }) => ({ value: id, label: tab }))} value={example.id}
          onChange={(id) => run(examples.find((other) => other.id === id)!)}
        />
        <div className="flex min-h-12 grow items-center justify-between gap-4 pl-gutter lg:pl-8">
          <p role="status" className="leading-tight">{status}</p>
          <button type="button" onClick={() => run(example)} disabled={phase === 'ai' || phase === 'person'} className="flex h-full min-h-12 items-center gap-2.5 px-5 pr-gutter font-medium -outline-offset-3 hover:bg-tint disabled:opacity-40">
            <RotateCcw className="size-4.5" aria-hidden="true" /> <span className="max-sm:sr-only">Run it again</span>
          </button>
        </div>
      </div>

      <div
        ref={grid} role="group" aria-label={`${COUNT} ${example.many}. Use the arrow keys to move between them.`} onKeyDown={move}
        className="-mr-px grid grid-cols-8 border-t border-line [--cell:clamp(2.9rem,12.4vw,5.6rem)] auto-rows-[var(--cell)] sm:grid-cols-12 sm:[--cell:clamp(3.6rem,min(8.2vw,10.5svh),6rem)] xl:grid-cols-16 xl:[--cell:clamp(4rem,min(6.2vw,9.8svh),7.5rem)]"
      >
        {example.pieces.map((piece, i) => (
          <Cell key={i} index={i} label={piece.title} look={looks[i]!} open={open === i} tabbable={active === i} onOpen={openCell} />
        ))}
      </div>

      <Popover.Root open={open !== null} onOpenChange={(next) => !next && setOpen(null)}>
        <Popover.Anchor virtualRef={anchor as RefObject<HTMLElement>} />
        <Popover.Portal>
          {open !== null && (
            <Popover.Content
              key={open} data-tone="white" side={wide ? 'right' : 'bottom'} sideOffset={wide ? 0 : 8} collisionPadding={{ top: 76, bottom: 12, left: 12, right: 12 }} aria-label={example.pieces[open]!.title}
              onCloseAutoFocus={(event) => {
                event.preventDefault()
                grid.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.focus({ preventScroll: true })
              }}
              className="z-30 max-h-(--radix-popover-content-available-height) w-[min(24rem,calc(100vw-1.5rem))] overflow-y-auto bg-bg p-6 text-fg shadow-[0_0_0_1px_#000] outline-none transition-[translate,opacity] duration-200 ease-out starting:translate-y-2 starting:opacity-0"
            >
              <Inside
                piece={example.pieces[open]!} example={example} on={on} turned={turned.has(open)} fine={fine(open)}
                onTurn={() => {
                  const next = new Set(turned)
                  if (!next.delete(open)) next.add(open)
                  setTurned(next)
                  setOpen(null)
                }}
              />
              <Popover.Close className="absolute top-3 right-3 grid size-10 place-items-center hover:bg-fg hover:text-bg" aria-label="Close"><X className="size-5" aria-hidden="true" /></Popover.Close>
            </Popover.Content>
          )}
        </Popover.Portal>
      </Popover.Root>

      <div className="grid gap-x-12 gap-y-7 px-gutter py-7 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-bill font-semibold whitespace-nowrap">
            You pay for <span className="mx-[0.06em] inline-block bg-fox px-[0.18em] text-black"><Rolling value={billed} /></span> of {COUNT}.
          </p>
          <p className="mt-2 min-h-[3em] text-soft sm:min-h-0">
            {nothingAgreed ? `With nothing agreed, all ${COUNT} count, right or wrong. That’s a bad way to buy.`
              : phase !== 'done' ? 'Made-up data, to show how it works.'
              : `${missed} ${missed === 1 ? example.one : example.many} missed the standard${down ? `, and you turned down ${down} more` : ''}. ${missed + down === 1 ? 'It isn’t' : 'They aren’t'} on the bill.`}
          </p>
        </div>
        <fieldset className="lg:border-l lg:border-line lg:pl-10">
          <legend className="sr-only">What counts as done</legend>
          <p aria-hidden="true" className="mb-1 font-semibold">What counts as done? Change it.</p>
          <div className="flex flex-col gap-x-7 md:flex-row md:flex-wrap">
            {example.rules.map((rule, i) => (
              <Check key={rule} checked={on[i]!} onChange={(next) => setOn(on.map((was, r) => (r === i ? next : was)))}>{rule}</Check>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  )
}
