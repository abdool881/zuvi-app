import type { ComponentProps } from 'react'

type Props = ComponentProps<'button'> & { variant?: 'primary' | 'secondary' }

export function Button({ variant = 'primary', ...props }: Props) {
  const tone = variant === 'primary' ? 'bg-ink text-page' : 'bg-page text-ink'
  return (
    <button
      type="button"
      className={`min-h-11 rounded-full px-5 font-semibold ${tone}`}
      {...props}
    />
  )
}
