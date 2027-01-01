import clsx from 'clsx'

/** Wide photos in public/scenes. All are free stock; brand/PICTURES.md says where each one comes from. */
export type Scene =
  | 'datacenter' | 'corridor' | 'pipette' | 'flood' | 'archive' | 'mill' | 'storehouse' | 'containers'
  | 'shipping' | 'dam' | 'loom' | 'workshop' | 'craft' | 'hall' | 'capitol' | 'cityhall'
  | 'library' | 'books' | 'drafting' | 'code' | 'terminal' | 'elevated' | 'railtunnel'
  | 'tools' | 'dish' | 'coast' | 'bridge' | 'pylon' | 'street' | 'pass'
  | 'seaplane' | 'cockpit' | 'wheat' | 'fields' | 'marina' | 'delivery' | 'atrium'
  | 'facade' | 'writing' | 'forest' | 'train' | 'wires' | 'lighthouse' | 'station' | 'turbines'

/** A still that fills its parent, or its own box when given a size. It's decoration, so it has no alternative text. */
export function Picture({ scene, first, drift, className }: { scene: Scene; /** The first thing on the page. */ first?: boolean; /** Moves slowly against the scroll. */ drift?: boolean; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- a static export has no image server
  return <img src={`/scenes/${scene}-wide.webp`} alt="" width="1600" height="900" loading={first ? undefined : 'lazy'} fetchPriority={first ? 'high' : undefined} className={clsx('object-cover', className ?? 'absolute inset-0 size-full', drift && (first ? 'settle' : 'drift'))} />
}
