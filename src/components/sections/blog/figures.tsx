import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Live } from '@/components/drawing/live'
import { Sim } from '@/components/ui/sim'

/** A small panel between two parts of an article. */
function Figure({ caption, wide, children }: { caption: string; /** Too wide for the smallest phones, so it scrolls by itself. */ wide?: boolean; children: ReactNode }) {
  return (
    <figure className="mt-10 rounded-xl bg-paper p-5 text-base leading-normal sm:p-7">
      <figcaption className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"><span className="font-medium">{caption}</span><Sim>Sample data</Sim></figcaption>
      {wide ? <div role="group" aria-label={caption} tabIndex={0} className="overflow-x-auto">{children}</div> : children}
    </figure>
  )
}

function Table({ head, rows, marked }: { head: string[]; rows: string[][]; /** Rows that stand out. */ marked?: number[] }) {
  return (
    <table className="w-full min-w-96 text-left text-[0.9375rem]">
      <thead><tr>{head.map((name) => <th key={name} scope="col" className="border-b border-edge py-2 pr-4 font-normal first:pl-2 text-soft">{name}</th>)}</tr></thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={row[0]} className={clsx(marked?.includes(i) && 'bg-fox')}>
            {row.map((cell, j) => (j === 0 ? <th key={j} scope="row" className="border-b border-line px-2 py-2.5 font-medium">{cell}</th> : <td key={j} className="border-b border-line py-2.5 pr-4">{cell}</td>))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const sentence = [
  ['Every complete application', 'What it covers'], ['gets a decision', 'What changes'], ['within five working days,', 'The measure'],
  ['and every incomplete one', 'The edge'], ['gets a list of what’s missing', 'What changes'], ['on the same day.', 'The measure'],
]

const lanes = [
  { name: 'Goes straight through', text: 'Familiar, and easy to reverse. A few are picked at random and read in full.', width: 'w-full' },
  { name: 'A person checks', text: 'The system is unsure, or the letter is unlike the ones it was tested on.', width: 'w-2/5' },
  { name: 'A person decides', text: 'It can’t be taken back, however sure the system is.', width: 'w-1/6' },
]

/** One picture for each article, and the part it follows. */
export const figures: Record<string, { after: number; art: ReactNode }> = {
  'why-pilots-stall': {
    after: 2,
    art: (
      <Figure caption="The same job, on two different days" wide>
        <Table head={['', 'The demonstration', 'A Tuesday']} rows={[['Reports', 'Forty, picked by hand', 'Whatever arrives'], ['Rules', 'Explained in the room', 'Known, never written'], ['Ordering', 'Typed in afterward', 'Has to happen by itself'], ['When it’s wrong', 'Someone laughs', 'Someone needs to hear']]} />
      </Figure>
    ),
  },
  'definition-of-done': {
    after: 2,
    art: (
      <Figure caption="The permit office’s sentence, taken apart">
        <dl>
          {sentence.map(([words, part]) => (
            <div key={words} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-line py-2.5">
              <dt className="text-sub">{words}</dt>
              <dd className="text-[0.9375rem] text-soft">{part}</dd>
            </div>
          ))}
        </dl>
      </Figure>
    ),
  },
  'testing-before-trust': {
    after: 3,
    art: (
      <Figure caption="Five settled claims, read again" wide>
        <Table
          head={['Claim', 'We decided', 'It answered', 'What it costs']}
          marked={[3]}
          rows={[['Torn sail', 'Pay', 'Pay', 'Nothing'], ['Engine fire', 'Specialist', 'Specialist', 'Nothing'], ['Lost anchor', 'Pay', 'Specialist', 'An hour'], ['Two owners', 'Ask for more', 'Pay', 'A wrong payment'], ['Dark photo', 'Ask for more', 'Ask for more', 'Nothing']]}
        />
      </Figure>
    ),
  },
  'environments-not-examples': {
    after: 1,
    art: (
      <Figure caption="An action changes what comes next">
        <Live>
          <svg viewBox="0 0 360 250" className="mx-auto w-full max-w-md" role="img" aria-label="A loop of four steps: look, act, the world changes, look again. A check reads the changed world.">
            <path d="M76 28H284V148H76Z" fill="none" stroke="var(--color-edge)" strokeWidth="1.5" />
            <path d="M284 172V216" fill="none" stroke="var(--color-edge)" strokeWidth="1.5" strokeDasharray="4 5" />
            <path d="M76 28H284V148H76Z" pathLength="100" className="pulse" fill="none" stroke="var(--color-fox)" strokeWidth="4" />
            {([[76, 28, 'Look'], [284, 28, 'Act'], [284, 148, 'World changes'], [76, 148, 'Look again']] as const).map(([x, y, name], i) => (
              <g key={name}>
                <rect x={x - 70} y={y - 24} width="140" height="48" rx="6" fill={i === 2 ? 'var(--color-fox)' : 'var(--color-white)'} stroke="var(--color-ink)" />
                <text x={x} y={y + 6} textAnchor="middle" fontSize="17" fill="var(--color-coal)">{name}</text>
              </g>
            ))}
            <text x="284" y="236" textAnchor="middle" fontSize="17" fill="var(--color-ink)">Check the fact</text>
          </svg>
        </Live>
      </Figure>
    ),
  },
  'people-in-the-loop': {
    after: 3,
    art: (
      <Figure caption="A day of referral letters, sorted by risk">
        <ul className="space-y-6">
          {lanes.map(({ name, text, width }, i) => (
            <li key={name}>
              <p className="font-medium">{name}</p>
              <span aria-hidden="true" className={clsx('my-2 block h-3 rounded-sm', width, i === 2 ? 'bg-fox' : i === 1 ? 'bg-ink' : 'bg-edge')} />
              <p className="text-[0.9375rem] text-soft">{text}</p>
            </li>
          ))}
        </ul>
      </Figure>
    ),
  },
  'public-services': {
    after: 3,
    art: (
      <Figure caption="A letter that explains itself">
        <div className="space-y-4 rounded-lg bg-white p-5 sm:p-7">
          <p className="text-sub">We need one more paper from you</p>
          <p>Your application has everything except proof of your current address. A lease or a recent bill is enough.</p>
          <p>You keep your place in line while you send it.</p>
          <p className="border-t border-line pt-4 text-[0.9375rem] text-soft">A computer checked your papers. If you think it’s wrong, call or come in, and a person will look again.</p>
        </div>
      </Figure>
    ),
  },
}
