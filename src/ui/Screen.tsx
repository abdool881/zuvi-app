import type { ReactNode } from 'react'

export function Screen(props: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-md space-y-4 p-4 pb-28">
      <h1 className="text-2xl font-semibold">{props.title}</h1>
      {props.children}
    </main>
  )
}
