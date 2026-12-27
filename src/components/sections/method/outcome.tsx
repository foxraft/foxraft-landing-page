import { DefinitionBuilder } from './definition-builder'
import { Live } from '@/components/drawing/live'
import { Hint } from '@/components/ui/hint'
import { Section, SectionHead } from '@/components/ui/section'

/** Try it: say what a finished piece of work looks like. */
export function Outcome() {
  return (
    <Section id="outcome" titled="outcome-title" deck>
      <SectionHead id="outcome-title" title="Start with what “done” means"><p>Before we build anything, we’d write one sentence with you that says when the work counts. Everything after it is measured against that.</p></SectionHead>
      <Hint className="mt-10 lg:mt-14">Select what has to be true, and the sentence writes itself.</Hint>
      <Live className="mt-6"><DefinitionBuilder /></Live>
    </Section>
  )
}
