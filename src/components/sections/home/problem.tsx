import { Section } from '@/components/ui/section'
import { ProblemPicture } from './problem-picture'

/** The problem, and what changes: five systems that each hold a piece, then one picture. */
export function Problem() {
  return (
    <Section id="problem" titled="problem-title" deck>
      <h2 id="problem-title" className="text-plate">
        <span className="block">Your business has the information.</span> <span className="block text-soft">Why is getting an answer still difficult?</span>
      </h2>
      <ProblemPicture />
    </Section>
  )
}
