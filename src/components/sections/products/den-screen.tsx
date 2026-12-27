'use client'

import clsx from 'clsx'
import { Check, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Choices } from '@/components/ui/choices'
import { STILL, useMedia } from '@/lib/use-media'
import { Screen } from './screen'

const people = [
  { id: 'desk', name: 'Receptionist', sees: ['leaflets', 'rooms'] },
  { id: 'doctor', name: 'Doctor', sees: ['leaflets', 'rooms', 'letters'] },
  { id: 'contractor', name: 'Contractor', sees: ['leaflets'] },
] as const
const records = [
  { id: 'leaflets', name: 'Health leaflets', level: 1, label: 'Public' },
  { id: 'rooms', name: 'Room schedule', level: 2, label: 'Internal' },
  { id: 'letters', name: 'Patient letters', level: 3, label: 'Restricted' },
] as const
/** In the order Den would try them: the least trusted model that's still cleared. */
const models = [
  { id: 'outside', name: 'Outside model', place: 'Runs at a provider', level: 1, label: 'Public data only' },
  { id: 'open', name: 'Open-source model', place: 'Runs on your servers', level: 2, label: 'Up to internal data' },
  { id: 'tuned', name: 'Your tuned model', place: 'Runs on your servers', level: 3, label: 'Up to restricted data' },
] as const

type PersonId = (typeof people)[number]['id']
type RecordId = (typeof records)[number]['id']
interface Gate { name: string; text: string; ok: boolean }
interface Entry { key: number; who: string; what: string; result: string; ok: boolean }

function judge(who: PersonId, what: RecordId, running: string[]) {
  const person = people.find(({ id }) => id === who)!
  const record = records.find(({ id }) => id === what)!
  const model = models.find(({ id, level }) => level >= record.level && running.includes(id))
  const allowed = (person.sees as readonly string[]).includes(what)
  const gates: Gate[] = [{ name: 'Who’s asking', text: `${person.name}, signed in`, ok: true }]
  gates.push({ name: 'May they use it', text: allowed ? `${record.label} data, allowed` : `${record.label} data, not allowed for this role`, ok: allowed })
  if (allowed) gates.push({ name: 'Which model', text: model ? model.name : 'No cleared model is running', ok: !!model })
  const ok = allowed && !!model
  const result = ok ? model.name : allowed ? 'Stopped: no cleared model' : 'Stopped: not allowed'
  gates.push({ name: 'On the record', text: ok ? 'Answered and logged' : 'Stopped and logged', ok })
  return { gates, entry: { who: person.name, what: record.name, result, ok } }
}

/** The screen opens on a request that has already gone through. */
const first = judge('desk', 'rooms', models.map(({ id }) => id))

