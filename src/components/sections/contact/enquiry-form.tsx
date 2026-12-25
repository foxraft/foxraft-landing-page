'use client'

import clsx from 'clsx'
import { Check, ChevronDown, Copy, LoaderCircle } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { FoxHead, FoxMark } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'
import { industries } from '@/data/industries'
import { products } from '@/data/products'
import { solutionBySlug } from '@/data/solutions'
import { emptyEnquiry, modelOptions, submitEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors, type EnquiryResult } from '@/lib/enquiry'

const industryOptions = [...industries.map((industry) => ({ value: industry.id as string, label: industry.name })), { value: 'other', label: 'Something else' }]
const order: (keyof Enquiry)[] = ['problem', 'model', 'name', 'email', 'company', 'industry', 'more']
const control = 'w-full rounded-md border bg-white px-4 text-[1.0625rem] outline-none transition-colors placeholder:text-soft focus:border-ink focus:outline-1 focus:outline-ink'

/** Links across the site arrive with a solution, product, industry, model or problem. */
function startFrom(params: URLSearchParams): Enquiry {
  const solution = solutionBySlug(params.get('solution') ?? '')
  const product = products.find((entry) => entry.id === params.get('product'))
  const industry = params.get('industry') ?? ''
  const model = params.get('model') ?? ''
  return {
    ...emptyEnquiry,
    problem: (params.get('problem') ?? (solution ? `We’re interested in ${solution.name}. ` : product ? `We’re interested in ${product.name}. ` : '')).slice(0, 1200),
    industry: industryOptions.some((option) => option.value === industry) ? industry : '',
    model: modelOptions.some((option) => option.value === model) ? model : product ? 'product' : '',
  }
}

export function EnquiryFormFromUrl() {
  const params = useSearchParams()
  return <EnquiryForm start={startFrom(new URLSearchParams(params.toString()))} />
}

export function EnquiryForm({ start = emptyEnquiry }: { start?: Enquiry }) {
  const [values, setValues] = useState(start)
  const [tried, setTried] = useState(false)
  const [left, setLeft] = useState<Partial<Record<keyof Enquiry, boolean>>>({})
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<EnquiryResult | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const all = validateEnquiry(values)
  const errors: EnquiryErrors = Object.fromEntries(Object.entries(all).filter(([key]) => tried || left[key as keyof Enquiry]))
  const needed = order.filter((key) => key !== 'more')
  const ready = needed.filter((key) => !all[key]).length

  const set = (key: keyof Enquiry) => (value: string) => setValues((now) => ({ ...now, [key]: value }))
  const leave = (key: keyof Enquiry) => () => values[key].trim() && setLeft((now) => ({ ...now, [key]: true }))

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setTried(true)
    const first = order.find((key) => all[key])
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setSending(true)
    const outcome = await submitEnquiry(values)
    setSending(false)
    setResult(outcome)
  }

  if (result && result.status !== 'failed')
    return (
      <Done
        values={values}
        status={result.status}
        onAgain={() => {
          setValues(emptyEnquiry)
          setTried(false)
          setLeft({})
          setResult(null)
        }}
      />
    )

  const field = (key: keyof Enquiry) => ({ id: `enquiry-${key}`, name: key, value: values[key], 'aria-invalid': errors[key] ? true : undefined, 'aria-describedby': errors[key] ? `enquiry-${key}-error` : undefined, onBlur: leave(key) })

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start">
      <form ref={form} noValidate onSubmit={submit} className="space-y-8">
        <Field name="problem" label="What problem are you trying to solve?" error={errors.problem}>
          <textarea {...field('problem')} rows={5} maxLength={1200} onChange={(event) => set('problem')(event.target.value)} placeholder="What happens today, how often, and what would “fixed” look like?" className={clsx(control, 'block resize-y py-3.5', errors.problem ? 'border-ink' : 'border-edge')} />
        </Field>

        <fieldset aria-describedby={errors.model ? 'enquiry-model-error' : undefined}>
          <legend className="font-medium">How would you prefer to work with us?</legend>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
            {modelOptions.map((option) => {
              const on = values.model === option.value
              return (
                <label key={option.value} className={clsx('flex items-center justify-between gap-3 rounded-md border px-4 py-3.5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink', on ? 'border-fox bg-fox' : 'border-edge hover:border-ink')}>
                  <span>
                    <span className="block font-medium">{option.label}</span>
                    <span className={clsx('block text-[0.9375rem]', !on && 'text-soft')}>{option.text}</span>
                  </span>
                  <input type="radio" name="model" value={option.value} checked={on} onChange={() => set('model')(option.value)} className="sr-only" />
                  {on && <Check size={20} aria-hidden="true" />}
                </label>
              )
            })}
          </div>
          <Problem name="model" text={errors.model} />
        </fieldset>

        <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
          <Field name="name" label="Name" error={errors.name}>
            <input {...field('name')} autoComplete="name" onChange={(event) => set('name')(event.target.value)} className={clsx(control, 'h-13', errors.name ? 'border-ink' : 'border-edge')} />
          </Field>
          <Field name="email" label="Work email" error={errors.email}>
            <input {...field('email')} type="email" autoComplete="email" onChange={(event) => set('email')(event.target.value)} className={clsx(control, 'h-13', errors.email ? 'border-ink' : 'border-edge')} />
          </Field>
          <Field name="company" label="Company" error={errors.company}>
            <input {...field('company')} autoComplete="organization" onChange={(event) => set('company')(event.target.value)} className={clsx(control, 'h-13', errors.company ? 'border-ink' : 'border-edge')} />
          </Field>
          <Field name="industry" label="Industry" error={errors.industry}>
            <div className="relative">
              <select {...field('industry')} onChange={(event) => set('industry')(event.target.value)} className={clsx(control, 'h-13 cursor-pointer appearance-none pr-11', errors.industry ? 'border-ink' : 'border-edge')}>
                <option value="">Choose one</option>
                {industryOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
              <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
            </div>
          </Field>
        </div>

        <Field name="more" label="Additional information" hint="Optional. Volumes, systems you use, deadlines.">
          <textarea {...field('more')} rows={3} maxLength={1200} onChange={(event) => set('more')(event.target.value)} className={clsx(control, 'block resize-y border-edge py-3.5')} />
        </Field>

        <div>
          <Button type="submit" disabled={sending} className="min-w-44">
            {sending && <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />}
            {sending ? 'Sending…' : 'Send enquiry'}
          </Button>
          <p role="alert" className="mt-4 text-[0.9375rem] empty:hidden">
            {result?.status === 'failed' ? 'That didn’t go through. Your answers are still here, so please try again in a minute.' : tried && ready < needed.length ? `Check the ${needed.length - ready === 1 ? 'field' : `${needed.length - ready} fields`} marked above.` : ''}
          </p>
        </div>
      </form>

      <aside aria-label="Your enquiry so far" className="overflow-hidden rounded-lg border border-line bg-paper lg:sticky lg:top-24">
        <div className="flex items-center justify-between gap-4 border-b border-line p-6">
          <div>
            <h2 className="text-sub">Your enquiry</h2>
            <p className="mt-0.5 text-[0.9375rem] text-soft">{ready === needed.length ? 'Ready to send' : `${ready} of ${needed.length} parts ready`}</p>
          </div>
          {/* The fox fills in as the form does. */}
          <span className="relative block w-14" aria-hidden="true">
            <FoxMark className="w-full text-[#dededa] [&_.fill-fox]:fill-[#dededa]" />
            <motion.span className="absolute inset-0" initial={false} animate={{ clipPath: `inset(${100 - (ready / needed.length) * 100}% 0% 0% 0%)` }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}><FoxMark className="w-full" /></motion.span>
          </span>
        </div>
        <Summary values={values} />
      </aside>
    </div>
  )
}

