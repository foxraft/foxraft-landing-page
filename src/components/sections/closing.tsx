import { Beam, beams, Plank, PLANKS, seat } from '@/components/drawing/raft'
import { shift } from '@/components/drawing/iso'
import { ButtonLink } from '@/components/ui/button'

/** The last word on a dark page, and its one light area: the finished raft, on paper. */
export function Closing({ title, text, action = 'Discuss an engagement', href = '/contact' }: { title: string; text: string; action?: string; href?: string }) {
  return (
    <section className="day relative overflow-hidden" aria-labelledby="closing-title">
      <div className="shell relative z-10 pt-20 lg:pb-28 lg:pt-32">
        <h2 id="closing-title" className="max-w-[15ch] text-display">{title}</h2>
        <p className="mt-8 max-w-[38ch] text-lead text-soft lg:mt-12">{text}</p>
        <ButtonLink href={href} look="ink" className="mt-8 min-h-14 px-7 text-lg">{action}</ButtonLink>
      </div>
      <svg viewBox="-400 -210 800 440" className="iso iso-paper pointer-events-none -mb-10 mt-6 w-[150%] max-w-none max-lg:-ml-[15%] lg:absolute lg:-bottom-24 lg:-right-32 lg:m-0 lg:w-[62%]" aria-hidden="true">
        {Array.from({ length: PLANKS }, (_, i) => <g key={i} transform={shift(seat(i))}><Plank kind={i} /></g>)}
        {beams.map((y) => <Beam key={y} y={y} />)}
      </svg>
    </section>
  )
}
