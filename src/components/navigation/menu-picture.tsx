import clsx from 'clsx'
import Link from 'next/link'
import { useState } from 'react'
import type { MenuLink } from '@/data/menu'

/** The picture of the page you're pointing at, or of the first page in the panel. It repeats the link beside it, so it's hidden from keyboards and screen readers. */
export function MenuPicture({ links, pointed, open }: { links: MenuLink[]; pointed: string | null; open: boolean }) {
  // The pictures load when their panel first opens, and not with the page.
  const [opened, setOpened] = useState(open)
  if (open && !opened) setOpened(true)
  const at = links.find(({ href }) => href === pointed) ?? links[0]!
  return (
    <Link href={at.href} tabIndex={-1} aria-hidden="true" className="relative col-span-6 block min-h-64 overflow-hidden rounded-xl bg-paper">
      {opened && links.map(({ href, scene }) => (
        // eslint-disable-next-line @next/next/no-img-element -- a static export has no image server
        <img key={href} src={`/scenes/${scene}-menu.webp`} alt="" width="1200" height="600" className={clsx('absolute inset-0 size-full object-cover transition-[opacity,scale] duration-500 ease-out motion-reduce:transition-none', href === at.href ? 'opacity-100' : 'scale-[1.05] opacity-0')} />
      ))}
    </Link>
  )
}
