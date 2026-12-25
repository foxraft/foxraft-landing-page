import { useState, type ReactNode } from 'react'
import { Section, Wrap } from '@/components/section'
import { Slider } from '@/components/slider'
import { Rolling } from '@/components/rolling'

const LONGEST = 1.4 // The job plus 40% done again fills the full width.
const share = (part: number) => `${(part / LONGEST) * 100}%`

function Way({ name, line, children }: { name: string; line: ReactNode; children: ReactNode }) {
  return (
    <li className="border-t border-line py-7">
      <h3 className="text-head font-semibold">{name}</h3>
      <div className="my-4 flex h-14 [&>*]:transition-[width] [&>*]:duration-500 [&>*]:ease-out sm:h-18" aria-hidden="true">{children}</div>
      <p className="max-w-[34em]">{line}</p>
    </li>
  )
}

export function Pay() {
  const [volume, setVolume] = useState(400)
  const [minutes, setMinutes] = useState(7)
  const [redo, setRedo] = useState(12)
  const again = redo / 100
  const hours = Math.max(1, Math.round((volume * minutes * (1 + again)) / 60))
  const fixing = Math.round((volume * minutes * again) / 60)
  const missed = Math.round(volume * again)
  const month = <strong><Rolling value={hours} /> {hours === 1 ? 'hour' : 'hours'} a month</strong>

  return (
    <Section tone="white" className="py-section" aria-labelledby="pay-title">
      <Wrap className="grid gap-x-20 gap-y-14 lg:grid-cols-[5fr_7fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="pay-title" className="text-title">What are you paying for now?</h2>
          <p className="mt-6 max-w-[30em] text-lead text-soft">The same work costs you different things, depending on how you buy it. Put in your own numbers.</p>
          <div className="mt-10 max-w-lg space-y-5">
            <Slider label="Pieces of work a month" value={volume} onChange={setVolume} min={50} max={3000} step={50} />
            <Slider label="Minutes each one takes" value={minutes} onChange={setMinutes} min={1} max={45} show={(n) => `${n} min`} />
            <Slider label="How many come out wrong" value={redo} onChange={setRedo} min={0} max={40} show={(n) => `${n}%`} />
          </div>
        </div>
        <ul className="border-b border-line">
          <Way
            name="You pay per seat"
            line={<>You buy the software, and your own team still does the work: {month}{fixing ? <>, with <Rolling value={fixing} /> of them spent fixing mistakes</> : redo ? ', fixing mistakes included' : ''}.</>}
          >
            <div className="border-2 border-black" style={{ width: share(1) }} />
            <div className="hatch border-2 border-l-0 border-black" style={{ width: share(again), opacity: redo ? 1 : 0 }} />
          </Way>
          <Way
            name="You pay per hour"
            line={<>Someone else does the work, and you pay for {month}. Mistakes cost you twice, because fixing them takes hours too.</>}
          >
            <div className="bg-black" style={{ width: share(1) }} />
            <div className="hatch border-2 border-l-0 border-black" style={{ width: share(again), opacity: redo ? 1 : 0 }} />
          </Way>
          <Way
            name="You pay per result"
            line={<>You pay for <strong><Rolling value={volume - missed} /> finished pieces</strong>. {missed ? <>The <Rolling value={missed} /> that came out wrong {missed === 1 ? 'isn’t' : 'aren’t'} on the bill.</> : 'If one comes out wrong, it isn’t on the bill.'}</>}
          >
            <div className="bg-fox" style={{ width: share(1 - again) }} />
            <div className="border-2 border-l-0 border-dashed border-black/40" style={{ width: share(again), opacity: redo ? 1 : 0 }} />
          </Way>
        </ul>
      </Wrap>
    </Section>
  )
}
