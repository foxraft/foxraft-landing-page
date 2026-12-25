import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import { BackToTop } from '@/components/layout/back-to-top'
import { Footer } from '@/components/layout/footer'
import { MotionProvider } from '@/components/layout/motion-provider'
import { RepeatJump } from '@/components/layout/repeat-jump'
import { Header } from '@/components/navigation/header'
import { site } from '@/data/site'
import './globals.css'

const display = localFont({
  src: '../fonts/funnel-display.woff2',
  weight: '300 800',
  variable: '--font-funnel-display',
})
const sans = localFont({
  src: '../fonts/funnel-sans.woff2',
  weight: '300 800',
  variable: '--font-funnel-sans',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.png', sizes: '96x96', type: 'image/png' }], apple: '/apple-touch-icon.png' },
}

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' }

const organisation = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  description: site.description,
  logo: `${site.url}/icon-512.png`,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
        <MotionProvider>
          <a id="top" href="#main" className="fixed left-4 top-3 z-50 -translate-y-20 rounded-md bg-ink px-4 py-3 font-medium text-white focus-visible:translate-y-0">
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <BackToTop />
          <RepeatJump />
        </MotionProvider>
      </body>
    </html>
  )
}
