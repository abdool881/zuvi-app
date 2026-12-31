import { koboToCents, splitDollars, splitNaira } from '../domain/money'
import { usePreference } from '../lib/preference'

// Sample rate (₦1,500 = $1) until the owner can set one in Phase 2
const SAMPLE_USD_RATE_KOBO = 150000

export function Money({ kobo }: { kobo: number }) {
  const [hidden] = usePreference('hide-balance', 'no')
  const [currency] = usePreference('currency', 'NGN')
  const usd = currency === 'USD'
  const { main, fraction } = usd
    ? splitDollars(koboToCents(kobo, SAMPLE_USD_RATE_KOBO))
    : splitNaira(kobo)
  const masked = usd ? '$••••' : '₦••••'

  return (
    <p className="text-4xl font-semibold">
      {hidden === 'yes' ? masked : main}
      {hidden !== 'yes' && (
        <span className="text-xl opacity-60">{fraction}</span>
      )}
      {usd && <span className="block text-sm opacity-60">Estimate</span>}
    </p>
  )
}
