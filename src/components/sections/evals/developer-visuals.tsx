import clsx from 'clsx'
import { Sim } from '@/components/ui/sim'
import { Screen } from './screen'

const skills = [
  ['Following instructions', 74, 83], ['Long documents', 61, 72], ['Using tools', 58, 70], ['Arithmetic', 81, 72], ['Saying “I don’t know”', 49, 63],
] as const

/** Two versions of one model on the same tests. The overall score rises, and one skill quietly falls. */
export function Versions() {
  return (
    <Screen title="Version 4 against version 3">
      <div className="grid grow gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <div className="flex flex-col justify-between gap-6">
          <div><p className="text-soft">Average score</p><p className="mt-3 text-plate">65 to 72</p></div>
          <p className="text-lead text-soft">The average looks like good news. Arithmetic got worse, and only the breakdown shows it.</p>
        </div>
        <ul>
          {skills.map(([name, before, after]) => {
            const fell = after < before
            return (
              <li key={name} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 border-b border-line py-4 last:border-0 sm:grid-cols-[12rem_1fr_7rem]">
                <span>{name}</span>
                <span className="text-right text-[0.9375rem] sm:order-3">{before} to {after}{fell && <span className="ml-2 rounded-sm bg-fox px-1.5 py-0.5">Fell</span>}</span>
                <span aria-hidden="true" className="relative h-4 max-sm:col-span-2">
                  <span className="absolute inset-x-0 top-1/2 h-px bg-line" />
                  <span className={clsx('absolute top-1/2 h-1 -translate-y-1/2', fell ? 'bg-fox' : 'bg-ink')} style={{ left: `${Math.min(before, after)}%`, width: `${Math.abs(after - before)}%` }} />
                  <span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 border-2 border-ink bg-ground" style={{ left: `${before}%` }} />
                  <span className={clsx('absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2', fell ? 'bg-fox' : 'bg-ink')} style={{ left: `${after}%` }} />
                </span>
              </li>
            )
          })}
        </ul>
      </div>
      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-soft"><span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 border-2 border-ink" />Version 3</span><span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 bg-ink" />Version 4</span></p>
    </Screen>
  )
}

const areas = ['Facts', 'Privacy', 'Orders', 'Fairness', 'Actions']
const testers: [string, number[]][] = [
  ['Nurse', [7, 4, 0, 3, 1]], ['Contract lawyer', [9, 2, 1, 1, 0]], ['Security engineer', [1, 5, 11, 0, 8]], ['Linguist', [3, 1, 6, 7, 0]], ['Benefits officer', [5, 3, 0, 9, 2]],
]

/** What people of different trades find in the same model. The darker the square, the more they found. */
export function TesterGrid() {
  return (
    <div className="mt-12 grid items-center gap-x-16 gap-y-10 rounded-xl bg-paper p-5 sm:p-8 lg:mt-16 lg:grid-cols-[2fr_3fr] lg:p-14">
      <div>
        <h3 className="text-title font-normal">Each trade sees a different weakness</h3>
        <p className="mt-4 max-w-[42ch] text-lead text-soft">A security engineer hides orders in a file. A benefits officer notices that two families got different answers. You need both.</p>
      </div>
      <div>
        <table className="w-full table-fixed border-separate border-spacing-1 text-center">
          <caption className="mb-3 text-left"><span className="sr-only">Problems found by each tester. </span><Sim>Sample data, problems found per tester</Sim></caption>
          <thead><tr className="text-sm"><td className="w-[28%]" />{areas.map((area) => <th key={area} scope="col" className="pb-2 font-normal text-soft max-sm:h-20 max-sm:align-bottom max-sm:[writing-mode:vertical-rl]"><span className="max-sm:inline-block max-sm:rotate-180">{area}</span></th>)}</tr></thead>
          <tbody>
            {testers.map(([name, found]) => (
              <tr key={name}>
                <th scope="row" className="pr-2 text-left text-[0.9375rem] font-medium leading-tight">{name}</th>
                {found.map((count, i) => <td key={i} className={clsx('h-14 rounded-sm lg:h-16', count >= 7 ? 'bg-fox' : count >= 3 ? 'bg-[#fbc9ae]' : 'bg-white')}>{count}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
