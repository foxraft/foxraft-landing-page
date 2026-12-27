import type { CapabilityId } from '@/data/platform'

export type Actor = 'ai' | 'automation' | 'person' | 'product'

export type IndustryId =
  | 'financial-services'
  | 'public-sector'
  | 'healthcare'
  | 'logistics'
  | 'retail-ecommerce'
  | 'manufacturing'
  | 'recruitment'
  | 'professional-services'
  | 'education'

export interface Industry {
  id: IndustryId
  name: string
  headline: string
  summary: string
  /** One operating decision, on one product. */
  example: {
    product: ProductId; place: string; name: string
    signals: { source: string; says: string }[]
    finding: string
    who: string
    options: { id: string; name: string; then: string }[]
  }
  /** One line for each of the other two products. */
  others: Partial<Record<ProductId, string>>
  care: string
}

export type ProductId = 'span' | 'bearing' | 'den'

export interface UseCase {
  name: string
  text: string
  /** Invented situations, by industry. */
  examples: Partial<Record<IndustryId, string>>
}

export interface Product {
  /** Who it's for, after “For”. */
  users: string
  /** What it plugs into, without either of the other products. */
  connects: string
  id: ProductId
  name: string
  /** For menus and links. */
  short: string
  line: string
  summary: string
  /** The two platform capabilities it's built from. */
  parts: CapabilityId[]
  screen: { title: string; hint: string }
  does: { title: string; text: string }[]
  cases: UseCase[]
}

export interface Faq {
  question: string
  answer: string
}
