import { MotionConfig } from 'motion/react'
import type { ComponentType } from 'react'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import type { Page } from '@/lib/pages'
import { RouterProvider, useRouter } from '@/lib/router'

function Outlet() {
  const { View, page } = useRouter()
  return (
    <main id="main" key={page.id} tabIndex={-1} className="outline-none">
      <View />
    </main>
  )
}

export function App({ initial }: { initial: { page: Page; View: ComponentType } }) {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider initial={initial}>
        <a href="#main" data-tone="fox" className="fixed top-2 left-2 z-50 -translate-y-24 bg-bg px-5 py-3 font-medium text-fg focus:translate-y-0">
          Skip to the page
        </a>
        <Header />
        <Outlet />
        <Footer />
      </RouterProvider>
    </MotionConfig>
  )
}
