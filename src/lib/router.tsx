import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
  type AnchorHTMLAttributes, type ComponentType, type ReactNode,
} from 'react'
import { flushSync } from 'react-dom'
import { SITE, pageForPath, type Page } from './pages'

interface Route {
  page: Page
  View: ComponentType
}

interface Router extends Route {
  /** The part after # in the address, and a count that goes up each time it's visited. */
  hash: string
  visit: number
  go: (href: string) => void
}

const RouterContext = createContext<Router | null>(null)
const views = new Map<string, ComponentType>()

export async function loadRoute(page: Page): Promise<Route> {
  let View = views.get(page.id)
  if (!View) {
    View = (await page.load()).default
    views.set(page.id, View)
  }
  return { page, View }
}

/** Fetch a page's code before it is needed, on hover, focus or touch. */
export function warm(href: string) {
  const url = new URL(href, location.href)
  if (url.origin === location.origin) void loadRoute(pageForPath(url.pathname)).catch(() => {})
}

function describe(page: Page) {
  document.title = page.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE + page.path)
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Changes the page, with the browser's own page transition where it has one. */
function swap(update: () => void, then: () => void) {
  const run = () => {
    flushSync(update)
    then()
  }
  if (!('startViewTransition' in document) || calm()) return run()
  const change = document.startViewTransition(run)
  // A second click can cut a transition short. The page has still changed.
  change.ready.catch(() => {})
  change.finished.catch(() => {})
}

function settle(hash: string, y: number | null) {
  if (y !== null) {
    scrollTo({ top: y, behavior: 'instant' })
    return
  }
  const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
  if (target) target.scrollIntoView({ behavior: 'instant' })
  else scrollTo({ top: 0, behavior: 'instant' })
  // Screen readers and keyboard users continue from the new page's content.
  const focus = target ?? document.getElementById('main')
  if (focus && !focus.hasAttribute('tabindex')) focus.setAttribute('tabindex', '-1')
  focus?.focus({ preventScroll: true })
}

export function RouterProvider({ initial, children }: { initial: Route; children: ReactNode }) {
  const [route, setRoute] = useState(initial)
  const [place, setPlace] = useState({ hash: '', visit: 0 })
  const current = useRef(initial.page.id)
  const latest = useRef(0)

  const show = useCallback(async (url: URL, y: number | null, push: boolean) => {
    const ticket = ++latest.current
    const page = pageForPath(url.pathname)
    let next: Route
    try {
      next = await loadRoute(page)
    } catch {
      // A new version has replaced this one, so its files are gone. Load the page fresh.
      location.assign(url.href)
      return
    }
    if (ticket !== latest.current) return
    if (push) {
      history.replaceState({ ...history.state, y: scrollY }, '')
      history.pushState({}, '', url)
    }
    const mark = () => setPlace((was) => ({ hash: url.hash, visit: was.visit + 1 }))
    if (page.id === current.current) {
      mark()
      settle(url.hash, y)
      return
    }
    current.current = page.id
    swap(() => {
      setRoute(next)
      mark()
      describe(page)
    }, () => settle(url.hash, y))
  }, [])

  const go = useCallback((href: string) => void show(new URL(href, location.href), null, true), [show])

  useEffect(() => setPlace({ hash: location.hash, visit: 1 }), [])

  useEffect(() => {
    history.scrollRestoration = 'manual'
    const back = () => void show(new URL(location.href), typeof history.state?.y === 'number' ? history.state.y : 0, false)
    // Remember the scroll position of the page being left by Back or Forward, or by a reload.
    let timer = 0
    const remember = () => {
      clearTimeout(timer)
      timer = window.setTimeout(() => history.replaceState({ ...history.state, y: scrollY }, ''), 150)
    }
    if (typeof history.state?.y === 'number') scrollTo({ top: history.state.y, behavior: 'instant' })
    addEventListener('popstate', back)
    addEventListener('scroll', remember, { passive: true })
    return () => {
      clearTimeout(timer)
      removeEventListener('popstate', back)
      removeEventListener('scroll', remember)
    }
  }, [show])

  const value = useMemo(() => ({ ...route, ...place, go }), [route, place, go])
  return <RouterContext value={value}>{children}</RouterContext>
}

export function useRouter() {
  const router = useContext(RouterContext)
  if (!router) throw new Error('useRouter needs a RouterProvider')
  return router
}

export function Link({ href = '', onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { go, page } = useRouter()
  const here = href.split('#')[0] === page.path && !href.includes('#')
  return (
    <a
      href={href}
      aria-current={here ? 'page' : undefined}
      onPointerEnter={() => warm(href)}
      onFocus={() => warm(href)}
      onTouchStart={() => warm(href)}
      {...rest}
      onClick={(event) => {
        onClick?.(event)
        const plain = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
        if (event.defaultPrevented || !plain || rest.target) return
        event.preventDefault()
        go(href)
      }}
    />
  )
}
