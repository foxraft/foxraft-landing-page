import type { Actor } from '@/types'

export interface HeroProblem {
  id: string
  problem: string
  solution: string
  /** What each input does for this problem. */
  inputs: Record<Actor, string>
  counter: string
  rate: number
  results: string[]
}

export const heroProblems: HeroProblem[] = [
  {
    id: 'invoices', problem: 'Invoices pile up', solution: 'invoice-processing-automation',
    inputs: { product: 'Posts to your ledger', automation: 'Matches the order', ai: 'Reads the invoice', person: 'Clears mismatches' },
    counter: 'invoices posted', rate: 1.5,
    results: ['Northgate Steel, $4,180', 'Halden Freight, $612', 'Orchard Print, $95', 'Vela Packaging, $2,340', 'Brightwell Tools, $788', 'Tern Logistics, $1,506'],
  },
  {
    id: 'support', problem: 'Customers wait too long', solution: 'customer-support-automation',
    inputs: { product: 'Shows the history', automation: 'Changes the order', ai: 'Understands the ask', person: 'Takes hard cases' },
    counter: 'requests resolved', rate: 2.25,
    results: ['Address changed', 'Return label sent', 'Refund issued, $38', 'Delivery moved to Friday', 'Size swapped', 'Warranty confirmed'],
  },
  {
    id: 'leads', problem: 'Leads go nowhere', solution: 'intelligent-lead-generation',
    inputs: { product: 'Keeps the history', automation: 'Confirms contacts', ai: 'Scores the fit', person: 'Starts the talk' },
    counter: 'qualified leads', rate: 45,
    results: ['Operations lead, 120 staff', 'Finance director, 85 staff', 'Head of supply, 310 staff', 'Founder, 24 staff', 'Plant manager, 190 staff', 'IT manager, 65 staff'],
  },
  {
    id: 'documents', problem: 'Data is stuck in PDFs', solution: 'document-processing',
    inputs: { product: 'Stores the record', automation: 'Applies your rules', ai: 'Extracts the fields', person: 'Confirms doubts' },
    counter: 'documents processed', rate: 0.6,
    results: ['Referral form, 14 fields', 'Delivery note, 9 fields', 'Contract, 31 fields', 'Claim form, 22 fields', 'Certificate, 7 fields', 'Application, 18 fields'],
  },
]

export interface OfferLayer {
  id: 'tools' | 'products' | 'services' | 'results'
  name: string
  line: string
  text: string
  href: string
  link: string
}

/** Bottom of the stack first. Each layer uses the ones under it. */
export const offerLayers: OfferLayer[] = [
  { id: 'tools', name: 'Tools', line: 'Single capabilities', text: 'Language models, document reading, connectors and checks. Each does one thing well, and none solves a business problem alone.', href: '/tools', link: 'See the tools' },
  { id: 'products', name: 'Products', line: 'Tools, packaged', text: 'Tools combined into something your team can pick up and use. You run it, and you keep control.', href: '/products', link: 'See the products' },
  { id: 'services', name: 'Services', line: 'Products, plus our people', text: 'We set it up, run it and handle the odd cases. You hand over the work, not just the login.', href: '/how-we-work', link: 'See how we work' },
  { id: 'results', name: 'Results as a Service', line: 'All of it, and we answer for the outcome', text: 'We agree on a result, deliver it and bill for each one that meets the standard. How we get there is our problem.', href: '/#raas', link: 'Compare the three ways' },
]

/** Illustrative figures for the home page counters. */
export const impact = [
  { value: 92, suffix: '%', label: 'of invoices posted without anyone typing', from: 'Invoice Processing Automation' },
  { value: 4, suffix: ' min', label: 'to a first reply, down from two days', from: 'Customer Support Automation' },
  { value: 6, suffix: ' days', label: 'cut from the month-end close', from: 'Financial Operations Automation' },
  { value: 0, prefix: '$', suffix: '', label: 'charged for a result that misses the standard', from: 'Results as a Service' },
]
