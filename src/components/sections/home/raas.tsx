import { PayCalculator } from './pay-calculator'
import { ThreeWays } from './three-ways'

export function Raas() {
  return (
    <section id="raas" className="border-t border-line">
      <div className="shell band">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-title lg:col-span-7">Three ways to buy. Only one ends with the result.</h2>
          <p className="max-w-[46ch] text-lead text-soft lg:col-span-5">Every job is a chain. The real difference between a product, a service and Results as a Service is how much of it stays with you.</p>
        </div>
        <div className="mt-12 lg:mt-16"><ThreeWays /></div>

        <div className="mt-20 lg:mt-28">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
            <h3 className="text-title lg:col-span-7">Then the bill is just a count of finished work</h3>
            <p className="max-w-[46ch] text-lead text-soft lg:col-span-5">Illustrative examples. A real price depends on your volume, the difficulty and the standard we agree.</p>
          </div>
          <div className="mt-12 lg:mt-16"><PayCalculator /></div>
        </div>
      </div>
    </section>
  )
}
