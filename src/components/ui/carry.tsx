'use client'

import clsx from 'clsx'
import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ButtonLink } from './button'

/** Takes what someone worked out on the page with them: into the enquiry form, or onto the clipboard. */
export function Carry({ text, action = 'Start a conversation', look, className }: { text: string; action?: string; look?: 'primary' | 'ink'; className?: string }) {
  const [copied, setCopied] = useState<string | null>(null)
  useEffect(() => {
    if (copied === null) return
    const timer = setTimeout(() => setCopied(null), 2500)
    return () => clearTimeout(timer)
  }, [copied])
  const done = copied === text
  return (
    <div className={clsx('flex flex-wrap items-center gap-x-6 gap-y-3', className)}>
      <ButtonLink look={look} href={`/contact/?problem=${encodeURIComponent(text)}`}>{action}</ButtonLink>
      <button
        type="button"
        className="flex min-h-11 items-center gap-2 font-medium decoration-fox decoration-2 underline-offset-4 hover:underline"
        onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(text), () => setCopied(null))}
      >
        {done ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        <span aria-live="polite">{done ? 'Copied' : 'Copy it'}</span>
      </button>
    </div>
  )
}
