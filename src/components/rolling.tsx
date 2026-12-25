const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

/** A number whose digits roll to their new value. */
export function Rolling({ value, format = (n) => n.toLocaleString('en-US') }: { value: number; format?: (n: number) => string }) {
  const text = format(value)
  const chars = [...text]
  return (
    <span className="whitespace-nowrap">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars.map((char, i) => {
          // Counted from the right, so the ones stay the ones when a digit is added.
          const place = chars.length - i
          return /\d/.test(char) ? (
            <span key={`d${place}`} className="digit" style={{ '--d': char } as React.CSSProperties}>
              <span>
                {DIGITS.map((d) => (
                  <b key={d}>{d}</b>
                ))}
              </span>
            </span>
          ) : (
            <span key={`c${place}${char}`}>{char}</span>
          )
        })}
      </span>
    </span>
  )
}
