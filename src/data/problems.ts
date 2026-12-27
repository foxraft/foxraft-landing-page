import type { CapabilityId } from './platform'

/** The organizational problems on the Solutions page, and the system that answers each one. */
export interface Problem {
  id: string
  /** As someone inside the organization would say it. */
  problem: string
  signs: string[]
  solution: string
  text: string
  builds: string[]
  parts: CapabilityId[]
  /** Smaller solutions, by slug, that make a good first deployment. */
  starts: string[]
}

export const problems: Problem[] = [
  {
    id: 'picture', problem: 'Nobody has the whole picture.', solution: 'Unified operational view',
    signs: ['Every department reports a different number', 'Monthly reporting begins with exporting and pasting', 'Problems surface once they’re already expensive'],
    text: 'Connects the systems you already run and maps them to one shared set of definitions, so a question has one answer.',
    builds: ['A mapped model of your core records', 'Daily checks that the figures agree', 'Views built around each team’s decisions'],
    parts: ['data', 'knowledge', 'execution', 'governance'], starts: ['business-intelligence', 'data-enrichment'],
  },
  {
    id: 'documents', problem: 'The answer is in a document somewhere.', solution: 'Organizational knowledge',
    signs: ['Everyone asks the same colleague', 'Contracts are searched by file name', 'Know-how leaves when people do'],
    text: 'Reads your documents and policies into a graph of linked facts, then answers from it with the source page attached.',
    builds: ['Document reading for the formats you use', 'A knowledge graph your teams can correct', 'Search and answers that cite their source'],
    parts: ['data', 'models', 'knowledge', 'governance'], starts: ['ai-research-assistant', 'document-processing'],
  },
  {
    id: 'waiting', problem: 'Work waits between departments.', solution: 'Cross-department execution',
    signs: ['Requests sit in inboxes overnight', 'Finding out the status means calling someone', 'The same details are typed into three systems'],
    text: 'Runs work that crosses teams as one process. Agents handle the routine steps, and people take the ones that need judgment.',
    builds: ['A map of the process as it really runs', 'Agents with limited, named permissions', 'A queue for the cases that need a person'],
    parts: ['data', 'agents', 'execution', 'governance'], starts: ['workflow-automation', 'invoice-processing-automation', 'financial-operations-automation'],
  },
  {
    id: 'pilots', problem: 'Our AI pilots never reach production.', solution: 'Model operations',
    signs: ['Each pilot brings its own tools and login', 'Nobody can say which model runs where', 'A promising demo has no owner'],
    text: 'Puts models on one serving layer with shared testing, routing and monitoring, so moving one into daily use becomes routine.',
    builds: ['Serving for private and open-source models', 'Tests built from your own past cases', 'Routing by sensitivity, difficulty and cost'],
    parts: ['models', 'agents', 'governance'], starts: ['customer-support-automation', 'document-processing'],
  },
  {
    id: 'private', problem: 'We can’t send this data outside.', solution: 'Private intelligence',
    signs: ['Useful tools are blocked by policy, for good reason', 'People paste into public chatbots anyway', 'The most sensitive work is still done by hand'],
    text: 'Runs models and knowledge inside a boundary you control, so sensitive work can use them too.',
    builds: ['A deployment inside your own environment', 'Access rules for people, agents and models', 'A record of every request'],
    parts: ['models', 'knowledge', 'governance'], starts: ['document-processing', 'recruitment-intelligence'],
  },
  {
    id: 'decisions', problem: 'Decisions take longer than they should.', solution: 'Decision support',
    signs: ['Meetings are spent agreeing on the facts', 'Options arrive without their trade-offs', 'Nobody remembers why it was decided'],
    text: 'Brings the evidence, the options and the relevant rules to the person who decides, and keeps the reason afterwards.',
    builds: ['Briefs assembled from your own records', 'Options checked against policy', 'A searchable history of decisions'],
    parts: ['data', 'models', 'knowledge', 'execution'], starts: ['business-intelligence', 'ai-research-assistant'],
  },
]
