'use client'

import clsx from 'clsx'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { useRef, useState, useSyncExternalStore } from 'react'
import { ButtonLink } from '@/components/ui/button'
import { Status } from '@/components/ui/status'
import { FilmButton, StageFilm } from './stage-film'
import { StageLayer, type LayerId } from './stage-layer'
import css from './stage.module.css'

/** `from` and `to` are the part of the scroll in which the words are on screen. */
const steps: { id?: LayerId; name?: string; title: string; text: string; href?: string; action?: string; from: number; to: number }[] = [
  { title: 'Good decisions have no shortcuts.', text: 'We work on the whole system: the application people use, the data it learns from, and the tests that show it can be trusted. A person stays in charge.', from: 0.2, to: 0.37 },
  { id: 'applications', name: 'Applications', title: 'AI that finishes the job.', text: 'Many pilots never reach daily work. We start from one decision, build the system around it, and stay with the outcome.', href: '/solutions/enterprise', action: 'For enterprise', from: 0.4, to: 0.57 },
  { id: 'data', name: 'Data', title: 'The data a model is missing.', text: 'Environments, examples and expert judgment, made for the gaps your model really has.', href: '/data/environments', action: 'Explore frontier data', from: 0.6, to: 0.77 },
  { id: 'evals', name: 'Evaluation', title: 'Proof, before you rely on it.', text: 'Tests written from your own cases, run before launch and every time something changes.', href: '/evaluation/enterprise', action: 'See how we test', from: 0.8, to: 1 },
]
const sheets: LayerId[] = ['applications', 'data', 'evals']

const query = '(prefers-reduced-motion: reduce)'
const watch = (change: () => void) => {
  const media = window.matchMedia(query)
  media.addEventListener('change', change)
  return () => media.removeEventListener('change', change)
}

/**
 * The opening. A film fills the screen in a white frame. Scrolling draws it back into the dark, where three sheets of lines
 * lift off it, one for each part of the work. With reduced motion the film is a still picture and the parts are listed below it.
 */
