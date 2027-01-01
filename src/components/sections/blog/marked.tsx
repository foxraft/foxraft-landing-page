import { cut } from './search'

/** A text with the searched words on orange. */
export function Marked({ text, words }: { text: string; words: string[] }) {
  if (words.length === 0) return text
  return cut(text, words).map(({ part, hit }, i) => (hit ? <mark key={i} className="bg-fox">{part}</mark> : part))
}
