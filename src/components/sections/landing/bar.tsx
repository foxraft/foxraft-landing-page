import { ClipboardCheck, Scale, Target } from 'lucide-react'
import { Block, Features, Head } from '@/components/kit/sections'

/** How the work is judged. */
export function Bar() {
  return (
    <Block titled="bar-title">
      <Head id="bar-title" left title="We set the bar with you, before we build." />
      <Features cards items={[
        { icon: Target, title: 'One outcome, in writing', text: 'We agree on what done means in a sentence both sides can check. Everything else follows from it.' },
        { icon: ClipboardCheck, title: 'Tested on your own cases', text: 'Your past decisions are the exam. You see the results before anything goes live.' },
        { icon: Scale, title: 'Judged by what happens next', text: 'The system is reviewed against the same sentence after launch, and changed when it falls short.' },
      ]} />
    </Block>
  )
}
