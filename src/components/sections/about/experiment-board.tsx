'use client'

import clsx from 'clsx'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { experiments, experimentStages, type ExperimentStage } from '@/data/about'
import { uncap } from '@/lib/format'

/** Visitors make the call we'd have to make: test it, keep it or stop. */
export function ExperimentBoard() {
  const [places, setPlaces] = useState<Record<string, ExperimentStage>>({ freight: 'testing', clinic: 'idea', catalogue: 'idea' })
  const [last, setLast] = useState('')
  const move = (id: string, to: ExperimentStage) => {
    setPlaces({ ...places, [id]: to })
    const name = experiments.find((entry) => entry.id === id)!.name
    setLast(`${name}: moved to ${experimentStages.find((stage) => stage.id === to)!.name.toLowerCase()}.`)
  }

  return (
    <div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {experimentStages.map((stage) => {
          const here = experiments.filter((entry) => places[entry.id] === stage.id)
          return (
            <section key={stage.id} aria-label={stage.name} className={clsx('flex flex-col rounded-lg border p-3 transition-colors duration-300 xl:min-h-[27rem]', stage.id === 'keep' && here.length ? 'border-fox bg-fox' : 'border-line bg-paper')}>
              <div className="flex items-baseline justify-between gap-3 px-2 pb-3 pt-1">
                <h3 className="text-sub">{stage.name}</h3>
                <p className={clsx('text-right text-[0.9375rem]', !(stage.id === 'keep' && here.length) && 'text-soft')}>{stage.text}</p>
              </div>
              <div className="flex flex-1 flex-col gap-3">
                {here.map((entry) => (
                  <motion.article key={entry.id} layoutId={`experiment-${entry.id}`} transition={{ type: 'spring', bounce: 0.15, duration: 0.55 }} className="rounded-md border border-ink/15 bg-white p-4">
                    <h4 className="font-medium leading-snug">{entry.name}</h4>
                    <p className="mt-1.5 text-[0.9375rem] leading-snug text-soft">{entry.question}</p>
                    {stage.id !== 'idea' && (
                      <dl className="mt-3 space-y-1.5 border-t border-line pt-3 text-[0.9375rem] leading-snug">
                        <div className={clsx(stage.id === 'stop' && 'opacity-50')}><dt className="inline font-medium">Keep if </dt><dd className="inline">{uncap(entry.keepIf)}</dd></div>
                        <div className={clsx(stage.id === 'keep' && 'opacity-50')}><dt className="inline font-medium">Stop if </dt><dd className="inline">{uncap(entry.stopIf)}</dd></div>
                      </dl>
                    )}
                    <div className="mt-4 flex gap-2">
                      {stage.id === 'idea' && <Button className="min-h-10 px-4 text-[0.9375rem]" onClick={() => move(entry.id, 'testing')}>Test it</Button>}
                      {stage.id === 'testing' && (
                        <>
                          <Button className="min-h-10 px-4 text-[0.9375rem]" onClick={() => move(entry.id, 'keep')}>Keep</Button>
                          <Button look="secondary" className="min-h-10 px-4 text-[0.9375rem]" onClick={() => move(entry.id, 'stop')}>Stop</Button>
                        </>
                      )}
                      {(stage.id === 'keep' || stage.id === 'stop') && <Button look="secondary" className="min-h-10 px-4 text-[0.9375rem]" onClick={() => move(entry.id, 'testing')}>Test again</Button>}
                    </div>
                  </motion.article>
                ))}
                {!here.length && <p className="grid min-h-24 flex-1 place-items-center rounded-md border border-dashed border-ink/20 text-[0.9375rem] text-soft">Empty for now</p>}
              </div>
            </section>
          )
        })}
      </div>
      <p role="status" className="sr-only">{last}</p>
    </div>
  )
}
