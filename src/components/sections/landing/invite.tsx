import { GetStarted } from '@/components/kit/get-started'
import { InviteDrawing } from './invite-drawing'

/** The end of the homepage: one question for the visitor, and the way in. */
export function Invite() {
  return (
    <section id="contact" aria-labelledby="invite-title" className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="overflow-hidden rounded-xl bg-fox">
        <div className="shell grid items-center gap-x-8 gap-y-14 py-16 md:grid-cols-2 lg:min-h-[min(48rem,88svh)] lg:py-20">
          <div>
            <h2 id="invite-title" className="max-w-[9em] text-plate font-normal [text-wrap:wrap]">Your problem, settled.</h2>
            <p className="mt-6 max-w-[32ch] text-lead lg:mt-8">Tell us what’s in the way. We’ll show you what a reliable system for it could look like.</p>
            <GetStarted className="mt-9 lg:mt-11" />
          </div>
          <InviteDrawing className="mx-auto w-full max-w-xs md:max-w-md lg:max-w-lg" />
        </div>
      </div>
    </section>
  )
}
