import Link from 'next/link'
import { PlainHero } from '@/components/kit/hero'
import { Questions } from '@/components/sections/evals/questions'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Research papers',
  description: 'Foxraft hasn’t published any papers yet. These are the open questions we’re working on, and how we’d answer them.',
  path: '/research/papers',
})

export default function PapersPage() {
  return (
    <Page>
      <PlainHero left title="Questions first, papers later" text="We haven’t published anything yet. Here’s what we’re trying to find out." />
      <div className="shell grid items-start gap-x-16 gap-y-14 pb-20 lg:grid-cols-[1fr_21rem] lg:pb-32">
        <Questions />
        <aside aria-labelledby="papers-title" className="night rounded-xl p-7 lg:sticky lg:top-28">
          <p className="text-[5rem] leading-none tracking-[-0.05em]" aria-hidden="true">0</p>
          <h2 id="papers-title" className="mt-3 text-head">No papers published yet</h2>
          <p className="mt-4 text-soft">When the first one is ready, it’ll be here with:</p>
          <ul className="mt-5 border-t border-line">{['The question and the answer', 'How we tested it', 'What didn’t work', 'The data, where we can share it'].map((item) => <li key={item} className="flex gap-3 border-b border-line py-3"><span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-fox" />{item}</li>)}</ul>
          <p className="mt-6">Working on one of these? <Link href="/contact/?about=/research/papers" className="textlink">Compare notes with us</Link></p>
        </aside>
      </div>
    </Page>
  )
}
