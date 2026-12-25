import { Counter } from '@/components/ui/counter'
import { impact } from '@/data/home'

export function Impact() {
  return (
    <section className="border-t border-line">
      <div className="shell band">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 className="text-title lg:col-span-7">The numbers we’d want to be judged on</h2>
          <p className="max-w-[46ch] text-lead text-soft lg:col-span-5">These figures are illustrative. They show the kind of target we’d set with you, not results from real customers.</p>
        </div>
        <dl className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {impact.map((item) => (
            <div key={item.label} className="flex flex-col bg-white p-6 lg:p-8">
              <dt className="order-2 mt-4 text-[1.0625rem] leading-snug">
                {item.label}
                <span className="mt-3 block text-[0.9375rem] text-soft">{item.from}</span>
              </dt>
              <dd className="order-1 font-display text-title font-medium">
                <Counter value={item.value} prefix={item.prefix} suffix={item.suffix} from={item.value === 0 ? 100 : 0} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
