import type { ComponentProps } from 'react'

const tones = {
  primary: 'bg-ink text-page px-5',
  secondary: 'bg-page text-ink px-5',
  light: 'bg-hero-ink text-hero px-5',
  outline: 'border border-hero-ink/40 text-hero-ink px-5',
  icon: 'w-11 shrink-0',
}

type Props = ComponentProps<'button'> & { variant?: keyof typeof tones }

export function Button({ variant = 'primary', ...props }: Props) {
  return (
    <button
      type="button"
      className={`flex min-h-11 items-center justify-center rounded-full font-semibold ${tones[variant]}`}
      {...props}
    />
  )
}
