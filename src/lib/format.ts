export const count = (value: number) => value.toLocaleString('en-US')

/** Lowers the first letter to continue a sentence, but leaves acronyms such as CRM alone. */
export const uncap = (text: string) => (/^[A-Z][A-Z]/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1))
