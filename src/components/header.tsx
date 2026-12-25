import clsx from 'clsx'
import { Menu as MenuIcon, X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { useState } from 'react'
import { Link, useRouter } from '@/lib/router'
import { BriefDrawer } from './brief-drawer'
import { Finder } from './finder'
import { Logo, Mark } from './mark'

const links = [
  { href: '/services.html', label: 'Services', about: 'Three ways to buy a result' },
  { href: '/products.html', label: 'Products', about: 'Try the ideas we plan to build' },
  { href: '/tools.html', label: 'Tools', about: 'Check a job, cost it, sample it' },
]

function Menu() {
  const { page } = useRouter()
  const [open, setOpen] = useState(false)
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="grid w-14 place-items-center hover:bg-tint sm:w-16 md:hidden" aria-label="Menu">
        <MenuIcon aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          data-tone="black" aria-describedby={undefined}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg text-fg outline-none transition-[clip-path] duration-400 ease-out [clip-path:inset(0)] starting:[clip-path:inset(0_0_100%_0)]"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line pl-gutter">
            <Logo className="h-7 w-auto" />
            <Dialog.Close className="grid size-16 place-items-center" aria-label="Close the menu"><X aria-hidden="true" /></Dialog.Close>
          </div>
          <nav aria-label="Main" className="flex grow flex-col">
            {[{ href: '/', label: 'Home', about: 'How it works' }, ...links, { href: '/contact.html', label: 'Start a job', about: 'Write and send your brief' }].map((link) => (
              <Link
                key={link.href} href={link.href} onClick={() => setOpen(false)}
                className={clsx('flex grow items-center justify-between gap-4 border-b border-line px-gutter py-4', link.href === '/contact.html' && 'bg-fox text-black [--head:#fff]')}
              >
                <span>
                  <span className="block text-big font-semibold">{link.label}</span>
                  <span className={link.href === '/contact.html' ? undefined : 'text-soft'}>{link.about}</span>
                </span>
                {page.path === link.href && <Mark className="w-8" />}
              </Link>
            ))}
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function Header() {
  const { page } = useRouter()
  return (
    <header data-tone="black" className="sticky top-0 z-40 border-b border-line bg-bg text-fg [view-transition-name:header]">
      <div className="flex h-16 items-stretch">
        <Link href="/" aria-label="foxraft, home" className="flex items-center pr-3 pl-gutter -outline-offset-4 sm:pr-8">
          <Logo className="h-7 w-auto" />
        </Link>
        <nav aria-label="Main" className="flex max-md:hidden">
          {links.map((link) => (
            <Link
              key={link.href} href={link.href}
              className={clsx(
                'relative flex items-center px-5 -outline-offset-4 transition-colors hover:bg-tint',
                'after:absolute after:inset-x-0 after:-bottom-px after:h-1 after:origin-left after:bg-fox after:transition-transform after:duration-300 after:ease-out',
                page.path === link.href ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-stretch">
          <Finder />
          <BriefDrawer />
          <Link href="/contact.html" className="btn flex items-center bg-fox px-7 font-medium text-black -outline-offset-4 max-sm:hidden">
            Start a job
          </Link>
          <Menu />
        </div>
      </div>
    </header>
  )
}
