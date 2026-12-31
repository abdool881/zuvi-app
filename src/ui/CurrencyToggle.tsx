import { usePreference } from '../lib/preference'
import { Button } from './Button'

export function CurrencyToggle() {
  const [currency, setCurrency] = usePreference('currency', 'NGN')
  const next = currency === 'NGN' ? 'USD' : 'NGN'

  return (
    <Button
      variant="secondary"
      aria-label={`Show amounts in ${next}`}
      onClick={() => setCurrency(next)}
    >
      {currency}
    </Button>
  )
}
