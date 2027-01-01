'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Without access to the clipboard, the text is still on the page to select.
    }
  }
  return (
    <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-4 text-[0.9375rem] font-medium transition-colors hover:bg-line">
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}<span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  )
}
