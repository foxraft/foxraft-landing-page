import clsx from 'clsx'
import { useMotionValueEvent, useScroll } from 'motion/react'
import { useRef, useState } from 'react'
import { Wrap } from '@/components/section'

const steps = [
  { title: 'You name the work', text: 'One sentence is enough: “Each supplier invoice, matched to its order and ready to approve.”' },
  { title: 'We agree what done means', text: 'Together we write the list a result has to pass. That list decides what you pay for.' },
  { title: 'We run a small batch', text: 'You see real results from your own work, and we fix the list if it missed something.' },
  { title: 'We run the rest', text: 'AI does the bulk. People take the ones it isn’t sure about. You’re billed for what passes.' },
]

const ROWS = 5
const COLUMNS = 7
const MIDDLE = Math.floor((ROWS * COLUMNS) / 2)

/** One giant mark: your half, our half, the fox, then a whole field of them. */
function Drawing({ step }: { step: number }) {
  const state = (middle: boolean, done: boolean) => (middle && step === 0 ? 'half' : done ? 'fox' : 'x')
  return (
    <div aria-hidden="true" className="grid h-full place-items-center overflow-hidden [container-type:size]">
      <div
        className="grid aspect-[7/5.44] w-[min(100cqw,128cqh)] place-items-center transition-[scale] duration-900 ease-out"
        style={{ gridTemplateColumns: `repeat(${COLUMNS}, 1fr)`, scale: step < 3 ? 6.8 : 1 }}
      >
        {Array.from({ length: ROWS * COLUMNS }, (_, i) => {
          const middle = i === MIDDLE
          const away = Math.hypot((i % COLUMNS) - 3, Math.floor(i / COLUMNS) - 2)
          const last = step === 3
          return (
            <span
              key={i} data-state={state(middle, middle ? step > 1 : last)}
              className={clsx('mark w-[62%] transition-opacity duration-300', !middle && !last && 'opacity-0')}
              style={middle ? undefined : { transitionDelay: last ? `${200 + away * 90}ms` : '0ms' }}
            >
              <i className={clsx('transition-[translate,opacity] duration-600 ease-out', middle && step < 1 && 'translate-y-[46%] opacity-0')} />
              <i className={clsx(middle && '!duration-600')} style={middle ? undefined : { transitionDelay: last ? `${500 + away * 200}ms` : '0ms' }} />
            </span>
          )
        })}
      </div>
    </div>
  )
}

export function Run() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [step, setStep] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (at) => setStep(Math.max(0, Math.min(3, Math.floor(at * 4)))))

  const jump = (to: number) => {
    const section = ref.current!
    const top = section.getBoundingClientRect().top + scrollY
    scrollTo({ top: top + (section.offsetHeight - innerHeight) * ((to + 0.5) / 4), behavior: 'smooth' })
  }

  return (
    <section ref={ref} id="how" data-tone="fox" className="relative h-[340svh] bg-bg text-fg" aria-labelledby="run-title">
      <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden">
        <Wrap className="grid h-full grid-rows-[auto_1fr_auto] gap-x-16 gap-y-6 py-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:py-14">
          <h2 id="run-title" className="text-title">How a job runs</h2>
          <div className="min-h-0 lg:col-start-2 lg:row-span-2 lg:row-start-1"><Drawing step={step} /></div>
          <ol className="self-end">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="border-t border-line last:border-b">
                <button type="button" onClick={() => jump(i)} aria-current={step === i ? 'step' : undefined} className="block w-full py-3 text-left -outline-offset-2 lg:py-4">
                  <span className={clsx('block text-head font-semibold transition-opacity duration-300 lg:text-big', step !== i && 'opacity-70 hover:opacity-100')}>{title}</span>
                  <span className={clsx('grid transition-[grid-template-rows] duration-500 ease-out', step === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                    <span className="overflow-hidden"><span className="block max-w-[34em] pt-2 lg:text-lead">{text}</span></span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </Wrap>
      </div>
    </section>
  )
}