/** A request passing through the rules, one gate at a time. Pausing a model changes what can get through. */
export function DenScreen() {
  const still = useMedia(STILL)
  const [who, setWho] = useState<PersonId>('desk')
  const [what, setWhat] = useState<RecordId>('rooms')
  const [running, setRunning] = useState<string[]>(models.map(({ id }) => id))
  const [sent, setSent] = useState<ReturnType<typeof judge> | null>(first)
  const [shown, setShown] = useState(first.gates.length)
  const [log, setLog] = useState<Entry[]>([{ ...first.entry, key: 1 }, { key: 0, who: 'Doctor', what: 'Patient letters', result: 'Your tuned model', ok: true }])
  const total = sent?.gates.length ?? 0
  const busy = shown < total

  useEffect(() => {
    if (!sent || !busy) return
    const timer = setTimeout(() => {
      setShown(shown + 1)
      if (shown + 1 === total) setLog((all) => [{ ...sent.entry, key: all[0]!.key + 1 }, ...all].slice(0, 5))
    }, still ? 0 : 480)
    return () => clearTimeout(timer)
  }, [sent, shown, total, busy, still])

  const clear = () => {
    setSent(null)
    setShown(0)
  }

  return (
    <Screen id="den" place="A group of clinics">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 p-4 sm:p-6 lg:p-8">
          <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
            <div><p className="font-medium">Who’s asking</p><Choices label="Who’s asking" options={people} value={who} onChange={(id) => { setWho(id); clear() }} nudge className="mt-3" /></div>
            <div><p className="font-medium">What they need</p><Choices label="What they need" options={records} value={what} onChange={(id) => { setWhat(id); clear() }} className="mt-3" /></div>
          </div>
          <Button className="mt-6" disabled={busy} onClick={() => { setSent(judge(who, what, running)); setShown(0) }}>Send the request</Button>

          <ol className="mt-8 grid border-t border-line sm:min-h-32 sm:grid-cols-4" aria-live="polite">
            {['Who’s asking', 'May they use it', 'Which model', 'On the record'].map((name, i) => {
              const gate = sent?.gates.slice(0, shown).find((entry) => entry.name === name)
              const skipped = !!sent && !busy && !gate
              return (
                <li key={name} className="relative border-line py-4 max-sm:border-b sm:pr-4">
                  <span aria-hidden="true" className={clsx('absolute -top-px left-0 h-0.5 bg-fox transition-[width] duration-500', gate ? 'w-full' : 'w-0')} />
                  <span className="flex items-center gap-2 text-[0.9375rem] font-medium">
                    {gate && (gate.ok ? <Check size={17} aria-hidden="true" className="text-fox" /> : <X size={17} aria-hidden="true" className="text-fox" />)}
                    <span className={gate ? undefined : 'text-soft'}>{i + 1}. {name}</span>
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-snug text-soft">{gate?.text ?? (skipped ? 'Not reached' : '')}</span>
                </li>
              )
            })}
          </ol>

          <h3 className="mt-6 font-medium">The record</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-t border-line text-left text-[0.9375rem]">
              <thead className="sr-only"><tr><th>Person</th><th>Data</th><th>Result</th></tr></thead>
              <tbody>
                {log.map((entry) => (
                  <tr key={entry.key} className="border-b border-line align-top">
                    <td className="py-2.5 pr-4">{entry.who}</td>
                    <td className="py-2.5 pr-4 text-soft">{entry.what}</td>
                    <td className="py-2.5"><span className="flex gap-2">{entry.ok ? <Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-fox" /> : <X size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-fox" />}{entry.result}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="border-line p-4 max-lg:border-t sm:p-6 lg:border-l">
          <h3 className="font-medium">Models</h3>
          <ul className="mt-3 border-t border-line">
            {models.map((model) => {
              const on = running.includes(model.id)
              return (
                <li key={model.id} className="flex items-start justify-between gap-4 border-b border-line py-4">
                  <div className={clsx('transition-opacity', !on && 'opacity-70')}>
                    <p className="font-medium">{model.name}</p>
                    <p className="mt-1 text-[0.9375rem] leading-snug text-soft">{model.place}<br />{model.label}</p>
                  </div>
                  <button type="button" role="switch" aria-checked={on} aria-label={`${model.name} running`} onClick={() => { setRunning(on ? running.filter((id) => id !== model.id) : [...running, model.id]); clear() }} className="-m-2 flex min-h-11 items-center gap-2.5 p-2 text-sm text-soft">
                    {on ? 'Running' : 'Paused'}
                    <span aria-hidden="true" className={clsx('flex h-6 w-10 items-center border p-0.5 transition-colors', on ? 'justify-end border-fox bg-fox' : 'border-edge')}><span className={clsx('size-4', on ? 'bg-coal' : 'bg-soft')} /></span>
                  </button>
                </li>
              )
            })}
          </ul>
          <p className="mt-4 text-[0.9375rem] leading-snug text-soft">Den picks the first running model that’s cleared for the data.</p>
        </div>
      </div>
    </Screen>
  )
}
