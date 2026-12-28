import Link from 'next/link'
import { Status } from '@/components/ui/status'
import type { MenuPanel as Panel } from '@/data/menu'
import { ProductLine } from './product-line'

const rule = 'decoration-fox decoration-2 underline-offset-4 group-hover/entry:underline group-focus-visible/entry:underline'

/** What opens under an item of the wide menu. Each kind of content has its own layout, on the same two columns. */
export function MenuPanel({ panel }: { panel: Panel }) {
  return (
    <div className="shell grid min-h-73 grid-cols-12 gap-x-8 pb-11 pt-10">
      <div className="col-span-3 flex flex-col justify-between gap-8">
        <div>
          <p className="max-w-[17ch] text-sub font-medium">{panel.line}</p>
          {panel.look === 'products' && <Status id="direction" label="In development" className="mt-4" />}
        </div>
        <ul>
          {panel.more.map((link) => (
            <li key={link.href}><Link href={link.href} className="inline-flex items-center py-1 text-[0.9375rem] text-ash transition-colors hover:text-bone pointer-coarse:min-h-11">{link.label}</Link></li>
          ))}
        </ul>
      </div>

      {panel.look === 'products' && (
        <ul className="col-span-9 grid grid-cols-3">
          {panel.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="group/entry block h-full">
                <ProductLine id={link.id} className="w-full" />
                <span className="mt-6 block pr-8 text-head font-medium"><span className={rule}>{link.label}</span> <span className="text-ash">{link.verb}</span></span>
                <span className="mt-2 block text-balance pr-8 text-[0.9375rem] leading-normal text-ash">{link.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {panel.look === 'phases' && (
        <ol className="col-span-9 grid grid-cols-5 pt-2">
          {panel.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="group/entry relative block h-full border-t border-edge pr-5 pt-6">
                <span aria-hidden="true" className="absolute -top-[5.5px] left-0 size-2.5 border border-edge bg-night transition-colors group-hover/entry:border-fox group-hover/entry:bg-fox group-focus-visible/entry:border-fox group-focus-visible/entry:bg-fox" />
                <span className="block text-sub font-medium"><span className={rule}>{link.label}</span></span>
                <span className="mt-2 block text-balance text-[0.9375rem] leading-normal text-ash">{link.note}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}

      {panel.look === 'list' && (
        <ul className="col-span-9 grid auto-cols-fr grid-flow-col grid-rows-3 gap-x-8 self-start">
          {panel.links.map((link) => (
            <li key={link.href} className="border-t border-seam">
              <Link href={link.href} className="group/entry flex min-h-16 items-center text-[1.0625rem] font-medium leading-snug"><span className={rule}>{link.label}</span></Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
