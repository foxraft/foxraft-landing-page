import { ArrowRight, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/components/button'
import { Section, Wrap, type Tone } from '@/components/section'
import type { Product } from '@/content/products'
import { editBrief, useBrief } from '@/lib/brief'
import { announce } from '@/lib/news'
import { Link } from '@/lib/router'

const noteFor = (product: Product) => `Would use ${product.name}`

export function useVote(product: Product) {
  const { notes } = useBrief()
  const note = noteFor(product)
  const voted = notes.includes(note)
  const vote = () => {
    editBrief({ notes: voted ? notes.filter((other) => other !== note) : [...notes, note] })
    if (!voted) announce(`${product.name} noted in your brief`)
  }
  return { voted, vote }
}

/** The frame around each demo: what it is, the demo, and a way to say you want it. */
export function Demo({ product, tone, children }: { product: Product; tone: Tone; children: ReactNode }) {
  const { voted, vote } = useVote(product)
  return (
    <Section tone={tone} id={product.id} className="py-section" aria-labelledby={`${product.id}-title`}>
      <Wrap>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
          <div>
            <h2 id={`${product.id}-title`} className="text-title">{product.name}</h2>
            <p className="mt-4 max-w-[32em] text-lead text-soft">{product.line}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {voted && <Link href="/contact.html" className="link flex items-center gap-2 font-medium">Tell us how you’d use it <ArrowRight className="size-4.5" aria-hidden="true" /></Link>}
            <Button look={voted ? 'line' : 'accent'} size="lg" aria-pressed={voted} onClick={vote}>
              {voted ? 'Noted. Undo' : <><Plus className="size-5" aria-hidden="true" /> I’d use this</>}
            </Button>
          </div>
        </div>
        {children}
      </Wrap>
    </Section>
  )
}
