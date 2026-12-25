import clsx from 'clsx'
import { Check as Tick, X } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { Button } from '@/components/button'
import { Mark } from '@/components/mark'
import { Segmented } from '@/components/segmented'
import { Slider } from '@/components/slider'
import { samples } from '@/content/products'

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const pattern = (phrases: string[]) => new RegExp(`(?<![\\p{L}\\d])(?:${phrases.map(escape).join('|')})(?![\\p{L}\\d])`, 'giu')
const has = (text: string, phrase: string) => pattern([phrase]).test(text)

/** The same text, with anything that breaks a rule marked. Sits behind the box you type in. */
function Marked({ text, never }: { text: string; never: string[] }) {
  const find = never.length ? new RegExp(`${pattern(never).source}|!`, 'giu') : /!/g
  const parts: ReactNode[] = []
  let from = 0
  for (const match of text.matchAll(find)) {
    parts.push(text.slice(from, match.index), <mark key={match.index} className="bg-fox text-transparent">{match[0]}</mark>)
    from = match.index + match[0].length
  }
  return <>{parts}{text.slice(from)}{'\n'}</>
}

function Rule({ ok, title, detail, children }: { ok: boolean; title: string; detail: string; children?: ReactNode }) {
  return (
    <li className="grid grid-cols-[2rem_1fr] gap-4 border-t border-line py-5">
      <span className={clsx('grid size-8 place-items-center transition-colors duration-200', ok ? 'bg-fox text-black' : 'bg-white text-black')}>
        {ok ? <Tick className="size-5" strokeWidth={3} aria-label="Passes:" /> : <X className="size-5" strokeWidth={3} aria-label="Fails:" />}
      </span>
      <div>
        <h3 className="text-lead font-semibold">{title}</h3>
        <p className="text-soft">{detail}</p>
        {children}
      </div>
    </li>
  )
}

function Words({ label, list, onChange }: { label: string; list: string[]; onChange: (list: string[]) => void }) {
  const id = useId()
  const [text, setText] = useState('')
  const add = () => {
    const word = text.trim().toLowerCase()
    if (word && !list.includes(word) && list.length < 8) onChange([...list, word])
    setText('')
  }
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {list.map((word) => (
        <button key={word} type="button" onClick={() => onChange(list.filter((other) => other !== word))} aria-label={`Remove ${word}`} className="flex min-h-10 items-center gap-2 bg-tint px-3 hover:bg-white hover:text-black">
          {word} <X className="size-4" aria-hidden="true" />
        </button>
      ))}
      <label htmlFor={id} className="sr-only">{label}</label>
      <input
        id={id} value={text} onChange={(event) => setText(event.target.value)} maxLength={30} placeholder="Add a word" autoComplete="off" onBlur={add}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault()
            add()
          }
        }}
        className="min-h-10 w-32 border-b border-line bg-transparent px-1 focus:border-fox focus:outline-none"
      />
    </div>
  )
}

export function ResultChecker() {
  const id = useId()
  const [sample, setSample] = useState(samples[0]!)
  const [text, setText] = useState(sample.text)
  const [limit, setLimit] = useState(sample.words)
  const [say, setSay] = useState(sample.say)
  const [never, setNever] = useState(sample.never)

  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const missing = say.filter((word) => !has(text, word))
  const used = never.filter((word) => has(text, word))
  const shouts = (text.match(/!/g) ?? []).length
  const checks = [words > 0 && words <= limit, words > 0 && !missing.length, words > 0 && !used.length, words > 0 && !shouts]
  const passed = checks.filter(Boolean).length
  const fine = passed === checks.length

  const load = (next: (typeof samples)[number]) => {
    setSample(next)
    setText(next.text)
    setLimit(next.words)
    setSay(next.say)
    setNever(next.never)
  }

  return (
    <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[7fr_5fr]">
      <div className="flex flex-col">
        <Segmented label="Sample" className="grid-cols-2" options={samples.map(({ id, label }) => ({ value: id, label }))} value={sample.id} onChange={(next) => load(samples.find((one) => one.id === next)!)} />
        <div data-tone="white" className="flex grow flex-col bg-bg text-fg">
          <label htmlFor={id} className="px-6 pt-6 text-soft sm:px-9">Change the text, or paste your own. Nothing you type leaves this page.</label>
          <div className="grid grow px-6 py-5 text-[clamp(1.25rem,1rem+1.1vw,1.9rem)] leading-[1.4] font-medium sm:px-9 [&>*]:col-start-1 [&>*]:row-start-1 [&>*]:min-h-60 [&>*]:break-words [&>*]:whitespace-pre-wrap">
            <div aria-hidden="true" className="text-transparent"><Marked text={text} never={never} /></div>
            <textarea id={id} value={text} onChange={(event) => setText(event.target.value)} maxLength={1200} spellCheck={false} className="relative h-full w-full resize-none overflow-hidden bg-transparent outline-none" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line p-5 sm:px-9">
            <p className="flex items-center gap-4 text-head font-semibold" role="status">
              <Mark done={fine} className="w-10" /> {fine ? 'Meets the standard' : `${passed} of ${checks.length} rules pass`}
            </p>
            {fine && text === sample.better ? <Button look="line" onClick={() => load(sample)}>Put the first one back</Button> : !fine && <Button look="line" onClick={() => setText(sample.better)}>Show one that passes</Button>}
          </div>
        </div>
      </div>
      <ul className="self-start border-b border-line">
        <Rule ok={checks[0]!} title="Short enough" detail={`${words} ${words === 1 ? 'word' : 'words'}. The limit is ${limit}.`}>
          <Slider label="Word limit" value={limit} onChange={setLimit} min={10} max={80} className="mt-2" />
        </Rule>
        <Rule ok={checks[1]!} title="Says what it must" detail={missing.length ? `Missing: ${missing.join(', ')}.` : say.length ? 'All there.' : 'No words set.'}>
          <Words label="Add a word it must say" list={say} onChange={setSay} />
        </Rule>
        <Rule ok={checks[2]!} title="Avoids what it shouldn’t say" detail={used.length ? `Found: ${used.join(', ')}.` : 'None found.'}>
          <Words label="Add a word it should avoid" list={never} onChange={setNever} />
        </Rule>
        <Rule ok={checks[3]!} title="No exclamation marks" detail={shouts ? `${shouts} found.` : 'None found.'} />
      </ul>
    </div>
  )
}
