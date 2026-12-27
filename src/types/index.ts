import type { IconName } from '@/components/ui/icon'
import type { CapabilityId } from '@/data/platform'

export type SolutionCategory = 'Sales & Marketing' | 'Finance' | 'Customer Operations' | 'Data & Insight' | 'People' | 'Operations'

export type Actor = 'ai' | 'automation' | 'person' | 'product'

export interface FlowStep {
  label: string
  detail: string
  by: Actor
}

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
  /** What it would need to reach in the organization's own systems. */
  connects: string
  /** The parts of the platform it would draw on. */
  parts: CapabilityId[]
  /** How it would go live: tested on past work, then a small live scope, then wider. */
  rollout: [string, string, string]
  useCases: { industry: IndustryId; text: string }[]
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
  /** One piece of work, and who would hold it at each step. */
  example: { name: string; steps: { label: string; person?: true }[] }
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

export interface Faq {
  question: string
  answer: string
}
