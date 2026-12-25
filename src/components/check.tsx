import clsx from 'clsx'
import { Check as Tick } from 'lucide-react'
import { Checkbox } from 'radix-ui'
import { useId, type ReactNode } from 'react'

export function Check({ checked, onChange, children, className }: { checked: boolean; onChange: (on: boolean) => void; children: ReactNode; className?: string }) {
  const id = useId()
  return (
    <div className={clsx('flex items-center gap-3', className)}>
      <Checkbox.Root
        id={id} checked={checked} onCheckedChange={(on) => onChange(on === true)}
        className="grid size-7 shrink-0 place-items-center shadow-[inset_0_0_0_1.5px_var(--fg)] transition-colors duration-150 data-[state=checked]:bg-accent data-[state=checked]:text-on-accent data-[state=checked]:shadow-none"
      >
        <Checkbox.Indicator>
          <Tick className="size-5" strokeWidth={3} aria-hidden="true" />
        </Checkbox.Indicator>
      </Checkbox.Root>
      <label htmlFor={id} className="cursor-pointer py-1.5 leading-snug select-none">{children}</label>
    </div>
  )
}
