/** How real something is. Every offer on the site carries one of these labels, and How we work explains them. */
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
    text: 'Engineered and configured for one organization, with the scope and terms agreed first.',
    examples: ['A first deployment around one use case', 'Connections to your systems', 'Rules, permissions and review steps'],
  },
  {
    id: 'direction', name: 'Platform direction',
    text: 'What we’re developing towards as the parts we build become reusable. Products marked “In development” belong here.',
    examples: ['Span, Bearing and Den', 'One foundation for data, models and agents', 'A choice of where it runs', 'Components that improve across deployments'],
  },
]

export const statusById = (id: StatusId) => statuses.find((status) => status.id === id)!
