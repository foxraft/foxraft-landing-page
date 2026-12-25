import type { IconName } from '@/components/ui/icon'

export type DeliveryModelId = 'product' | 'service' | 'results'

export interface DeliveryModel {
  id: DeliveryModelId
  name: string
  short: string
  summary: string
  youBuy: string
  youPayFor: string
  bestWhen: string
  /** How many of the five links in the chain Foxraft carries, counted from the left. */
  carries: number
}

export type SolutionCategory = 'Sales & Marketing' | 'Finance' | 'Customer Operations' | 'Data & Insight' | 'People' | 'Operations'

export type Actor = 'ai' | 'automation' | 'person' | 'product'

export interface FlowStep {
  label: string
  detail: string
  by: Actor
}

export type Pricing =
  | {
      kind: 'per-unit'
      rate: number
      unit: string
      units: string
      volume: { min: number; max: number; step: number; start: number }
    }
  | { kind: 'monthly'; from: number; includes: string[] }

export interface Solution {
  slug: string
  name: string
  category: SolutionCategory
  industries: IndustryId[]
  summary: string
  problem: string
  approach: string
  tools: ToolId[]
  flow: FlowStep[]
  outcomes: string[]
  /** What has to be true before a unit counts as delivered. */
  doneWhen: string
  delivery: DeliveryModelId[]
  pricing: Pricing
  /** Higher sorts first under "Suggested". */
  weight: number
}

export type ToolCategory = 'AI & LLM' | 'Automation' | 'Data Processing' | 'Analytics' | 'Integrations' | 'Developer Tools'

export type ToolId =
  | 'language-models'
  | 'document-reading'
  | 'speech-to-text'
  | 'semantic-search'
  | 'workflow-engine'
  | 'browser-automation'
  | 'job-scheduler'
  | 'approval-queue'
  | 'enrichment'
  | 'matching'
  | 'data-pipelines'
  | 'rule-checks'
  | 'dashboards'
  | 'forecasting'
  | 'quality-sampling'
  | 'anomaly-alerts'
  | 'crm-connector'
  | 'accounting-connector'
  | 'inbox-connector'
  | 'store-connector'
  | 'private-apis'
  | 'webhooks'
  | 'audit-log'
  | 'model-testing'

export interface Tool {
  id: ToolId
  name: string
  category: ToolCategory
  does: string
  icon: IconName
}

export type IndustryId =
  | 'financial-services'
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
  icon: IconName
  headline: string
  summary: string
  pressures: { problem: string; result: string }[]
  care: string
}

export type ProductId = 'intelligence' | 'automate' | 'research' | 'insights' | 'connect'

export interface Product {
  id: ProductId
  name: string
  line: string
  summary: string
  features: { title: string; text: string }[]
  useCases: string[]
  icon: IconName
  /** The tools it packages together. */
  tools: ToolId[]
}

export interface CaseStudy {
  id: string
  title: string
  setting: string
  industry: IndustryId
  solution: string
  before: string
  after: string
  measures: { label: string; before: string; after: string }[]
  paidFor: string
}

export interface ProcessStep {
  number: string
  name: string
  line: string
  text: string
  youGet: string[]
  yourPart: string
  typical: string
}

export interface Faq {
  question: string
  answer: string
}
