import type { Entry } from './explorer'

/** Curly and straight apostrophes count as the same letter. The length never changes, so positions stay true. */
const plain = (text: string) => text.toLowerCase().replaceAll('’', "'")
export const wordsOf = (query: string) => plain(query).split(/\s+/).filter(Boolean)

/** Articles that hold every word. When the title and summary don't show why, `quote` is the sentence that does. */
export function search(entries: Entry[], words: string[]): { entry: Entry; quote?: string }[] {
  return entries.flatMap((entry) => {
    const front = plain(`${entry.title} ${entry.summary} ${entry.topic}`)
    const body = entry.body.flatMap(({ heading, text }) => (heading ? [heading, ...text] : text))
    const all = `${front} ${plain(body.join(' '))}`
    if (!words.every((word) => all.includes(word))) return []
    const hidden = words.filter((word) => !front.includes(word))
    if (hidden.length === 0) return [{ entry }]
    const sentences = body.flatMap((part) => part.split(/(?<=[.?!”]) (?=[A-Z“])/))
    const count = (sentence: string) => hidden.filter((word) => plain(sentence).includes(word)).length
    return [{ entry, quote: sentences.reduce((best, sentence) => (count(sentence) > count(best) ? sentence : best)) }]
  })
}

/** Cuts a text where the searched words begin and end. */
export function cut(text: string, words: string[]): { part: string; hit: boolean }[] {
  const source = plain(text)
  const on = new Array<boolean>(text.length).fill(false)
  for (const word of words) for (let at = source.indexOf(word); at >= 0; at = source.indexOf(word, at + 1)) on.fill(true, at, at + word.length)
  const parts: { part: string; hit: boolean }[] = []
  for (let i = 0; i < text.length; i++) {
    const last = parts.at(-1)
    if (last && last.hit === on[i]) last.part += text[i]
    else parts.push({ part: text[i]!, hit: on[i]! })
  }
  return parts
}
