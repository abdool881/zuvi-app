import { usePreference } from '../lib/preference'

export function CurrencyToggle() {
  const [currency, setCurrency] = usePreference('currency', 'NGN')

  return (
    <div className="flex rounded-full bg-hero-ink/10 px-1">
      {['NGN', 'USD'].map((option) => (
        <button
          key={option}
          type="button"
          className="flex min-h-11 items-center"
          aria-pressed={option === currency}
          onClick={() => setCurrency(option)}
        >
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${option === currency ? 'bg-hero-ink text-hero' : ''}`}
          >
            {option}
          </span>
        </button>
      ))}
    </div>
  )
}