function Problem({ name, text }: { name: string; text?: string }) {
  return (
    <AnimatePresence initial={false}>
      {text && (
        <motion.p id={`enquiry-${name}-error`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.18 }} className="overflow-hidden text-[0.9375rem] font-medium">
          <span className="mt-2 flex items-start gap-2"><span aria-hidden="true" className="mt-[0.45em] size-2 shrink-0 rounded-[2px] bg-ember" />{text}</span>
        </motion.p>
      )}
    </AnimatePresence>
  )
}

function Field({ name, label, hint, error, children }: { name: keyof Enquiry; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`enquiry-${name}`} className="mb-2.5 block font-medium">
        {label}
        {hint && <span className="mt-0.5 block text-[0.9375rem] font-normal text-soft">{hint}</span>}
      </label>
      {children}
      <Problem name={name} text={error} />
    </div>
  )
}

const rowsOf = (values: Enquiry): [string, string][] => [
  ['Problem', values.problem.trim()],
  ['Engagement', modelOptions.find((option) => option.value === values.model)?.label ?? ''],
  ['From', [values.name.trim(), values.company.trim()].filter(Boolean).join(', ')],
  ['Email', values.email.trim()],
  ['Industry', industryOptions.find((option) => option.value === values.industry)?.label ?? ''],
  ['More', values.more.trim()],
]

function Summary({ values }: { values: Enquiry }) {
  return (
    <dl className="px-6 py-2">
      {rowsOf(values).filter(([label, value]) => label !== 'More' || value).map(([label, value]) => (
        <div key={label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 border-b border-line py-3 text-[0.9375rem] last:border-0">
          <dt className="text-soft">{label}</dt>
          <dd className={clsx('line-clamp-6 break-words', value ? 'text-ink' : 'text-soft')}>{value || 'Not yet'}</dd>
        </div>
      ))}
    </dl>
  )
}

function Done({ values, status, onAgain }: { values: Enquiry; status: 'sent' | 'preview'; onAgain: () => void }) {
  const [copied, setCopied] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const first = values.name.trim().split(/\s+/)[0]

  useEffect(() => {
    panel.current?.focus({ preventScroll: true })
    panel.current?.scrollIntoView({ block: 'center' })
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(rowsOf(values).filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join('\n'))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }
  return (
    <motion.div
      ref={panel}
      tabIndex={-1}
      role="status"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid overflow-hidden rounded-lg border border-line outline-none lg:grid-cols-2"
    >
      <div className="flex flex-col justify-between gap-12 bg-fox p-7 lg:p-12">
        <motion.div initial={{ scale: 0.5, y: -24 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', bounce: 0.45, duration: 0.8 }} className="origin-top-left"><FoxHead className="h-20 w-auto fill-ink" /></motion.div>
        <div>
          <h2 className="text-title">{status === 'sent' ? `Thanks, ${first}. We’ve got it.` : `That’s a complete enquiry, ${first}.`}</h2>
          <p className="mt-4 max-w-[44ch] text-lead">
            {status === 'sent' ? 'We’ll read it properly and reply by email, with questions or with an honest “this isn’t for us”.' : 'This form is still in preview, so nothing has been sent or stored. Copy your answers if you’d like to keep them.'}
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-between bg-white">
        <Summary values={values} />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line p-6">
          <Button look="ink" onClick={copy}>{copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}{copied ? 'Copied' : 'Copy my answers'}</Button>
          <button type="button" className="textlink min-h-11" onClick={onAgain}>Start another</button>
          <Link href="/solutions" className="textlink">Browse solutions</Link>
        </div>
      </div>
    </motion.div>
  )
}
