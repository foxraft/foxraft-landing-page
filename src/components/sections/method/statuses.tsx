import { StatusMark } from '@/components/ui/status'
import { statuses } from '@/data/status'

/** The three labels used across the site, and what each one promises. */
export function Statuses() {
  return (
    <dl className="border-t border-line">
      {statuses.map((status) => (
        <div key={status.id} className="grid gap-x-8 gap-y-3 border-b border-line py-7 sm:grid-cols-[14rem_minmax(0,1fr)]">
          <dt className="flex items-center gap-3 self-start text-sub font-medium"><StatusMark id={status.id} className="size-4" /> {status.name}</dt>
          <dd>
            <p className="max-w-[52ch] text-[1.0625rem] leading-relaxed text-soft">{status.text}</p>
            {status.examples.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {status.examples.map((example) => <li key={example} className="rounded-md bg-paper px-3 py-1.5 text-[0.9375rem]">{example}</li>)}
              </ul>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
