import { splitNaira } from '../domain/money'
import { useHidden } from '../lib/hidden'

export function Money({ kobo }: { kobo: number }) {
  const [hidden] = useHidden()
  const { main, fraction } = splitNaira(kobo)
  return (
    <p className="text-4xl font-semibold">
      {hidden ? '₦••••' : main}
      {!hidden && <span className="text-xl opacity-60">{fraction}</span>}
    </p>
  )
}
