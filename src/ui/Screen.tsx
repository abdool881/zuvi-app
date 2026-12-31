import type { ReactNode } from 'react'

type Props = {
  title: string
  subtitle?: ReactNode
  action?: ReactNode
  children: ReactNode
}

export function Screen({ title, subtitle, action, children }: Props) {
  return (
    <main className="mx-auto max-w-md space-y-4 p-4 pb-28">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{title}</h1>
          {subtitle}
        </div>
        {action}
      </header>
      {children}
    </main>
  )
}
