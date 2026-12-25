/**
 * How many pieces of a finished batch to check. Exact, for batches of up to
 * 5,000: the chance of drawing so few wrong ones is worked out with the
 * hypergeometric distribution, not an approximation.
 */
export const MOST = 5000

const logs = new Float64Array(MOST + 1)
for (let i = 2; i <= MOST; i++) logs[i] = logs[i - 1]! + Math.log(i)
const choose = (n: number, k: number) => (k < 0 || k > n ? -Infinity : logs[n]! - logs[k]! - logs[n - k]!)

// Exact ties, such as 2 in 20 at 90%, must count as reaching the target despite rounding.
const TIE = 1e-9

/** The chance of finding `found` or fewer wrong ones in `checked`, when `wrong` of `total` are wrong. */
export function chance(total: number, wrong: number, checked: number, found: number) {
  let sum = 0
  for (let i = 0; i <= found; i++) sum += Math.exp(choose(wrong, i) + choose(total - wrong, checked - i) - choose(total, checked))
  return Math.min(1, sum)
}

/** The fewest to check so that `found` wrong ones still proves no more than `allowed` are wrong. */
export function toCheck(total: number, allowed: number, sure: number, found = 0) {
  if (allowed + 1 > total) return found
  let low = Math.min(found, total)
  let high = total
  while (low < high) {
    const middle = (low + high) >> 1
    if (chance(total, allowed + 1, middle, found) <= 1 - sure + TIE) high = middle
    else low = middle + 1
  }
  return low
}

/** The most that could be wrong in the whole batch, at this confidence. */
export function mostWrong(total: number, checked: number, found: number, sure: number) {
  let low = found
  let high = total - (checked - found)
  while (low < high) {
    const middle = (low + high + 1) >> 1
    if (chance(total, middle, checked, found) > 1 - sure + TIE) low = middle
    else high = middle - 1
  }
  return low
}
