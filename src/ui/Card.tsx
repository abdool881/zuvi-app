import type { ReactNode } from 'react'

export function Card(props: { dark?: boolean; children: ReactNode }) {
  const tone = props.dark ? 'bg-ink text-page' : 'bg-surface'
  return <div className={`rounded-card p-6 ${tone}`}>{props.children}</div>
}
