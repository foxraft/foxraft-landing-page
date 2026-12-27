import clsx from 'clsx'

/** One choice from a short row. For choices that need sliding or radio semantics, use Segmented. */
export function Choices<T extends string>({ label, options, value, onChange, className }: { label: string; options: readonly { id: T; name: string }[]; value: T; onChange: (id: T) => void; className?: string }) {
  return (
    <div role="group" aria-label={label} className={clsx('flex flex-wrap gap-2', className)}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className={clsx('min-h-11 border px-3.5 py-2 text-left text-[0.9375rem] font-medium leading-tight transition-colors', option.id === value ? 'border-fox' : 'border-line text-soft hover:border-soft hover:text-ink')}
        >
          {option.name}
        </button>
      ))}
    </div>
  )
}
