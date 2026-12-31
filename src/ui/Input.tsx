import type { ComponentProps } from 'react'

export function Input({
  label,
  ...props
}: ComponentProps<'input'> & { label: string }) {
  return (
    <label className="block text-sm text-muted">
      {label}
      <input
        className="mt-1 min-h-11 w-full rounded-full bg-surface px-4 text-base text-ink"
        {...props}
      />
    </label>
  )
}
