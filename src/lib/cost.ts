export const currencies = {
  USD: { label: 'US dollar', rate: { min: 10, max: 150, step: 1, start: 30 }, software: { max: 5000, step: 50, start: 300 } },
  EUR: { label: 'Euro', rate: { min: 10, max: 150, step: 1, start: 30 }, software: { max: 5000, step: 50, start: 300 } },
  GBP: { label: 'British pound', rate: { min: 10, max: 150, step: 1, start: 25 }, software: { max: 5000, step: 50, start: 250 } },
  INR: { label: 'Indian rupee', rate: { min: 100, max: 3000, step: 50, start: 500 }, software: { max: 200000, step: 1000, start: 10000 } },
} as const

export type Currency = keyof typeof currencies

export interface CostInput {
  currency: Currency
  volume: number
  minutes: number
  rate: number
  redo: number
  software: number
}

/** What the work costs in a month, and what each piece costs. */
export function cost({ volume, minutes, rate, redo, software }: CostInput) {
  const hours = (volume * minutes) / 60
  const people = hours * rate
  const again = people * (redo / 100)
  const month = people + again + software
  return { hours: hours * (1 + redo / 100), people, again, software, month, each: month / volume }
}

export function money(amount: number, currency: Currency, cents = Math.abs(amount) < 100) {
  return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency', currency, currencyDisplay: 'narrowSymbol', minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0,
  }).format(amount)
}
