import { BadgeCheck, Blend, Box, Cable, ClipboardList, Eye, MapPin, PackageCheck, Repeat, Ruler } from 'lucide-react'
import { Band, Hero } from '@/components/kit/hero'
import { Picture, type Scene } from '@/components/kit/picture'
import { Block, Callout, Features, Head, Rows } from '@/components/kit/sections'
import { HeldBackArt, TimelineArt, TwoArms, Wearable, YourMachine } from '@/components/sections/data/physical-art'
import { SensorScene } from '@/components/sections/data/sensor-scene'
import { Page } from '@/components/ui/section'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({
  title: 'Data for physical AI',
  description: 'Foxraft is developing a way to record, describe and check the data robots and machines learn from.',
  path: '/data/physical-ai',
})
const contact = '/contact/?about=/data/physical-ai'
const overview = [
  { icon: MapPin, title: 'Recorded where it happens', text: 'On real benches and floors, with the clutter and poor light that come with them.' },
  { icon: Cable, title: 'Every sensor on one clock', text: 'Pictures, distance, motion and touch, lined up to the same moment.' },
  { icon: Blend, title: 'Varied on purpose', text: 'Other objects, other hands, other rooms. Otherwise a robot only learns one table.' },
  { icon: Eye, title: 'Checked by people', text: 'Someone would watch the recording and confirm what it shows before it’s used.' },
]
const bodies = [
  { art: <TwoArms />, name: 'Two-armed robots', text: 'A person steers the arms, and the machine remembers each movement.' },
  { art: <Wearable />, name: 'People wearing sensors', text: 'Ordinary work, recorded from the worker’s own point of view.' },
  { art: <YourMachine />, name: 'The machine you run', text: 'Your hardware, your task and the sensors it already carries.' },
]
const places: { scene: Scene; name: string; text: string }[] = [
  { scene: 'line', name: 'Workshops', text: 'Short, exact movements, repeated with small differences.' },
  { scene: 'rail', name: 'Yards', text: 'Heavy loads, long distances and people on foot.' },
  { scene: 'harvest', name: 'Open ground', text: 'Dust, weather and surfaces that are never flat.' },
]

export default function PhysicalAiPage() {
  return (
    <Page>
      <Hero scene="factory" status="direction" title="Data for machines that move" text="A robot can’t learn a job from text. We’re developing a way to record the work itself." action="Talk to us" href={contact} />
      <Block titled="overview">
        <Head id="overview" label="What we’re building" title="From one good movement to a dataset" />
        <ul className="mx-auto mt-12 grid max-w-5xl gap-x-16 gap-y-12 sm:grid-cols-2 lg:mt-16">
          {overview.map(({ icon: Icon, title, text }) => <li key={title} className="flex gap-5"><span className="grid size-11 shrink-0 place-items-center rounded-md bg-paper"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span><div><h3 className="text-sub font-medium">{title}</h3><p className="mt-2 text-[1.0625rem] leading-relaxed text-soft">{text}</p></div></li>)}
        </ul>
      </Block>
      <Callout tone="fox" by="Why we’d keep the failures">A cup that slips teaches more than a hundred that don’t. The bad attempts belong in the data, labeled as what they are.</Callout>
      <Block titled="sensors">
        <Head id="sensors" label="Try it" title="The same moment, five ways" text="Each sensor knows something the others miss. Together they tell a machine what happened." />
        <SensorScene />
      </Block>
      <Block titled="bodies" className="[&>div]:pt-0">
        <Head id="bodies" title="Whatever does the work" text="Three ways of recording we’re planning for." />
        <ul className="mt-12 grid gap-x-3 gap-y-10 md:grid-cols-3 lg:mt-16">
          {bodies.map(({ art, name, text }) => <li key={name}><div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-xl bg-paper">{art}</div><h3 className="mt-6 text-sub font-medium">{name}</h3><p className="mt-2 max-w-[36ch] pr-4 text-[1.0625rem] leading-relaxed text-soft">{text}</p></li>)}
        </ul>
      </Block>
      <Block titled="places" className="[&>div]:pt-0">
        <Head id="places" title="Wherever it’s done" text="We have no collection sites yet. These are the kinds of places we have in mind." />
        <ul className="mt-12 grid gap-x-3 gap-y-10 md:grid-cols-3 lg:mt-16">
          {places.map(({ scene, name, text }) => <li key={name}><div className="relative aspect-[4/3] overflow-hidden rounded-xl"><Picture scene={scene} /></div><h3 className="mt-6 text-sub font-medium">{name}</h3><p className="mt-2 max-w-[36ch] pr-4 text-[1.0625rem] leading-relaxed text-soft">{text}</p></li>)}
        </ul>
        <Rows items={[
          { title: 'Every second described', text: 'A recording is only useful once it says what’s happening. We’d mark the action, the object and how it ended.', visual: <TimelineArt /> },
          { title: 'Tested on what it hasn’t seen', text: 'Part of every set would stay out of training, so an improvement can be measured and not just hoped for.', visual: <HeldBackArt /> },
        ]} />
      </Block>
      <Block grey titled="together">
        <Head id="together" title="How we’d work with you" />
        <Features items={[
          { icon: ClipboardList, title: 'Start with the task', text: 'We write down what the machine must do, and what counts as done.' },
          { icon: Box, title: 'Try a small batch', text: 'A few recordings first. You see the format before there’s a lot of it.' },
          { icon: Ruler, title: 'Agree what’s good enough', text: 'Sharpness, timing and missing data each get a limit we can check.' },
          { icon: Repeat, title: 'Record what fails', text: 'The next batch comes from the cases your machine got wrong.' },
          { icon: BadgeCheck, title: 'Ask the people in it', text: 'Anyone who’s recorded should know, agree and be able to say no.' },
          { icon: PackageCheck, title: 'Settle who keeps what', text: 'Storage, ownership and security terms are agreed in each engagement.' },
        ]} className="[&>li>span]:bg-white" />
      </Block>
      <div className="pt-8 lg:pt-20"><Band scene="harvest" title="What should your machine learn to do?" text="Describe one movement. That’s enough to start the conversation." action="Talk to us" href={contact} /></div>
    </Page>
  )
}
