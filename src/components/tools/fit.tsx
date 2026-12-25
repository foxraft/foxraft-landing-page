import clsx from 'clsx'
import { ArrowLeft, Plus, RotateCcw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Button, ButtonLink } from '@/components/button'
import { Mark } from '@/components/mark'
import { fitQuestions, judge, verdicts } from '@/content/fit'
import { addNote, useBrief } from '@/lib/brief'
import { announce } from '@/lib/news'

export function Fit() {
  const { notes } = useBrief()
  const [answers, setAnswers] = useState<number[]>([])
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  const at = answers.length
  const question = fitQuestions[at]
  const result = question ? null : judge(answers)
  const verdict = result && verdicts[result.verdict]
  const advice = fitQuestions.flatMap((one, i) => (answers[i] ? [{ ask: one.ask, text: one.answers[answers[i]!]![1]! }] : []))
  const saved = notes.some((note) => note.startsWith('Fit check: '))

  const change = (next: number[]) => {
    moved.current = true
    setAnswers(next)
  }
  // After an answer, keyboard and screen reader users land on the next question.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true })
  }, [at])

  return (
    <div className="min-h-124 md:min-h-100">
      <div className="flex min-h-12 items-center gap-3 sm:gap-4">
        {fitQuestions.map((one, i) => (
          <Mark key={one.id} done={i < at && answers[i] === 0} className={clsx('w-7 transition-opacity sm:w-9', i > at ? 'opacity-20' : i < at && answers[i] !== 0 && 'opacity-55')} />
        ))}
        <span className="ml-2 text-soft">{question ? <><span className="max-sm:sr-only">Question </span>{at + 1} of {fitQuestions.length}</> : 'Done'}</span>
        {at > 0 && <button type="button" onClick={() => change(answers.slice(0, -1))} className="ml-auto flex min-h-11 items-center gap-2 px-3 hover:bg-tint"><ArrowLeft className="size-4.5" aria-hidden="true" /> Back</button>}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {question ? (
          <motion.div key={question.id} className="flex flex-col gap-8 pt-8 md:gap-10" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}>
            <h3 ref={heading} tabIndex={-1} className="max-w-[16em] text-title outline-none">{question.ask}</h3>
            <div className="grid gap-px border border-line bg-line md:grid-cols-3">
              {question.answers.map(([label], i) => (
                <button key={label} type="button" onClick={() => change([...answers, i])} className="btn flex min-h-20 items-center bg-bg px-6 py-5 text-left text-head font-semibold -outline-offset-3 [--fill:#ff6a2b] [--on-fill:#000] md:min-h-36 md:items-end md:px-7">
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="result" className="grid gap-x-16 gap-y-10 pt-8 lg:grid-cols-[6fr_5fr]" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="flex flex-col">
              <h3 ref={heading} tabIndex={-1} className="text-hero outline-none">{verdict!.title}</h3>
              <p className="mt-5 max-w-[28em] text-lead text-soft">{verdict!.text}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                {saved ? <ButtonLink href="/contact.html" size="lg">In your brief. Finish it</ButtonLink> : (
                  <Button size="lg" onClick={() => { addNote('Fit check: ', `${verdict!.note} (${result!.score} of ${result!.most} points)`); announce('Added to your brief') }}><Plus className="size-5" aria-hidden="true" /> Add this to my brief</Button>
                )}
                <Button look="line" size="lg" onClick={() => change([])}><RotateCcw className="size-5" aria-hidden="true" /> Check another</Button>
              </div>
            </div>
            <ul className="self-start border-b border-line">
              {advice.length ? advice.map(({ ask, text }) => (
                <li key={ask} className="grid grid-cols-[1.75rem_1fr] gap-4 border-t border-line py-4">
                  <Mark done={false} className="mt-0.5 w-6" />
                  <div><p className="text-soft">{ask}</p><p className="mt-0.5 text-lead font-medium">{text}</p></div>
                </li>
              )) : (
                <li className="grid grid-cols-[1.75rem_1fr] gap-4 border-t border-line py-4"><Mark className="mt-0.5 w-7" /><p className="text-lead font-medium">Six for six. There’s nothing to fix first.</p></li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