export function Stage() {
  const still = useSyncExternalStore(watch, () => window.matchMedia(query).matches, () => false)
  const section = useRef<HTMLElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [active, setActive] = useState(-1)

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  // A wheel moves in jumps. This smooths them without falling behind.
  const at = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.4 })
  useMotionValueEvent(at, 'change', (value) => setActive(steps.findIndex(({ from, to }) => value >= from - 0.02 && value <= to + 0.01)))

  const back = useTransform(at, [0, 0.19], [0, 1])
  const scale = useTransform(back, (value) => `calc(1 - ${value} * (1 - var(--small)))`)
  const y = useTransform(back, (value) => `calc(${value} * var(--lift))`)
  const rotateY = useTransform(at, [0, 0.19, 1], [0, -30, 30])
  const rotateX = useTransform(at, [0, 0.19], [0, 6])
  const transform = useTransform(() => `translateY(${y.get()}) rotateX(${rotateX.get()}deg) rotateY(${rotateY.get()}deg) scale(${scale.get()})`)
  const dark = useTransform(at, [0.01, 0.13], [0, 1])
  const spread = useTransform(at, [0.08, 0.24], [0, 1])
  const opening = useTransform(at, [0, 0.07], [1, 0])
  const veil = useTransform(at, [0, 0.16], [0.46, 0])

  /** A link reached with the keyboard brings its own part of the scroll with it. */
  const bring = (step: number) => {
    if (step === active || !section.current) return
    const { from, to } = steps[step]!
    const box = section.current
    window.scrollTo({ top: box.offsetTop + (box.offsetHeight - window.innerHeight) * ((from + to) / 2), behavior: 'instant' })
  }

  const headline = (
    <h1 className="mx-auto max-w-[16em] text-balance text-center text-display font-normal text-bone">Intelligence that moves your business forward.</h1>
  )

  if (still) {
    return (
      <section id="stage">
        <div className="cut [--tall:calc(100svh-5rem)] relative mx-2 grid h-[calc(100svh-5rem)] min-h-96 place-items-center overflow-hidden rounded-xl px-5 lg:mx-3">
          <StageFilm film={film} still onPlaying={setPlaying} />
          <div aria-hidden="true" className="absolute inset-0 bg-coal/45" />
          <div className="relative">{headline}</div>
          <p className="absolute bottom-6 left-6 text-sm text-bone">Picture made with AI</p>
        </div>
        <div className="night mt-3">
          <div className="shell space-y-20 py-24">
            {steps.map((step) => (
              <div key={step.title} className="grid items-center gap-10 lg:grid-cols-2">
                {step.id && <div className="relative aspect-video rounded-xl border border-line text-fox"><StageLayer id={step.id} /></div>}
                <Words step={step} className={clsx(!step.id && 'lg:col-span-2')} />
              </div>
            ))}
            <p className="text-center"><Status id="direction" label="In development" className="min-h-11" /></p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="stage" ref={section} className={css.track}>
      <div className={css.view}>
        <motion.div aria-hidden="true" className="absolute inset-0 bg-night" style={{ opacity: dark }} />

        <div className={css.scene}>
          <motion.div className={css.frame} style={{ transform }}>
            <div aria-hidden="true" className="cut [--tall:calc(100svh-5.25rem)] absolute inset-0 overflow-hidden rounded-xl bg-night">
              <StageFilm film={film} still={false} onPlaying={setPlaying} />
              <motion.div className="absolute inset-0 bg-coal" style={{ opacity: veil }} />
            </div>
            {sheets.map((id, index) => <Sheet key={id} id={id} index={index} spread={spread} on={steps[active]?.id === id} rest={active >= 0 && !steps[active]?.id} />)}
          </motion.div>
        </div>

        <motion.div className="pointer-events-none absolute inset-x-0 bottom-3 top-18 grid place-items-center px-7" style={{ opacity: opening }}>
          {headline}
          <p className="absolute bottom-6 right-7 flex items-center gap-3 text-[0.9375rem] text-bone md:right-6 md:font-medium md:text-coal"><span className="max-[400px]:sr-only">Scroll to explore</span><ArrowDown size={18} aria-hidden="true" /></p>
        </motion.div>

        <div className={clsx(css.words, 'night bg-transparent')}>
          {steps.map((step, index) => (
            <Words
              key={step.title}
              step={step}
              onFocus={() => bring(index)}
              className={clsx('absolute inset-x-0 top-0 px-5 transition-[opacity,transform] duration-500 ease-out', index === active ? 'opacity-100' : clsx('pointer-events-none opacity-0', index < active || active < 0 ? '-translate-y-4' : 'translate-y-4'))}
            />
          ))}
        </div>

        {/* On the left, because the button back to the top comes in on the right. */}
        <div className="night absolute bottom-6 left-6 flex items-center gap-4 bg-transparent lg:left-8">
          <FilmButton film={film} playing={playing} />
          <div className="flex gap-x-5 max-sm:flex-col-reverse sm:items-center">
            <p className="text-sm text-bone">Film made with AI</p>
            <Status id="direction" label="In development" className={clsx('transition-opacity duration-500 sm:min-h-11', active < 1 && 'pointer-events-none opacity-0')} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Words({ step, className, onFocus }: { step: (typeof steps)[number]; className?: string; onFocus?: () => void }) {
  return (
    <div className={clsx('text-center', className)} onFocus={onFocus}>
      {step.name && <p className="mb-4 flex items-center justify-center gap-2.5 font-medium text-bone"><span aria-hidden="true" className="size-2.5 bg-fox" />{step.name}</p>}
      <h2 className="text-title font-normal text-bone">{step.title}</h2>
      <p className="mx-auto mt-4 max-w-[46ch] text-balance text-lead text-ash">{step.text}</p>
      {step.href && (
        <ButtonLink href={step.href} className="mt-7">
          {step.action}<ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </ButtonLink>
      )}
    </div>
  )
}

function Sheet({ id, index, spread, on, rest }: { id: LayerId; index: number; spread: MotionValue<number>; on: boolean; rest: boolean }) {
  const transform = useTransform(spread, (value) => `translateZ(calc(${value * (index + 1)} * var(--gap)))`)
  const opacity = useTransform(spread, [0, 0.4], [0, 1])
  return (
    <motion.div aria-hidden="true" className="absolute inset-0" style={{ transform, opacity }}>
      <div className={clsx(css.sheet, on ? 'text-fox opacity-100' : clsx('text-bone', rest ? 'opacity-60' : 'opacity-25'))}><StageLayer id={id} /></div>
    </motion.div>
  )
}
