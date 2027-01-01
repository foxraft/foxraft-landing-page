import clsx from 'clsx'

/** Wide stills in public/scenes. The first group was made with AI, and says so wherever it's the main picture of a page. */
const made = ['port', 'dock', 'factory', 'line', 'surgery', 'theatre', 'wind', 'city', 'rail'] as const
const filmed = ['skyline', 'lab', 'government', 'servers', 'harvest'] as const
export type Scene = (typeof made)[number] | (typeof filmed)[number]
export const madeWithAi = (scene: Scene) => (made as readonly string[]).includes(scene)

/** A still that fills its parent, or its own box when given a size. It's decoration, so it has no alternative text. */
export function Picture({ scene, first, className }: { scene: Scene; /** The first thing on the page. */ first?: boolean; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- a static export has no image server
  return <img src={`/scenes/${scene}-wide.webp`} alt="" width="1600" height="900" loading={first ? undefined : 'lazy'} fetchPriority={first ? 'high' : undefined} className={clsx('object-cover', className ?? 'absolute inset-0 size-full')} />
}
