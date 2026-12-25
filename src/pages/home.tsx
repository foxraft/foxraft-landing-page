import { ButtonLink } from '@/components/button'
import { Ask } from '@/components/home/ask'
import { Board } from '@/components/home/board'
import { Hand } from '@/components/home/hand'
import { Pay } from '@/components/home/pay'
import { Run } from '@/components/home/run'
import { SayIt } from '@/components/say-it'
import { Section, Wrap } from '@/components/section'

export default function Home() {
  return (
    <>
      <Section tone="black">
        <Wrap className="grid gap-x-16 gap-y-7 pt-8 pb-8 lg:grid-cols-[minmax(52vw,1fr)_minmax(20rem,27rem)] lg:items-end">
          <h1 className="rise text-hero">Pay for finished work.</h1>
          <div>
            <p className="text-lead text-soft">
              Name a job and agree what counts as done. We run it with AI and people. You pay for each result that meets the standard, and nothing for the rest.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/contact.html">Start a job</ButtonLink>
              <ButtonLink href="#how" look="line" arrow={false}>How it runs</ButtonLink>
            </div>
          </div>
        </Wrap>
        <Board />
      </Section>
      <Pay />
      <Run />
      <Hand />
      <Ask />
      <SayIt />
    </>
  )
}
