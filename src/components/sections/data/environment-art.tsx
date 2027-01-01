import clsx from 'clsx'
import { Check, MousePointer2 } from 'lucide-react'
import { Live } from '@/components/drawing/live'
import { Sim } from '@/components/ui/sim'

const box = 'rounded-md border border-line bg-white'

/** The same company at four moments: a history an agent has to read before it acts. Phones leave one out to fit. */
export function HistoryArt() {
  const days = [['Mon', 'Price list changes'], ['Tue', 'Two orders are merged'], ['Thu', 'A supplier goes quiet'], ['Fri', 'The task starts here']] as const
  return (
    <div className="flex h-full flex-col justify-center gap-2 p-5 sm:p-10">
      {days.map(([day, what], i) => (
        <div key={day} className={clsx('flex items-center gap-3 sm:gap-4', i === 1 && 'max-sm:hidden')}>
          <span className="w-9 shrink-0 text-[0.9375rem] text-soft">{day}</span>
          <span className={i === 3 ? 'grow rounded-md bg-fox p-3 font-medium sm:p-4' : `${box} grow p-3 sm:p-4`}>{what}</span>
        </div>
      ))}
      <Sim className="ml-12 mt-2 sm:ml-13">Sample data</Sim>
    </div>
  )
}

/** Three things that go wrong on purpose. */
export function SnagArt() {
  const snags = [['Customer list', 'One person, twice'], ['Stock count', 'Nine days old'], ['Approval', 'The manager is away']] as const
  return (
    <div className="flex h-full flex-col justify-center p-5 sm:p-10">
      <div className={`${box} divide-y divide-line`}>
        {snags.map(([where, what], i) => (
          <div key={where} className={clsx('flex items-center gap-4 p-3 sm:p-5', i === 2 && 'max-sm:hidden')}>
            <svg viewBox="0 0 24 24" className="size-8 shrink-0" aria-hidden="true"><path d="M2 2H22V22H2Z" className="fill-fox" /><path d="M12 6V13M12 16V18" stroke="#171717" strokeWidth="2.5" /></svg>
            <p><span className="block text-[0.9375rem] text-soft">{where}</span><span className="font-medium">{what}</span></p>
          </div>
        ))}
      </div>
      <Sim className="mt-4">Sample data</Sim>
    </div>
  )
}

/** A desktop with two windows, and the agent's pointer on its way from one to the other. */
export function DesktopArt() {
  return (
    <div className="relative h-full p-4 sm:p-7">
      <div className="absolute left-[6%] top-[9%] w-[58%] rounded-lg border border-edge bg-white">
        <p className="border-b border-line px-3 py-2 text-sm font-medium">Spending, March</p>
        <div className="grid grid-cols-3 text-sm">{['Travel', '410', 'Ready', 'Print', '96', 'Ready', 'Repairs', '1,240', 'Check'].map((cell, i) => <span key={i} className="border-b border-r border-line px-2 py-1.5 sm:px-3 sm:py-2.5">{cell}</span>)}</div>
      </div>
      <div className="absolute bottom-[17%] right-[6%] w-[56%] rounded-lg border-2 border-ink bg-white">
        <p className="border-b border-line px-3 py-2 text-sm font-medium">New message</p>
        <p className="px-3 py-3 text-sm sm:py-5 sm:text-base">Is the repairs total right?</p>
        <p className="m-3 mt-0 inline-block rounded-sm bg-fox px-3 py-1.5 text-sm font-medium">Send</p>
        <MousePointer2 size={28} className="absolute bottom-0 left-14 fill-coal stroke-[#ffffff]" aria-hidden="true" />
      </div>
      <Sim className="absolute bottom-[5%] left-[6%]">Sample data</Sim>
    </div>
  )
}

/** The same task, made longer and less tidy from left to right. */
export function LevelsArt() {
  const levels = [['One app', 2], ['Two apps', 4], ['Apps disagree', 6], ['Plan changes', 9]] as const
  return (
    <div className="flex h-full flex-col p-5 sm:p-10">
      <div className="grid grow grid-cols-4 items-end gap-2 sm:gap-4">
        {levels.map(([name, steps], i) => (
          <div key={name} className="flex h-full flex-col justify-end gap-1 sm:gap-1.5">
            {Array.from({ length: steps }, (_, k) => <span key={k} className={i === 3 ? 'h-[7.5%] rounded-sm bg-fox' : 'h-[7.5%] rounded-sm bg-ink'} />)}
            <span className="mt-2 min-h-10 text-sm leading-tight sm:text-[0.9375rem]">{name}</span>
          </div>
        ))}
      </div>
      <Sim className="mt-3">Each block is a step. Sample data</Sim>
    </div>
  )
}

const stops = [
  { name: 'Read the request', x: 8, y: 22 }, { name: 'Search the files', x: 30, y: 62 }, { name: 'Ask a colleague', x: 50, y: 22 },
  { name: 'Update the plan', x: 70, y: 62 }, { name: 'Report back', x: 92, y: 22 },
]
/** One task on its way through five tools. */
export function TaskRoute() {
  return (
    <Live className="mt-12 lg:mt-20">
      <div className="relative hidden h-52 lg:block">
        <svg viewBox="0 0 1000 256" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full" aria-hidden="true">
          {['stroke-seam', 'pulse stroke-fox'].map((look) => <path key={look} pathLength={100} className={look} strokeWidth="3" d="M80 56H150C210 56 210 159 270 159H330C410 159 410 56 470 56H530C610 56 610 159 670 159H730C800 159 800 56 860 56H920" />)}
        </svg>
        {stops.map(({ name, x, y }) => <p key={name} style={{ left: `${x}%`, top: `${y}%` }} className="absolute w-44 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-edge bg-white px-4 py-4 text-center font-medium">{name}</p>)}
      </div>
      <ol className="space-y-2 lg:hidden">{stops.map(({ name }) => <li key={name} className="flex items-center gap-3 rounded-lg border border-edge bg-white p-4 font-medium"><Check size={18} className="text-fox" aria-hidden="true" />{name}</li>)}</ol>
      <Sim className="mt-8">Sample data</Sim>
    </Live>
  )
}
