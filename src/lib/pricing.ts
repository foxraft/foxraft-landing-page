import type { Pricing } from '@/types'
import { money } from './format'

export const priceLine = (pricing: Pricing) => (pricing.kind === 'monthly' ? `From ${money(pricing.from)} a month` : `${money(pricing.rate)} per ${pricing.unit}`)
