import type { IconName } from '@/components/ui/icon'
import type { Actor } from '@/types'

/** Who or what does a step. Used by every workflow drawing on the site. */
export const actors: Record<Actor, { name: string; icon: IconName }> = {
  ai: { name: 'AI', icon: 'cpu' },
  automation: { name: 'Automation', icon: 'workflow' },
  product: { name: 'Product', icon: 'package' },
  person: { name: 'People', icon: 'person' },
}
