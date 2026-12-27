import { StatusMark } from '@/components/ui/status'
import { statuses } from '@/data/status'

/** The three labels used across the site, and what each one promises. */
export function Statuses() {
  return (
    <dl className="grid gap-x-8 gap-y-12 lg:grid-cols-3">
      {statuses.map((status) => (
        <div key={status.id} className="border-t border-line pt-6">
          <dt className="flex items-center gap-4 text-head font-medium"><StatusMark id={status.id} className="size-6" /> {status.name}</dt>
          <dd>
            <p className="mt-5 max-w-[38ch] text-lead text-soft">{status.text}</p>
            {status.examples.length > 0 && (
              <ul className="mt-6 max-w-md border-t border-line">
                {status.examples.map((example) => <li key={example} className="border-b border-line py-3">{example}</li>)}
              </ul>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
