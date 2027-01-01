/** How real something is. Every offer on the site carries one of these labels, and the documentation explains them. */
export type StatusId = 'today' | 'engagement' | 'direction'

export const statuses: { id: StatusId; name: string; text: string; examples: string[] }[] = [
  {
    id: 'today', name: 'Available today',
    text: 'Work we can deliver now. We go through the current list with you in the first conversation, before anything is scoped.',
    /* Add only what Foxraft can deliver now. The page shows the list once it has entries. */
    examples: [],
  },
  {
    id: 'engagement', name: 'Built per engagement',
    text: 'Engineered around one organization’s problem, with the scope, the measures and the terms agreed first.',
    examples: ['A first system around one business problem', 'Connections to the systems you run', 'Rules, permissions and review steps'],
  },
  {
    id: 'direction', name: 'Platform direction',
    text: 'What we’re developing toward as the parts we build become reusable. Anything marked “In development” belongs here.',
    examples: ['Data environments and catalog', 'Evaluation suites and leaderboards', 'One foundation for data, models and agents', 'Private and open-source models, where you choose', 'Components that improve across deployments'],
  },
]

export const statusById = (id: StatusId) => statuses.find((status) => status.id === id)!
