import { Check, CircleHelp } from 'lucide-react'
import { Screen, Tag } from './screen'

const row = 'border-b border-line px-5 py-4 last:border-0 sm:px-7'

/** What happened since yesterday, for the team at the bedside. */
export function RoundScreen() {
  const notes = [['06:10', 'Slept badly and asked for pain relief twice.', 'Night nurse’s note'], ['07:00', 'Blood results are back. Two values are outside the lab’s usual range.', 'Laboratory'], ['07:25', 'Daughter would like a call about going home.', 'Front desk']]
  return (
    <Screen name="Morning round, bed 12" className="h-full">
      <ul>{notes.map(([time, text, from]) => <li key={time} className={`${row} grid gap-x-6 gap-y-1 sm:grid-cols-[4rem_1fr]`}><span className="tabular-nums text-soft">{time}</span><span><span className="block leading-relaxed">{text}</span><span className="mt-1 block text-[0.9375rem] text-soft">{from}</span></span></li>)}</ul>
      <p className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-5 py-5 sm:px-7"><Tag on>For the doctor to read</Tag><span className="text-[0.9375rem] text-soft">No conclusion is drawn here.</span></p>
    </Screen>
  )
}

/** A referral checked for completeness, never for its medical content. */
export function ReferralScreen() {
  const items: [string, string, boolean][] = [['Reason for the visit', 'Given by the family doctor', true], ['Earlier scans', 'Two attached, from spring', true], ['List of medicines', 'Missing', false], ['Need for an interpreter', 'Not stated', false]]
  return (
    <Screen name="Referral to the heart clinic" className="h-full">
      <ul>{items.map(([name, state, ok]) => <li key={name} className={`${row} flex items-center gap-4`}>{ok ? <Check size={20} aria-hidden="true" /> : <CircleHelp size={20} aria-hidden="true" />}<span className="grow"><span className="block">{name}</span><span className="block text-[0.9375rem] text-soft">{state}</span></span>{!ok && <Tag on>Ask</Tag>}</li>)}</ul>
      <div className="mt-auto border-t border-line px-5 py-5 sm:px-7"><p className="text-[0.9375rem] text-soft">Draft to the practice</p><p className="mt-1 leading-relaxed">Could you send the current list of medicines, and tell us if an interpreter is needed?</p></div>
    </Screen>
  )
}

const days = ['Mon', 'Tue', 'Wed', 'Thu']
const slots: [string, string[]][] = [['9:00', ['Busy', 'Busy', 'Free', 'Busy']], ['11:00', ['Busy', 'Offer', 'Busy', 'Busy']], ['14:00', ['Free', 'Busy', 'Busy', 'Offer']]]
/** Times that suit a patient who needs two rooms and a ride. */
export function ClinicScreen() {
  return (
    <Screen name="Clinic week, scan and consultation" className="h-full">
      <div className="p-5 sm:p-7">
        <table className="w-full table-fixed border-separate border-spacing-1 text-center text-[0.9375rem]">
          <caption className="mb-4 text-left text-base leading-relaxed">Needs a scan first, then a doctor, on a day with patient transport.</caption>
          <thead><tr><th scope="col" className="w-14 text-left font-normal text-soft">Time</th>{days.map((day) => <th key={day} scope="col" className="py-2 font-normal text-soft">{day}</th>)}</tr></thead>
          <tbody>{slots.map(([time, states]) => <tr key={time}><th scope="row" className="text-left font-normal tabular-nums text-soft">{time}</th>{states.map((state, i) => <td key={i} className={`h-14 rounded-sm ${state === 'Offer' ? 'bg-fox font-medium' : state === 'Free' ? 'ring-1 ring-inset ring-edge' : 'bg-paper text-soft'}`}>{state}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-auto border-t border-line px-5 py-5 leading-relaxed sm:px-7">Two times fit. The front desk calls the patient and lets them choose.</p>
    </Screen>
  )
}
