import { Trash2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Dialog } from 'radix-ui'
import { useState, type ReactNode } from 'react'
import { clearBrief, editBrief, filledCount, parts, useBrief, ways } from '@/lib/brief'
import { useNews } from '@/lib/news'
import { ButtonLink } from './button'
import { Mark } from './mark'

function Row({ filled, label, children }: { filled: boolean; label: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[1.75rem_1fr] gap-4 border-t border-line py-5">
      <Mark done={filled} className="mt-0.5 w-7" />
      <div>
        <h3 className="text-base font-semibold">{label}</h3>
        <div className="mt-1 text-soft">{children}</div>
      </div>
    </li>
  )
}

function Removable({ text, onRemove }: { text: string; onRemove: () => void }) {
  return (
    <li className="flex items-start justify-between gap-3">
      <span>{text}</span>
      <button type="button" onClick={onRemove} aria-label={`Remove: ${text}`} className="grid size-7 shrink-0 place-items-center hover:bg-fg hover:text-bg">
        <X className="size-4" aria-hidden="true" />
      </button>
    </li>
  )
}

export function BriefDrawer() {
  const brief = useBrief()
  const news = useNews()
  const [open, setOpen] = useState(false)
  const filled = filledCount(brief)
  const started = filled > 0 || brief.notes.length > 0
  const [work, volume, done, way] = parts(brief)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <div className="relative flex">
        <Dialog.Trigger className="group flex items-center gap-2.5 px-3 transition-colors hover:bg-tint sm:gap-3 sm:px-6">
          <motion.span key={news?.id ?? 'still'} className="flex" animate={news ? { rotate: [0, -14, 10, -5, 0], scale: [1, 1.25, 1] } : undefined} transition={{ duration: 0.55 }}>
            <Mark done={filled === 4} className="w-6" />
          </motion.span>
          <span className="max-lg:sr-only">Your brief</span>
          <span className="text-soft tabular-nums">
            {filled}<span aria-hidden="true">/4</span><span className="sr-only"> of 4 parts filled in</span>
          </span>
        </Dialog.Trigger>
        <div role="status" className="absolute top-full right-0 z-10">
          <AnimatePresence>
            {news && (
              <motion.p
                key={news.id} data-tone="white" className="mt-px border-2 border-black bg-bg px-5 py-3 font-medium whitespace-nowrap text-fg"
                initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.24 }}
              >
                {news.text}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 transition-opacity duration-300 starting:opacity-0" />
        <Dialog.Content
          data-tone="white"
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-120 flex-col bg-bg text-fg outline-none transition-transform duration-400 ease-out starting:translate-x-full"
        >
          <div className="flex items-start justify-between gap-6 px-6 pt-6 sm:px-8">
            <Dialog.Title className="text-big font-semibold">Your brief</Dialog.Title>
            <Dialog.Close className="grid size-12 place-items-center hover:bg-fg hover:text-bg" aria-label="Close">
              <X aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="px-6 pt-2 pb-6 text-soft sm:px-8">
            It fills in as you use the site. It stays on this device until you send it.
          </Dialog.Description>

          <ul className="grow overflow-y-auto px-6 sm:px-8">
            <Row filled={work.filled} label={work.label}>{brief.work || 'Tell us what you want done.'}</Row>
            <Row filled={volume.filled} label={volume.label}>{brief.volume ? `About ${brief.volume.toLocaleString('en-US')} a month` : 'Roughly how many each month.'}</Row>
            <Row filled={done.filled} label={done.label}>
              {brief.done.length ? (
                <ul className="space-y-1.5">
                  {brief.done.map((rule) => <Removable key={rule} text={rule} onRemove={() => editBrief({ done: brief.done.filter((other) => other !== rule) })} />)}
                </ul>
              ) : 'The checks a result has to pass.'}
            </Row>
            <Row filled={way.filled} label={way.label}>{brief.way ? ways[brief.way] : 'Per result, per outcome, or a system of your own.'}</Row>
            {brief.notes.length > 0 && (
              <li className="border-t border-line py-5">
                <h3 className="font-semibold">Notes from the tools</h3>
                <ul className="mt-1 space-y-1.5 text-soft">
                  {brief.notes.map((note) => <Removable key={note} text={note} onRemove={() => editBrief({ notes: brief.notes.filter((other) => other !== note) })} />)}
                </ul>
              </li>
            )}
          </ul>

          <div className="flex gap-3 border-t border-line p-6 sm:px-8">
            <ButtonLink href="/contact.html" size="lg" className="grow" onClick={() => setOpen(false)}>
              {filled === 4 ? 'Check and send' : started ? 'Finish it' : 'Start it'}
            </ButtonLink>
            {started && (
              <button type="button" onClick={clearBrief} className="grid w-15 place-items-center shadow-[inset_0_0_0_1px_var(--line)] hover:bg-fg hover:text-bg" aria-label="Clear the brief">
                <Trash2 className="size-5" aria-hidden="true" />
              </button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
