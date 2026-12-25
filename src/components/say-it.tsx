import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { editBrief } from '@/lib/brief'
import { closestJob, volumeIn } from '@/lib/match'
import { useRouter } from '@/lib/router'
import { Section, Wrap, type Tone } from './section'

const starts = ['Match 400 supplier invoices a month', 'Answer refund requests within our policy', 'Turn 1,200 products into listings', 'Check 60 contracts a month for renewal dates']

/** The last thing on a page: one box, and the brief is started. */
export function SayIt({ tone = 'fox', title = 'What do you want done?' }: { tone?: Tone; title?: string }) {
  const { go } = useRouter()
  const [text, setText] = useState('')

  const start = () => {
    const work = text.trim()
    if (work) {
      const job = closestJob(work)
      editBrief({ work, volume: volumeIn(work), done: job?.counts ?? [] })
    }
    go('/contact.html')
  }

  return (
    <Section tone={tone} className="py-section" aria-labelledby="say-title">
      <Wrap>
        <h2 id="say-title" className="text-hero">{title}</h2>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            start()
          }}
          className="mt-12 flex items-stretch border-3 border-fg bg-bg focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-fg max-sm:flex-col"
        >
          <label htmlFor="say-work" className="sr-only">Describe the work in a sentence</label>
          <input
            id="say-work" value={text} onChange={(event) => setText(event.target.value)} maxLength={300} autoComplete="off" placeholder="Describe it in a sentence"
            className="min-w-0 grow bg-transparent px-5 py-5 text-head font-medium outline-none sm:px-7 sm:py-7"
          />
          <button type="submit" className="btn flex min-h-16 items-center justify-center gap-3 bg-fg px-8 text-lead font-medium text-bg [--fill:var(--bg)] [--on-fill:var(--fg)]">
            Start the brief <ArrowRight className="arrow" aria-hidden="true" />
          </button>
        </form>
        <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Examples">
          {starts.map((start) => (
            <li key={start}>
              <button type="button" onClick={() => setText(start)} className="min-h-11 px-4 py-2 text-left shadow-[inset_0_0_0_1px_var(--fg)] transition-colors hover:bg-fg hover:text-bg">{start}</button>
            </li>
          ))}
        </ul>
      </Wrap>
    </Section>
  )
}
