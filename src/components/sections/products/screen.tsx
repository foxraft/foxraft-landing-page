import type { ReactNode } from 'react'
import { ProductMark } from '@/components/brand/product-mark'
import { productById } from '@/data/products'
import type { ProductId } from '@/types'

/** The window a product screen sits in. It always says that what's inside is made up. */
export function Screen({ id, place, children }: { id: ProductId; place: string; children: ReactNode }) {
  return (
    <div className="border border-line bg-paper">
      <div className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-4 py-2.5 text-[0.9375rem]">
        <ProductMark id={id} className="size-5" />
        <span className="font-medium">{productById(id).name}</span>
        <span className="text-soft">{place}</span>
        <span className="text-sm text-soft sm:ml-auto">Concept screen, invented data</span>
      </div>
      {children}
    </div>
  )
}
