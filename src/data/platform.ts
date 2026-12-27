import type { StatusId } from './status'

/** The platform's layers and the deployment options. The platform is a concept: keep the notes that say so. */

export type CapabilityId = 'data' | 'models' | 'knowledge' | 'agents' | 'execution' | 'governance'

/* ---------- Capabilities ---------- */

/** The six layers of the platform. Set `status` to what's true now. */
export const capabilities: { id: CapabilityId; short: string; summary: string; status: StatusId }[] = [
  { id: 'data', short: 'Data Infrastructure', summary: 'Enterprise data sources, connectors and pipelines.', status: 'engagement' },
  { id: 'models', short: 'Model Infrastructure', summary: 'Private model serving and configurable model infrastructure.', status: 'direction' },
  { id: 'knowledge', short: 'Organizational Intelligence', summary: 'Knowledge systems, context and organizational intelligence.', status: 'direction' },
  { id: 'agents', short: 'Agent Orchestration', summary: 'Coordinated agents and workflow execution.', status: 'direction' },
  { id: 'execution', short: 'Operational Execution', summary: 'Connecting intelligence to real operational systems.', status: 'engagement' },
  { id: 'governance', short: 'Governance', summary: 'Security, access control and operational oversight.', status: 'engagement' },
]

/** The six capabilities where there's only room for a word. */
export const partNames: Record<CapabilityId, string> = { data: 'Data', models: 'Models', knowledge: 'Knowledge', agents: 'Agents', execution: 'Execution', governance: 'Governance' }

/* ---------- Deployment ---------- */

export const deployment = {
  place: [
    { id: 'premises', name: 'On your premises', box: 'Your data center', line: 'It runs on servers in your own building' },
    { id: 'cloud', name: 'Private cloud', box: 'Your cloud account', line: 'It runs in a cloud account you own' },
    { id: 'dedicated', name: 'Dedicated environment', box: 'Dedicated environment', line: 'It runs in an environment kept for you alone, joined to your network by a private link' },
  ],
  models: [
    { id: 'own', name: 'Organization-specific', parts: ['Your fine-tuned model'], line: 'on models adapted to your organization' },
    { id: 'open', name: 'Open-source', parts: ['Open-source model'], line: 'on open-source models you can inspect' },
    { id: 'both', name: 'Both kinds', parts: ['Your fine-tuned model', 'Open-source model'], line: 'on a mix of your own and open-source models' },
  ],
  boundary: [
    { id: 'closed', name: 'Closed', line: 'No data crosses the boundary.' },
    { id: 'gated', name: 'Approved exits only', line: 'Data leaves only through exits you’ve approved, and each one is recorded.' },
  ],
  policy: [
    { id: 'review', name: 'You approve updates', line: 'Every update waits for your approval.' },
    { id: 'window', name: 'Scheduled window', line: 'Updates arrive in a window you set.' },
  ],
} as const

/* ---------- Shared components ---------- */

export const components = ['Connectors', 'Knowledge graph', 'Model serving', 'Agents', 'Workflows', 'Policies']
