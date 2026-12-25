import clsx from 'clsx'
import { RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button, ButtonLink } from '@/components/button'
import { Mark } from '@/components/mark'
import { Section, Wrap } from '@/components/section'

const COLUMNS = 7
const ROWS = 5
const hide = () => Math.floor(Math.random() * COLUMNS * ROWS)

/** A wrong address, and a small game: the fox is behind one of the x's. */
export default function Missing() {
  const [fox, setFox] = useState(17)
  const [tried, setTried] = useState<number[]>([])
  const found = tried.includes(fox)
  useEffect(() => setFox(hide()), [])

  const steps = (i: number) => Math.max(Math.abs((i % COLUMNS) - (fox % COLUMNS)), Math.abs(Math.floor(i / COLUMNS) - Math.floor(fox / COLUMNS)))
  const last = tried.at(-1)

  return (
    <Section tone="black" className="lg:grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      <Wrap className="flex flex-col justify-between gap-10 pt-10 pb-10 lg:pr-16 lg:pb-16">
        <div>
          <h1 className="rise text-hero">This page isn’t here.</h1>
          <p className="mt-6 max-w-[26em] text-lead text-soft">The address is wrong, or the page has moved. The fox is around, though. It’s behind one of these.</p>
          <p role="status" className="mt-6 min-h-[1.4em] text-head font-semibold">
            {found ? `Found it in ${tried.length} ${tried.length === 1 ? 'try' : 'tries'}.` : last === undefined ? 'Pick an x.' : steps(last) === 1 ? 'Right next to it.' : `${steps(last)} steps away.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg">Go to the home page</ButtonLink>
          {found && <Button look="line" size="lg" onClick={() => { setTried([]); setFox(hide()) }}><RotateCcw className="size-5" aria-hidden="true" /> Hide it again</Button>}
        </div>
      </Wrap>
      <div className="grid auto-rows-fr grid-cols-7 border-line max-lg:border-t lg:border-l">
        {Array.from({ length: COLUMNS * ROWS }, (_, i) => {
          const seen = tried.includes(i)
          const here = found && i === fox
          return (
            <button
              key={i} type="button" disabled={seen || found} onClick={() => setTried([...tried, i])} aria-label={here ? 'The fox' : seen ? `${steps(i)} steps away` : `x number ${i + 1}`}
              className={clsx('group grid min-h-14 place-items-center sm:min-h-24 border-r border-b border-line -outline-offset-3 transition-colors nth-[7n]:border-r-0', here ? 'bg-white text-black' : !seen && !found && 'hover:bg-white/14')}
            >
              {seen && !here ? <span className="text-head font-semibold text-soft">{steps(i)}</span> : <Mark done={here} className={clsx('w-[min(44%,3.6rem)] transition-[scale,opacity] duration-300 ease-out', here ? 'scale-115' : found ? 'opacity-25' : 'group-hover:scale-112')} />}
            </button>
          )
        })}
      </div>
    </Section>
  )
}
