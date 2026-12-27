'use client'

import clsx from 'clsx'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { Icon } from '@/components/ui/icon'
import { scenarios } from '@/data/landing'
import { STILL, useMedia } from '@/lib/use-media'
import { ExecutionMap } from './execution-map'

interface State {
  scenario: number
  item: number
  /** 0 waiting, 1 to n at a step, n + 1 delivered. */
  position: number
}

const routeOf = (scenario: number, item: number) => {
  const { steps, inputs } = scenarios[scenario]!
  return steps.map((_, index) => index).filter((index) => inputs[item]!.odd || !steps[index]!.odd)
}

/** A scenario with its last item delivered. */
const finished = (scenario: number): State => {
  const item = scenarios[scenario]!.inputs.length - 1
  return { scenario, item, position: routeOf(scenario, item).length + 1 }
}

export function OutcomeDemo() {
  const root = useRef<HTMLDivElement>(null)
  const inView = useInView(root, { amount: 0.3 })
  const still = useMedia(STILL)
  const [state, setState] = useState<State>({ scenario: 0, item: 0, position: 0 })
  const [playing, setPlaying] = useState(true)
  const [chosen, setChosen] = useState(false)

  // Without motion there is nothing to wait for, so it opens on the finished picture.
  const { scenario: at, item, position } = still && !chosen ? finished(0) : state
  const scenario = scenarios[at]!
  const input = scenario.inputs[item]!
  const route = routeOf(at, item)
  const delivered = position > route.length
  const complete = delivered && item === scenario.inputs.length - 1
  const step = position > 0 && !delivered ? scenario.steps[route[position - 1]!]! : null
  const running = playing && inView && !still

  useEffect(() => {
    if (!running) return
    const wait = position === 0 ? 700 : complete ? 3600 : delivered ? 1100 : 1500
    const timer = setTimeout(
      () =>
        setState((now) => {
          const { inputs } = scenarios[now.scenario]!
          if (now.position <= routeOf(now.scenario, now.item).length) return { ...now, position: now.position + 1 }
          if (now.item < inputs.length - 1) return { ...now, item: now.item + 1, position: 0 }
          return { scenario: chosen ? now.scenario : (now.scenario + 1) % scenarios.length, item: 0, position: 0 }
        }),
      wait,
    )
    return () => clearTimeout(timer)
  }, [running, state, chosen, complete, delivered, position])

  const open = (next: number) => {
    setChosen(true)
    setPlaying(true)
    const index = (next + scenarios.length) % scenarios.length
    setState(still ? finished(index) : { scenario: index, item: 0, position: 0 })
  }
  const pickItem = (index: number) => {
    setChosen(true)
    setState((now) => ({ ...now, item: index, position: still ? routeOf(now.scenario, index).length + 1 : 0 }))
  }
  const pickStep = (index: number) => {
    setChosen(true)
    setPlaying(false)
    setState((now) => {
      const order = routeOf(now.scenario, now.item).indexOf(index)
      if (order >= 0) return { ...now, position: order + 1 }
      // This step is only for the odd case, so show that one.
      const odd = scenarios[now.scenario]!.inputs.findIndex((entry) => entry.odd)
      return { ...now, item: odd, position: routeOf(now.scenario, odd).indexOf(index) + 1 }
    })
  }

  const total = scenario.inputs.reduce((sum, _, index) => sum + routeOf(at, index).length + 1, 0)
  const passed = scenario.inputs.slice(0, item).reduce((sum, _, index) => sum + routeOf(at, index).length + 1, 0) + position
  const shown = delivered ? 3 : Math.max(0, Math.min(3, position - (route.length - 3)))

  return (
    <section className="bg-paper" aria-labelledby="demo-title">
      <div className="shell pb-16 pt-20 lg:pb-24 lg:pt-32">
        <h2 id="demo-title" className="max-w-[13ch] text-display">Pick a problem. Watch it get finished.</h2>

        {/* Wide screens: all five problems at once */}
        <div className="mt-14 hidden grid-cols-5 gap-x-5 lg:grid" role="group" aria-label="Business problems">
          {scenarios.map((entry, index) => {
            const active = index === at
            return (
              <button key={entry.id} type="button" aria-pressed={active} onClick={() => open(index)} className="group flex flex-col items-start text-left">
                <span className={clsx('relative block h-[3px] w-full overflow-hidden transition-colors', active ? 'bg-ink/15' : 'bg-ink/15 group-hover:bg-ink')}>
                  {active && <span className="absolute inset-0 origin-left bg-fox transition-transform duration-500 ease-linear" style={{ transform: `scaleX(${still ? 1 : passed / total})` }} />}
                </span>
                <span className={clsx('mt-4 block max-w-[13ch] text-sub font-medium transition-colors', active ? 'text-ink' : 'text-soft group-hover:text-ink')}>{entry.problem}</span>
              </button>
            )
          })}
        </div>

        {/* Small screens: one at a time, in large type */}
        <div className="mt-9 lg:hidden">
          <div className="h-[3px] overflow-hidden bg-ink/15"><div className="h-full origin-left bg-fox transition-transform duration-500 ease-linear" style={{ transform: `scaleX(${still ? 1 : passed / total})` }} /></div>
          <div className="mt-4 flex items-start justify-between gap-4">
            <p className="min-h-[4.4rem] max-w-[16ch] text-head font-medium" aria-live="polite">{scenario.problem}</p>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => open(at - 1)} aria-label="Previous problem" className="grid size-12 place-items-center rounded-md bg-white ring-1 ring-inset ring-ink/15 active:scale-95"><ArrowLeft size={20} aria-hidden="true" /></button>
              <button type="button" onClick={() => open(at + 1)} aria-label="Next problem" className="grid size-12 place-items-center rounded-md bg-ink text-white active:scale-95"><ArrowRight size={20} aria-hidden="true" /></button>
            </div>
          </div>
        </div>

        <div ref={root} className="mt-8 grid bg-white lg:mt-10 xl:grid-cols-[15rem_minmax(0,1fr)_18rem]">
          <div className="p-5 lg:p-7">
            <h3 className="text-sub">Input</h3>
            <ul className="mt-4 grid gap-1 max-xl:sm:grid-cols-3 xl:mt-6">
              {scenario.inputs.map((entry, index) => {
                const now = index === item && !delivered
                const done = index < item || (index === item && delivered)
                return (
                  <motion.li key={`${scenario.id}-${entry.name}`} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: index * 0.08, ease: [0.2, 0.8, 0.2, 1] }}>
                    <button
                      type="button"
                      onClick={() => pickItem(index)}
                      aria-pressed={index === item}
                      className={clsx('flex w-full items-center gap-3 rounded-md px-2.5 py-2.5 text-left transition-colors xl:-ml-2.5', now ? 'bg-paper' : 'hover:bg-paper')}
                    >
                      <span className={clsx('grid h-12 w-10 shrink-0 place-items-center rounded-sm border transition-colors', now ? 'border-ink bg-white' : done ? 'border-fox bg-peach' : 'border-ink/20 bg-white')}>
                        <Icon name={entry.icon} size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium leading-snug">{entry.name}</span>
                        <span className="block text-[0.9375rem] text-soft">{entry.kind}</span>
                      </span>
                    </button>
                  </motion.li>
                )
              })}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col border-line max-xl:border-y xl:border-x">
            <div className="flex items-center justify-between px-5 pt-3.5 lg:px-7 lg:pt-5 xl:px-4">
              <h3 className="text-sub">Execution</h3>
              <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause the demonstration' : 'Play the demonstration'} className="-mr-2 grid size-11 place-items-center rounded-md transition-colors hover:bg-paper motion-reduce:hidden">
                {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
              </button>
            </div>
            <div className="mt-2 px-5 sm:px-0">
              <ExecutionMap scenario={scenario} item={item} position={position} onPick={pickStep} />
            </div>
            <div className="mt-3 flex min-h-[6.5rem] flex-1 items-center border-t border-line px-5 py-4 lg:px-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p key={`${scenario.id}-${item}-${step ? step.name : delivered}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }} className="max-w-[44ch] text-lead">
                  {step ? step.does : delivered ? `${scenario.outcome.finished}. It meets the standard, so it counts.` : `${input.name} arrives.`}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col p-5 lg:p-7">
            <h3 className="text-sub">Outcome</h3>
            <div className="mt-4 xl:mt-6">
              <p className="flex items-center justify-between gap-3 font-medium">
                {scenario.outcome.title}
                <FoxHead className={clsx('h-4 w-auto transition-all duration-300', delivered ? 'scale-100 fill-fox' : 'scale-75 fill-ink/10')} />
              </p>
              <dl className="mt-2">
                {scenario.outcome.fields.map((field, index) => (
                  <div key={field} className="flex min-h-12 items-center justify-between gap-4 border-t border-line text-[0.9375rem]">
                    <dt className="text-soft">{field}</dt>
                    <dd className="text-right font-medium">
                      {index < shown ? (
                        <motion.span key={`${scenario.id}-${item}`} className="block" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.5 }}>{input.record[index]}</motion.span>
                      ) : (
                        <span className="block h-2 w-16 rounded-sm bg-paper"><span className="sr-only">Waiting</span></span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-6 border-t-2 border-ink pt-4 xl:mt-auto">
              <p className="text-[0.9375rem] text-soft">{scenario.measure.label}</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-3 font-medium">
                <span className={clsx('relative text-lead transition-colors', complete ? 'text-soft' : 'text-ink')}>
                  {scenario.measure.before}
                  <span className={clsx('absolute inset-x-0 top-1/2 h-0.5 origin-left bg-soft transition-transform duration-300', complete ? 'scale-x-100' : 'scale-x-0')} />
                </span>
                <span className={clsx('text-title transition-[opacity,transform] duration-500', complete ? 'opacity-100' : 'translate-y-2 opacity-0')} aria-hidden={!complete}>{scenario.measure.after}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <p className="text-[0.9375rem] text-soft">Illustrative demo. Select any item or step to look closer.</p>
          <Link href={`/solutions/${scenario.solution}`} className="textlink">See how we’d solve this</Link>
        </div>
      </div>
    </section>
  )
}
