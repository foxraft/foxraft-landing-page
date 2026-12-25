import Link from 'next/link'
import { SolutionCard } from '@/components/cards/solution-card'
import { Note } from '@/components/ui/note'
import { Reveal } from '@/components/ui/reveal'
import { solutions } from '@/data/solutions'

export function Featured() {
  const featured = [...solutions].sort((a, b) => b.weight - a.weight).slice(0, 4)
  return (
    <section className="border-t border-line bg-paper">
      <div className="shell band">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-[17ch] text-title">Problems we’d like to take off your desk</h2>
          <Link href="/solutions" className="textlink shrink-0 self-start lg:self-auto">See all {solutions.length} solutions</Link>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {featured.map((solution, index) => (
            <li key={solution.slug}>
              <Reveal delay={(index % 2) * 0.08} className="h-full"><SolutionCard solution={solution} /></Reveal>
            </li>
          ))}
        </ul>
        <Note className="mt-6">Solutions are proposals we’re exploring. Prices are illustrative.</Note>
      </div>
    </section>
  )
}
