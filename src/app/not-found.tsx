import type { Metadata } from 'next'
import { StageArt } from '@/components/brand/stage-art'
import { ButtonLink } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <section className="shell grid min-h-[70vh] items-center gap-12 py-16 lg:grid-cols-2">
      <div>
        <h1 className="text-title lg:text-hero">This page never got finished</h1>
        <p className="mt-6 max-w-[42ch] text-lead text-soft">The address may be wrong, or the page has moved. Either way, you won’t be billed for it.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/solutions" look="secondary">Browse solutions</ButtonLink>
        </div>
      </div>
      <StageArt stage={0} className="mx-auto w-full max-w-md" />
    </section>
  )
}
