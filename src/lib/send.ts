import { briefText, type Brief } from './brief'
import { settings } from './settings'

export interface Person {
  name: string
  email: string
  company: string
  more: string
}

export type Sent = 'sent' | 'email' | 'off' | 'failed'

export function letter(brief: Brief, person: Person) {
  return [
    briefText(brief),
    person.more.trim() && `Anything else:\n${person.more.trim()}`,
    `From: ${[person.name.trim(), person.company.trim()].filter(Boolean).join(', ')}\n${person.email.trim()}`,
  ].filter(Boolean).join('\n\n')
}

/** Sends the brief wherever lib/settings.ts says. Never claims to have sent it when it hasn't. */
export async function send(brief: Brief, person: Person, trap: string): Promise<Sent> {
  if (settings.formEndpoint) {
    try {
      const answer = await fetch(settings.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: person.name.trim(), email: person.email.trim(), company: person.company.trim(), message: letter(brief, person), _subject: `New brief: ${brief.work.trim().slice(0, 80)}`, _gotcha: trap }),
        signal: AbortSignal.timeout(15000),
      })
      return answer.ok ? 'sent' : 'failed'
    } catch {
      return 'failed'
    }
  }
  if (settings.email) {
    location.href = `mailto:${settings.email}?subject=${encodeURIComponent(`New brief: ${brief.work.trim().slice(0, 80)}`)}&body=${encodeURIComponent(letter(brief, person))}`
    return 'email'
  }
  return 'off'
}
