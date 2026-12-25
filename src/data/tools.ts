import type { Tool, ToolCategory } from '@/types'

export const toolCategories: ToolCategory[] = ['AI & LLM', 'Automation', 'Data Processing', 'Analytics', 'Integrations', 'Developer Tools']

export const tools: Tool[] = [
  { id: 'language-models', name: 'Language models', category: 'AI & LLM', icon: 'message', does: 'Read, draft, sort and summarise text, with instructions written for one job.' },
  { id: 'document-reading', name: 'Document reading', category: 'AI & LLM', icon: 'scan', does: 'Pulls fields and tables out of PDFs, scans and photos.' },
  { id: 'speech-to-text', name: 'Speech to text', category: 'AI & LLM', icon: 'mic', does: 'Turns calls and voice notes into text that can be searched and checked.' },
  { id: 'semantic-search', name: 'Semantic search', category: 'AI & LLM', icon: 'search', does: 'Finds the right passage by meaning, even when the words differ.' },
  { id: 'workflow-engine', name: 'Workflow engine', category: 'Automation', icon: 'workflow', does: 'Runs a job step by step, retries what fails and remembers where it stopped.' },
  { id: 'browser-automation', name: 'Browser automation', category: 'Automation', icon: 'pointer', does: 'Works inside web systems that have no other way in.' },
  { id: 'job-scheduler', name: 'Job scheduler', category: 'Automation', icon: 'clock', does: 'Starts work at a set time, or the moment something changes.' },
  { id: 'approval-queue', name: 'Approval queue', category: 'Automation', icon: 'userCheck', does: 'Sends uncertain cases to a person, with everything they need to decide.' },
  { id: 'enrichment', name: 'Record enrichment', category: 'Data Processing', icon: 'layers', does: 'Fills the gaps in company and contact records from several sources.' },
  { id: 'matching', name: 'Matching', category: 'Data Processing', icon: 'merge', does: 'Links records that belong together and removes duplicates.' },
  { id: 'data-pipelines', name: 'Data pipelines', category: 'Data Processing', icon: 'database', does: 'Moves data between systems and keeps the formats consistent.' },
  { id: 'rule-checks', name: 'Rule checks', category: 'Data Processing', icon: 'listCheck', does: 'Tests every record against the rules you set before it moves on.' },
  { id: 'dashboards', name: 'Dashboards', category: 'Analytics', icon: 'chart', does: 'Shows the few numbers that a decision depends on.' },
  { id: 'forecasting', name: 'Forecasting', category: 'Analytics', icon: 'trend', does: 'Projects demand, cash or workload from your own history.' },
  { id: 'quality-sampling', name: 'Quality sampling', category: 'Analytics', icon: 'target', does: 'Checks a random share of finished work, so quality is measured.' },
  { id: 'anomaly-alerts', name: 'Anomaly alerts', category: 'Analytics', icon: 'bell', does: 'Flags the figure that looks wrong while there is still time to act.' },
  { id: 'crm-connector', name: 'CRM connector', category: 'Integrations', icon: 'contact', does: 'Reads and updates leads, deals and accounts.' },
  { id: 'accounting-connector', name: 'Accounting connector', category: 'Integrations', icon: 'receipt', does: 'Posts bills and payments, and reads the ledger back.' },
  { id: 'inbox-connector', name: 'Inbox and chat connector', category: 'Integrations', icon: 'inbox', does: 'Picks up requests from email and chat, and replies in the same thread.' },
  { id: 'store-connector', name: 'Store connector', category: 'Integrations', icon: 'store', does: 'Syncs orders, stock and listings with online stores.' },
  { id: 'private-apis', name: 'Private APIs', category: 'Developer Tools', icon: 'braces', does: 'Gives your own systems a clean way to ask for work and collect results.' },
  { id: 'webhooks', name: 'Webhooks', category: 'Developer Tools', icon: 'webhook', does: 'Tells your systems the moment a unit of work is finished.' },
  { id: 'audit-log', name: 'Audit log', category: 'Developer Tools', icon: 'history', does: 'Records who or what did each step, and when.' },
  { id: 'model-testing', name: 'Model testing', category: 'Developer Tools', icon: 'flask', does: 'Runs known cases through every change before it reaches live work.' },
]

export const toolById = (id: Tool['id']) => tools.find((tool) => tool.id === id)!
