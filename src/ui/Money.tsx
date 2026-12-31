import { splitNaira } from '../domain/money'

export function Money({ kobo }: { kobo: number }) {
  const { main, fraction } = splitNaira(kobo)
  return (
    <p className="text-4xl font-semibold">
      {main}
      <span className="text-xl opacity-60">{fraction}</span>
    </p>
  )
}
