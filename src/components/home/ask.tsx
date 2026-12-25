import clsx from 'clsx'
import { Plus, Search, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useId, useState } from 'react'
import { Section, Wrap } from '@/components/section'
import { questions } from '@/content/questions'
import { score } from '@/lib/match'
import { Link, useRouter } from '@/lib/router'

/** Type a question and the closest answers rise to the top, with the best one open. */
export function Ask() {
  const id = useId()
  const { hash, visit } = useRouter()
  const [search, setSearch] = useState('')
  const [opened, setOpened] = useState<string | null>(questions[0]!.q)
  // Links such as /#answer-2 open that answer.
  useEffect(() => {
    const linked = questions[Number(hash.match(/^#answer-(\d+)$/)?.[1] ?? -1)]
    if (!linked) return
    setSearch('')
    setOpened(linked.q)
  }, [hash, visit])

  const ranked = questions.map((item) => ({ item, points: score(search, `${item.q} ${item.words}`) }))
  const found = search.trim() ? ranked.filter(({ points }) => points > 0).sort((a, b) => b.points - a.points) : ranked
  const list = found.length ? found : ranked
  const none = search.trim().length > 2 && !found.length

  const type = (text: string) => {
    setSearch(text)
    const best = questions.map((item) => ({ q: item.q, points: score(text, `${item.q} ${item.words}`) })).sort((a, b) => b.points - a.points)[0]!
    if (best.points > 0) setOpened(best.q)
  }

  return (
    <Section tone="black" className="py-section" aria-labelledby="ask-title">
      <Wrap className="grid gap-x-20 gap-y-12 lg:grid-cols-[5fr_7fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="ask-title" className="text-title">Ask before you buy</h2>
          <label className="mt-9 flex items-center gap-4 border-b-2 border-fg focus-within:border-fox">
            <Search className="size-6 shrink-0" aria-hidden="true" />
            <span className="sr-only">Type a question</span>
            <input
              value={search} onChange={(event) => type(event.target.value)} placeholder="Try “mistakes” or “our data”" autoComplete="off"
              className="h-16 w-full min-w-0 bg-transparent text-lead outline-none"
            />
            {search && <button type="button" aria-label="Clear" onClick={() => setSearch('')} className="grid size-11 shrink-0 place-items-center hover:bg-fg hover:text-bg"><X aria-hidden="true" /></button>}
          </label>
          <p role="status" className="mt-4 min-h-[3em] text-soft">
            {none ? <>We haven’t written an answer to that yet. <Link href="/contact.html" className="link text-fg">Ask us directly</Link></>
              : search.trim() ? `${found.length} ${found.length === 1 ? 'answer' : 'answers'}, closest first.` : 'These are written answers, not a chatbot.'}
          </p>
        </div>
        <ul>
          {list.map(({ item }) => {
            const on = opened === item.q
            const panel = `${id}-${questions.indexOf(item)}`
            return (
              <motion.li key={item.q} id={`answer-${questions.indexOf(item)}`} layout="position" transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }} className="scroll-mt-6 border-t border-line last:border-b">
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={panel} onClick={() => setOpened(on ? null : item.q)} className="group flex w-full items-center justify-between gap-6 py-5 text-left text-head font-semibold">
                    {item.q}
                    <span className={clsx('grid size-10 shrink-0 place-items-center transition-colors duration-200', on ? 'bg-fox text-black' : 'group-hover:bg-tint')}>
                      <Plus className={clsx('transition-transform duration-300 ease-out', on && 'rotate-45')} aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div id={panel} inert={!on} className={clsx('grid transition-[grid-template-rows] duration-400 ease-out', on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                  <p className="overflow-hidden text-lead text-soft"><span className="block max-w-[38em] pb-7">{item.a}</span></p>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </Wrap>
    </Section>
  )
}
