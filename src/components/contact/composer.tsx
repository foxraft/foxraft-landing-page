import clsx from 'clsx'
import { ArrowRight, Copy, Plus, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { RadioGroup } from 'radix-ui'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Button, ButtonLink } from '@/components/button'
import { Mark } from '@/components/mark'
import { Rolling } from '@/components/rolling'
import { Section } from '@/components/section'
import { jobs } from '@/content/jobs'
import { clearBrief, editBrief, filledCount, parts, useBrief, ways, type Way } from '@/lib/brief'
import { copy } from '@/lib/copy'
import { closestJob, volumeIn } from '@/lib/match'
import { announce } from '@/lib/news'
import { letter, send, type Person, type Sent } from '@/lib/send'

type Step = 'work' | 'volume' | 'done' | 'way' | 'you'
const steps: Step[] = ['work', 'volume', 'done', 'way', 'you']
const field = 'w-full border-b-2 border-black bg-transparent outline-none placeholder:text-soft focus:border-fox'

function Row({ id, title, summary, filled, open, onOpen, children }: { id: Step; title: string; summary: string; filled: boolean; open: boolean; onOpen: () => void; children: ReactNode }) {
  return (
    <li className="border-t border-line last:border-b">
      <h2>
        <button type="button" id={`${id}-head`} aria-expanded={open} aria-controls={`${id}-body`} onClick={onOpen} className="group flex w-full items-start gap-5 py-5 text-left">
          <Mark done={filled} className={clsx('mt-0.5 w-8 transition-opacity', !filled && !open && 'opacity-30 group-hover:opacity-100')} />
          <span className="min-w-0 grow">
            <span className="block text-head font-semibold">{title}</span>
            {!open && <span className="block truncate text-soft">{summary}</span>}
          </span>
        </button>
      </h2>
      <div id={`${id}-body`} role="region" aria-labelledby={`${id}-head`} inert={!open} className={clsx('grid transition-[grid-template-rows] duration-400 ease-out', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="overflow-hidden">
          <div className="px-1 pt-1 pb-8 sm:pl-14">{children}</div>
        </div>
      </div>
    </li>
  )
}

const Next = ({ onClick, children = 'Next' }: { onClick: () => void; children?: ReactNode }) => (
  <Button look="solid" arrow className="mt-7" onClick={onClick}>{children}</Button>
)

function Suggestions({ label, items, onPick }: { label: string; items: string[]; onPick: (item: string) => void }) {
  if (!items.length) return null
  return (
    <div className="mt-5">
      <p className="text-soft">{label}</p>
      <ul className="mt-2.5 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item}>
            <button type="button" onClick={() => onPick(item)} className="flex min-h-11 items-center gap-2 px-3.5 py-1.5 text-left leading-snug shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-black hover:text-white">
              <Plus className="size-4 shrink-0" aria-hidden="true" /> {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const blank: Person = { name: '', email: '', company: '', more: '' }

export function Composer() {
  const ids = useId()
  const brief = useBrief()
  const [open, setOpen] = useState<Step>('work')
  const [person, setPerson] = useState(blank)
  const [rule, setRule] = useState('')
  const [errors, setErrors] = useState<{ work?: string; name?: string; email?: string }>({})
  const [state, setState] = useState<Sent | 'idle' | 'sending'>('idle')
  const trap = useRef<HTMLInputElement>(null)
  const result = useRef<HTMLDivElement>(null)
  const [work, volume, done, way] = parts(brief)
  const filled = filledCount(brief)
  const youFilled = person.name.trim() !== '' && /^\S+@\S+\.\S+$/.test(person.email.trim())
  const job = closestJob(brief.work)
  const sent = state === 'sent'

  // Arriving with a brief already started: open the first part that's missing.
  useEffect(() => {
    const missing = steps.find((_, i) => i < 4 && !parts(brief)[i]!.filled)
    setOpen(missing ?? 'you')
    // Only on arrival. After that the visitor decides what's open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const goTo = (step: Step) => {
    setOpen(step)
    requestAnimationFrame(() => document.getElementById(`${step}-head`)?.focus({ preventScroll: true }))
  }
  const toggle = (step: Step) => setOpen(step)
  const addRule = (text: string) => {
    const clean = text.trim()
    if (clean && !brief.done.includes(clean) && brief.done.length < 12) editBrief({ done: [...brief.done, clean] })
  }

  const submit = async () => {
    const found = {
      work: work.filled ? undefined : 'Tell us what you want done. One sentence is enough.',
      name: person.name.trim() ? undefined : 'Add your name.',
      email: /^\S+@\S+\.\S+$/.test(person.email.trim()) ? undefined : 'Add an email address we can reply to.',
    }
    setErrors(found)
    const first = found.work ? 'work' : found.name ? 'name' : found.email ? 'email' : null
    if (first) {
      setOpen(first === 'work' ? 'work' : 'you')
      setTimeout(() => document.getElementById(`${ids}-${first}`)?.focus(), 60)
      return
    }
    setState('sending')
    const answer = await send(brief, person, trap.current?.value ?? '')
    setState(answer)
    if (answer === 'sent') clearBrief()
    setTimeout(() => result.current?.focus(), 60)
  }

  const input = (key: keyof Person, label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => {
    const error = key === 'name' || key === 'email' ? errors[key] : undefined
    return (
      <div>
        <label htmlFor={`${ids}-${key}`} className="font-medium">{label}</label>
        <input
          id={`${ids}-${key}`} value={person[key]} onChange={(event) => { setPerson({ ...person, [key]: event.target.value }); setErrors({ ...errors, [key]: undefined }) }}
          aria-invalid={error ? true : undefined} aria-describedby={error ? `${ids}-${key}-error` : undefined} maxLength={160} className={clsx(field, 'h-13 text-lead')} {...extra}
        />
        {error && <p id={`${ids}-${key}-error`} className="mt-1.5 font-medium"><span className="bg-fox px-1.5">{error}</span></p>}
      </div>
    )
  }

  const summaries: Record<Step, string> = {
    work: brief.work || 'One sentence is enough',
    volume: brief.volume ? `About ${brief.volume.toLocaleString('en-US')} a month` : 'Roughly how many a month',
    done: brief.done.length ? brief.done.join('. ') : 'The checks a result has to pass',
    way: brief.way ? ways[brief.way] : 'Per result, per outcome, or a system of your own',
    you: person.name ? [person.name, person.company].filter(Boolean).join(', ') : 'So we can reply',
  }
  const row = (id: Step, title: string, isFilled: boolean) => ({ id, title, filled: isFilled, summary: summaries[id], open: open === id, onOpen: () => toggle(id) })

  return (
    <Section tone="white" className="lg:grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[7fr_5fr]" aria-labelledby="contact-title">
      <div className="px-gutter pt-10 pb-section lg:pr-16">
        <h1 id="contact-title" className="rise text-title">{sent ? 'Thank you.' : 'Start a job'}</h1>
        <p className="mt-4 max-w-[32em] text-lead text-soft">{sent ? 'Your brief is on its way. We’ll reply to the address you gave us.' : 'Fill in what you know and leave the rest. We’ll work out the gaps with you.'}</p>

        {sent ? (
          <div ref={result} tabIndex={-1} className="mt-10 flex flex-wrap gap-3 outline-none">
            <ButtonLink href="/">Back to the start</ButtonLink>
            <Button look="line" onClick={() => { setState('idle'); setPerson(blank); setOpen('work') }}>Write another</Button>
          </div>
        ) : (
          <form noValidate onSubmit={(event) => { event.preventDefault(); void submit() }}>
            <ol className="mt-10">
              <Row {...row('work', 'What do you want done?', work.filled)}>
                <label htmlFor={`${ids}-work`} className="sr-only">Describe the work</label>
                <textarea
                  id={`${ids}-work`} value={brief.work} rows={2} maxLength={600} placeholder="Each supplier invoice, matched to its order and ready to approve"
                  onChange={(event) => { editBrief({ work: event.target.value }); setErrors({ ...errors, work: undefined }) }}
                  onBlur={() => { if (!brief.volume) { const said = volumeIn(brief.work); if (said) editBrief({ volume: said }) } }}
                  aria-invalid={errors.work ? true : undefined} aria-describedby={errors.work ? `${ids}-work-error` : undefined}
                  className={clsx(field, 'block min-h-24 resize-none pb-3 text-head font-medium [field-sizing:content]')}
                />
                {errors.work && <p id={`${ids}-work-error`} className="mt-2 font-medium"><span className="bg-fox px-1.5">{errors.work}</span></p>}
                {!brief.work.trim() && <Suggestions label="Or start from an example" items={['invoices', 'support', 'leads', 'orders', 'listings'].map((id) => jobs.find((one) => one.id === id)!.name)} onPick={(name) => { const picked = jobs.find((one) => one.name === name)!; editBrief({ work: picked.one, done: brief.done.length ? brief.done : picked.counts }) }} />}
                <Next onClick={() => goTo('volume')} />
              </Row>

              <Row {...row('volume', 'How much of it is there?', volume.filled)}>
                <div className="flex items-baseline gap-3 text-head font-medium">
                  <label htmlFor={`${ids}-volume`} className="sr-only">How many a month</label>
                  <span aria-hidden="true">About</span>
                  <input
                    id={`${ids}-volume`} inputMode="numeric" autoComplete="off" value={brief.volume?.toLocaleString('en-US') ?? ''} placeholder="400"
                    onChange={(event) => { const n = Number(event.target.value.replace(/\D/g, '').slice(0, 7)); editBrief({ volume: n > 0 ? n : null }) }}
                    className={clsx(field, 'h-14 max-w-40 text-center text-big font-semibold')}
                  />
                  <span>a month</span>
                </div>
                <Suggestions label="Not sure? Pick the closest" items={['50', '200', '1,000', '5,000']} onPick={(n) => editBrief({ volume: Number(n.replace(',', '')) })} />
                <Next onClick={() => goTo('done')} />
              </Row>

              <Row {...row('done', 'What counts as done?', done.filled)}>
                {brief.done.length > 0 && (
                  <ul className="mb-4">
                    <AnimatePresence initial={false}>
                      {brief.done.map((one) => (
                        <motion.li key={one} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
                          <span className="flex items-center gap-4 border-b border-line py-2 text-lead">
                            <Mark className="w-5" />
                            <span className="grow">{one}</span>
                            <button type="button" aria-label={`Remove: ${one}`} onClick={() => editBrief({ done: brief.done.filter((other) => other !== one) })} className="grid size-10 shrink-0 place-items-center hover:bg-black hover:text-white"><X className="size-4.5" aria-hidden="true" /></button>
                          </span>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
                <div className="flex items-end gap-3">
                  <div className="grow">
                    <label htmlFor={`${ids}-rule`} className="text-soft">Something you’d check before accepting one</label>
                    <input
                      id={`${ids}-rule`} value={rule} onChange={(event) => setRule(event.target.value)} maxLength={140} autoComplete="off" placeholder="The total matches the order" className={clsx(field, 'h-13 text-lead')}
                      onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addRule(rule); setRule('') } }}
                    />
                  </div>
                  <Button look="line" onClick={() => { addRule(rule); setRule('') }} disabled={!rule.trim()}><Plus className="size-5" aria-hidden="true" /> Add</Button>
                </div>
                {job && <Suggestions label={`Often used for “${job.name.toLowerCase()}”`} items={job.counts.filter((one) => !brief.done.includes(one))} onPick={addRule} />}
                <Next onClick={() => { addRule(rule); setRule(''); goTo('way') }} />
              </Row>

              <Row {...row('way', 'How would you like to pay?', way.filled)}>
                <RadioGroup.Root value={brief.way ?? ''} onValueChange={(next) => editBrief({ way: next as Way })} aria-labelledby="way-head" className="grid gap-px border border-line bg-line sm:grid-cols-2">
                  {([['results', 'One price for each finished piece'], ['outcomes', 'A fee tied to a number that moves'], ['build', 'A fixed price for a system you own'], ['unsure', 'We’ll suggest one']] as const).map(([value, about]) => (
                    <RadioGroup.Item key={value} value={value} className="flex min-h-20 items-center gap-4 bg-white p-4 text-left transition-colors duration-200 hover:bg-[color-mix(in_srgb,#000_6%,#fff)] focus-visible:z-10 data-[state=checked]:bg-black data-[state=checked]:text-white data-[state=checked]:[--soft:rgb(255_255_255/0.7)]">
                      <Mark done={brief.way === value} className={clsx('w-7', brief.way !== value && 'opacity-30')} />
                      <span><span className="block text-lead font-semibold">{ways[value]}</span><span className="text-soft">{about}</span></span>
                    </RadioGroup.Item>
                  ))}
                </RadioGroup.Root>
                <Next onClick={() => goTo('you')} />
              </Row>

              <Row {...row('you', 'Who are you?', youFilled)}>
                <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  {input('name', 'Your name', { autoComplete: 'name' })}
                  {input('email', 'Email', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
                  {input('company', 'Company (optional)', { autoComplete: 'organization' })}
                  {input('more', 'Anything else (optional)')}
                </div>
                <input ref={trap} name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[999rem]" />
                <Button type="submit" size="lg" arrow className="mt-8" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send the brief'}</Button>
              </Row>
            </ol>

            <div ref={result} tabIndex={-1} role="status" className="outline-none">
              {(state === 'off' || state === 'failed' || state === 'email') && (
                <div className="mt-8 border-3 border-black p-6 sm:p-8">
                  <p className="text-head font-semibold">{state === 'email' ? 'Your email app should have opened.' : 'Nothing was sent.'}</p>
                  <p className="mt-2 max-w-[38em]">
                    {state === 'off' ? 'This form isn’t connected to an inbox yet. Your brief is saved on this device, and you can copy it.'
                      : state === 'failed' ? 'Something went wrong on the way. Your brief is saved on this device. Try again in a minute, or copy it.'
                      : 'The brief is written for you there. Press send in that app to finish. If nothing opened, copy it and paste it into an email.'}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button look="solid" onClick={async () => announce((await copy(letter(brief, person))) ? 'Brief copied' : 'Couldn’t copy the brief')}><Copy className="size-5" aria-hidden="true" /> Copy the brief</Button>
                    {state === 'failed' && <Button look="line" onClick={() => void submit()}>Try again</Button>}
                  </div>
                </div>
              )}
            </div>
          </form>
        )}
      </div>

      <aside data-tone="black" className="bg-bg text-fg max-lg:hidden" aria-label="Progress">
        <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col justify-between p-12 xl:p-16">
          <div className="grid grow place-items-center">
            {sent ? (
              <div className="grid grid-cols-5 gap-7">
                {Array.from({ length: 20 }, (_, i) => <motion.span key={i} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.035, type: 'spring', stiffness: 420, damping: 22 }}><Mark className="w-12 xl:w-14" /></motion.span>)}
              </div>
            ) : (
              // Half an x to begin with, an x once we know the work, the fox when nothing's missing.
              <span aria-hidden="true" data-state={filled === 4 ? 'fox' : filled > 0 ? 'x' : 'half'} className="mark w-[min(17rem,60%)]">
                <i className={clsx('transition-[translate,opacity] duration-600 ease-out', !filled && 'translate-y-[46%] opacity-0')} />
                <i className="!duration-600" />
              </span>
            )}
          </div>
          <div role="status">
            <p className="text-big font-semibold">{sent ? 'Sent.' : <><Rolling value={filled} /> of 4 parts</>}</p>
            <p className="mt-2 max-w-[26em] text-lead text-soft">{sent ? 'It holds everything you told us.' : filled === 4 ? 'That’s a complete brief. Add your name and send it.' : filled ? 'You can send it like this. More detail gets you a better first answer.' : 'Start with one sentence about the work.'}</p>
            {brief.notes.length > 0 && !sent && (
              <ul className="mt-5 space-y-1.5 border-t border-line pt-5">
                {brief.notes.map((note) => (
                  <li key={note} className="flex items-start gap-3"><ArrowRight className="mt-1 size-4 shrink-0 text-fox" aria-hidden="true" /><span className="grow">{note}</span>
                    <button type="button" aria-label={`Remove: ${note}`} onClick={() => editBrief({ notes: brief.notes.filter((other) => other !== note) })} className="grid size-7 shrink-0 place-items-center hover:bg-white hover:text-black"><X className="size-4" aria-hidden="true" /></button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </aside>
    </Section>
  )
}
