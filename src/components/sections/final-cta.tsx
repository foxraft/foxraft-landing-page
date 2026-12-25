'use client'

import { useRouter } from 'next/navigation'
import { useId } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'

export function FinalCta({ title = 'What should be finished by now?', text = 'Name the problem in a sentence. We’ll carry it over to the enquiry form.' }: { title?: string; text?: string }) {
  const router = useRouter()
  const id = useId()
  return (
    <section className="relative overflow-hidden bg-fox">
      <FoxHead className="pointer-events-none absolute -right-[9%] top-1/2 h-[92%] w-auto -translate-y-1/2 fill-ember max-lg:hidden" />
      <div className="shell band relative">
        <h2 className="max-w-[15ch] text-title">{title}</h2>
        <p className="mt-6 max-w-[44ch] text-lead">{text}</p>
        <form
          className="mt-9 flex max-w-2xl flex-col gap-2 rounded-lg bg-white p-2 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-3 has-[input:focus-visible]:outline-ink sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault()
            const problem = String(new FormData(event.currentTarget).get('problem') ?? '').trim()
            router.push(problem ? `/contact/?problem=${encodeURIComponent(problem)}` : '/contact/')
          }}
        >
          <label htmlFor={id} className="sr-only">The problem you want solved</label>
          <input id={id} name="problem" maxLength={300} placeholder="For example, we lose a week a month to invoices" className="min-h-12 min-w-0 flex-1 bg-transparent px-3 text-[1.0625rem] outline-none placeholder:text-soft" />
          <Button type="submit" look="ink">Start a project</Button>
        </form>
      </div>
    </section>
  )
}
