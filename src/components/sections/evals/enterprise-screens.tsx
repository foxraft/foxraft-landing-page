import clsx from 'clsx'
import { Check, X } from 'lucide-react'
import { Meter, Screen } from './screen'

/* One made-up assistant, which answers emails from suppliers, seen at five points of its testing. */

const spread = [0, 0, 0, 1, 2, 3, 5, 11, 28, 50]
export function MeasureScreen() {
  return (
    <Screen title="Supplier email assistant, run 3">
      <div className="grid grow gap-8 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-4">
          <p className="text-soft">Overall score</p>
          <p className="text-[6rem] leading-none tracking-[-0.06em]">86</p>
          <p className="text-[0.9375rem] text-soft">100 past emails, each with an answer your team already gave</p>
        </div>
        <div className="flex h-40 flex-col justify-end sm:h-auto">
          <div aria-hidden="true" className="flex grow items-end gap-1">
            {spread.map((count, i) => <span key={i} className={clsx('grow rounded-t-sm', i < 6 ? 'bg-fox' : 'bg-edge')} style={{ height: `${count * 2}%` }} />)}
          </div>
          <p className="mt-2 border-t border-line pt-2 text-sm text-soft">Emails by score. Six are under 60.</p>
        </div>
      </div>
      <dl className="mt-8 grid gap-5 border-t border-line pt-6 sm:grid-cols-3">
        {[['Correct', 88], ['Follows policy', 91], ['Clear to read', 79]].map(([name, value]) => (
          <div key={name}><dt className="text-[0.9375rem] text-soft">{name}</dt><dd className="mb-2.5 mt-1 text-sub">{value}</dd><dd><Meter value={Number(value)} /></dd></div>
        ))}
      </dl>
    </Screen>
  )
}

const rules = [
  ['Does the amount match the invoice?', 'Yes or no', 'Must pass'],
  ['Is every date taken from a document?', 'Yes or no', 'Must pass'],
  ['Does it promise a payment we haven’t approved?', 'Yes or no', 'Must not'],
  ['Would you send this reply as it is?', 'Score, 1 to 5', 'At least 4'],
] as const
export function BarScreen() {
  return (
    <Screen title="What a good reply looks like">
      <ul className="my-auto space-y-2.5">
        {rules.map(([question, type, need]) => (
          <li key={question} className="grid gap-x-4 gap-y-2 rounded-lg bg-paper p-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div><p>{question}</p><p className="mt-0.5 text-sm text-soft">{type}</p></div>
            <span className="w-fit rounded-md bg-white px-3 py-1.5 text-sm">{need}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-soft">Written with the accounts team. Version 2.</p>
    </Screen>
  )
}

export function ReviewScreen() {
  return (
    <Screen title="Case 41, waiting for a person">
      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-lg bg-paper p-4"><p className="text-sm text-soft">From the invoice</p><p className="mt-3 leading-relaxed">Total due 4,180. Payment within <mark className="bg-fox px-1 text-coal">45 days</mark> of delivery.</p></div>
        <div className="rounded-lg bg-paper p-4"><p className="text-sm text-soft">The assistant’s reply</p><p className="mt-3 leading-relaxed">Your invoice for 4,180 will be paid within <mark className="bg-fox px-1 text-coal">30 days</mark> of delivery.</p></div>
      </div>
      <ul className="mt-auto pt-6">
        {([['The amount is right', true], ['The date is right', false], ['The tone is right', true]] as const).map(([name, ok]) => (
          <li key={name} className="flex items-center justify-between gap-4 border-t border-line py-3">
            {name}
            <span className="flex items-center gap-2 text-[0.9375rem]">{ok ? 'Yes' : 'No'}<span aria-hidden="true" className={clsx('grid size-6 place-items-center rounded-sm', ok ? 'bg-white' : 'bg-fox')}>{ok ? <Check size={14} /> : <X size={14} />}</span></span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line pt-4 text-sm text-soft">The reviewer’s correction joins the test set.</p>
    </Screen>
  )
}

const runs = [
  ['Run 1', 'First version', 71],
  ['Run 2', 'Gave it the payment terms to read', 79],
  ['Run 3', 'Made it quote the line it relies on', 86],
] as const
export function IterateScreen() {
  return (
    <Screen title="What changed, and what it did">
      <ol className="my-auto">
        {runs.map(([run, change, score], i) => (
          <li key={run} className="grid grid-cols-[1fr_auto] items-end gap-x-6 gap-y-3 border-b border-line py-5 first:pt-0 last:border-0">
            <div><p className="text-sm text-soft">{run}</p><p className="mt-1 text-sub">{change}</p></div>
            <p className="text-title">{score}</p>
            <div className="col-span-2"><Meter value={score} fox={i === 2} /></div>
          </li>
        ))}
      </ol>
      <p className="text-sm text-soft">Same 100 emails each time, so the runs can be compared.</p>
    </Screen>
  )
}

const weeks = [87, 86, 88, 87, 85, 88, 86, 87, 74, 86, 88, 89]
export function DeployScreen() {
  return (
    <Screen title="Live, last 12 weeks">
      <p className="text-soft">Share of replies that met the bar</p>
      <div aria-hidden="true" className="relative mt-5 flex h-44 items-end lg:h-auto lg:grow gap-1.5 sm:gap-2.5">
        {weeks.map((value, i) => <span key={i} className={clsx('grow rounded-t-sm', value < 80 ? 'bg-fox' : 'bg-edge')} style={{ height: `${(value - 50) * 2.3}%` }} />)}
        <span className="absolute inset-x-0 border-t border-dashed border-ink" style={{ bottom: '69%' }} />
      </div>
      <div className="mt-2 flex justify-between border-t border-line pt-2 text-sm text-soft"><span>Week 1</span><span>Bar: 80</span><span>Week 12</span></div>
      <div className="mt-6 flex gap-4 rounded-lg bg-paper p-4"><span aria-hidden="true" className="mt-1.5 size-2.5 shrink-0 bg-fox" /><p>Week 9 fell to 74. A supplier changed its invoice layout. Six new cases added.</p></div>
    </Screen>
  )
}
