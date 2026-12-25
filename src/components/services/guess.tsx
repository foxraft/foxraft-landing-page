import clsx from 'clsx'
import { RotateCcw } from 'lucide-react'
import { AnimatePresence, motion, useMotionValue, useTransform } from 'motion/react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Button, ButtonLink } from '@/components/button'
import { Mark } from '@/components/mark'
import { Section, Wrap } from '@/components/section'
import { guesses } from '@/content/ways'

function Card({ job, onGuess }: { job: string; onGuess: (take: boolean) => void }) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-300, 300], [-7, 7])
  const yes = useTransform(x, [30, 130], [0, 1])
  const no = useTransform(x, [-130, -30], [1, 0])
  return (
    <motion.div
      drag="x" dragSnapToOrigin dragElastic={0.7} dragConstraints={{ left: 0, right: 0 }} style={{ x, rotate }}
      onDragEnd={(_, { offset, velocity }) => {
        const pull = offset.x + velocity.x * 0.15
        if (Math.abs(pull) > 130) onGuess(pull > 0)
      }}
      className="absolute inset-0 flex cursor-grab touch-pan-y flex-col justify-between bg-white p-7 text-black select-none active:cursor-grabbing sm:p-10"
    >
      <p className="text-big font-semibold">“{job}”</p>
      <div className="flex justify-between text-head font-semibold" aria-hidden="true">
        <motion.span style={{ opacity: no }} className="bg-black px-3 py-1 text-white">Turn it down</motion.span>
        <motion.span style={{ opacity: yes }} className="bg-fox px-3 py-1">Take it</motion.span>
      </div>
    </motion.div>
  )
}

export function Guess() {
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])
  const next = useRef<HTMLButtonElement>(null)
  const over = at >= guesses.length
  const item = guesses[at]
  const answered = answers.length > at
  const right = answers.filter((take, i) => take === guesses[i]!.take).length

  const guess = (take: boolean) => !answered && !over && setAnswers([...answers, take])
  const keys = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') guess(true)
    if (event.key === 'ArrowLeft') guess(false)
  }
  useEffect(() => {
    if (answered) next.current?.focus({ preventScroll: true })
  }, [answered])

  return (
    <Section tone="fox" className="overflow-hidden py-section" aria-labelledby="guess-title">
      <Wrap className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 id="guess-title" className="text-title">Would we take it?</h2>
          <p className="mt-6 max-w-[28em] text-lead">We turn work down when nobody could say what done looks like, or when a mistake could hurt someone. Guess which is which.</p>
          <ul className="mt-9 flex gap-2 sm:gap-3" aria-label={`${right} right so far`}>
            {guesses.map((one, i) => {
              const good = answers[i] === one.take
              return (
                <li key={one.job} className={clsx('transition-opacity', i > at && 'opacity-35', i < answers.length && !good && 'opacity-50')}>
                  <Mark done={i < answers.length && good} className="w-7 sm:w-10" />
                </li>
              )
            })}
          </ul>
        </div>

        <div onKeyDown={keys}>
          <div className="relative h-84 sm:h-96">
            {/* The next cards in the pile. */}
            {!over && at < guesses.length - 1 && <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 bg-white/45" />}
            {!over && at < guesses.length - 2 && <div aria-hidden="true" className="absolute inset-0 translate-x-6 translate-y-6 bg-white/25" />}
            <AnimatePresence mode="popLayout" initial={false}>
              {over ? (
                <motion.div key="end" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute inset-0 flex flex-col justify-between bg-black p-7 text-white sm:p-10" data-tone="black">
                  <div>
                    <p className="text-title font-semibold">{right} of {guesses.length}</p>
                    <p className="mt-4 text-lead text-soft">{right === guesses.length ? 'You know exactly what we’d take on.' : 'The rule: if you can write down what done looks like, we can probably do it.'} Now try it on your own work.</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <ButtonLink href="/tools.html#fit">Check your own job</ButtonLink>
                    <Button look="line" onClick={() => { setAt(0); setAnswers([]) }}><RotateCcw className="size-4.5" aria-hidden="true" /> Play again</Button>
                  </div>
                </motion.div>
              ) : answered ? (
                <motion.div key={`answer-${at}`} data-tone="black" initial={{ rotateY: 80, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} exit={{ x: -60, opacity: 0 }} transition={{ duration: 0.34, ease: [0.2, 0.8, 0.2, 1] }} style={{ transformPerspective: 1400 }} className="absolute inset-0 flex flex-col justify-between bg-bg p-7 text-fg sm:p-10">
                  <div role="status">
                    <p className="text-big font-semibold">{answers[at] === item!.take ? 'Right. ' : 'Not quite. '}{item!.take ? 'We’d take it.' : 'We’d turn it down.'}</p>
                    <p className="mt-4 text-lead text-soft">{item!.why}</p>
                  </div>
                  <button ref={next} type="button" onClick={() => setAt(at + 1)} className="btn inline-flex min-h-15 items-center justify-center self-start bg-fox px-8 text-lead font-medium text-black">
                    {at + 1 < guesses.length ? 'Next one' : 'See how you did'}
                  </button>
                </motion.div>
              ) : (
                <motion.div key={`card-${at}`} className="absolute inset-0" initial={{ y: 26, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
                  <Card job={item!.job} onGuess={guess} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className={clsx('mt-9 grid grid-cols-2 gap-3 transition-opacity', (answered || over) && 'pointer-events-none opacity-0')} inert={answered || over}>
            <Button look="line" size="lg" onClick={() => guess(false)}>Turn it down</Button>
            <Button size="lg" onClick={() => guess(true)}>Take it</Button>
          </div>
        </div>
      </Wrap>
    </Section>
  )
}
