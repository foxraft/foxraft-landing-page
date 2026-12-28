import Link from 'next/link'
import { ProductMark } from '@/components/brand/product-mark'
import { Sim } from '@/components/ui/sim'
import { Status } from '@/components/ui/status'
import { northstar } from '@/data/northstar'
import { partNames, type Capability } from '@/data/platform'
import { productById } from '@/data/products'

/** Everything about one layer: what it does, what it did for the pump, and how real it is. */
export function PlatformDetail({ layer }: { layer: Capability }) {
  return (
    <div className="grid h-full gap-x-8 md:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[auto_1fr_auto]">
      <div>
        <h3 className="max-w-[17ch] text-title">{partNames[layer.id]} <span className="text-soft">{layer.does}</span></h3>
        <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-relaxed text-soft">{layer.text}</p>
      </div>

      <div className="mt-8 border-t border-line pt-6 md:max-lg:mt-0 md:max-lg:border-0 md:max-lg:pt-1">
        <p className="text-[0.9375rem] text-soft">At {northstar.name}</p>
        <p className="mt-3 max-w-[36ch] text-sub xl:text-head xl:font-normal">{layer.example}</p>
        <Sim className="mt-4">{northstar.note}</Sim>
      </div>

      <dl className="mt-8 border-b border-line text-[0.9375rem] md:max-lg:col-span-2 md:max-lg:mt-10 [&>div]:grid [&>div]:grid-cols-[5.5rem_1fr] [&>div]:gap-x-4 [&>div]:border-t [&>div]:border-line [&>div]:py-3 [&_dt]:text-soft">
        <div>
          <dt>Outcome</dt>
          <dd className="text-balance leading-snug">{layer.outcome}</dd>
        </div>
        <div className="items-center">
          <dt>Used by</dt>
          <dd className="flex flex-wrap gap-x-6">
            {layer.products.map((id) => (
              <Link key={id} href={`/products/${id}`} className="inline-flex items-center gap-2.5 font-medium decoration-fox decoration-2 underline-offset-4 hover:underline max-md:min-h-11">
                <ProductMark id={id} className="size-4" /> {productById(id).name}
              </Link>
            ))}
          </dd>
        </div>
        <div className="items-center">
          <dt>Status</dt>
          <dd><Status id={layer.status} className="max-md:min-h-11" /></dd>
        </div>
      </dl>
    </div>
  )
}
