import { usePreference } from '../lib/preference'

export function CurrencyToggle() {
  const [currency, setCurrency] = usePreference('currency', 'NGN')

  return (
    <div className="relative flex px-0.5 before:absolute before:inset-x-0 before:inset-y-2 before:rounded-full before:bg-hero-ink/10">
      {['NGN', 'USD'].map((option) => (
        <button
          key={option}
          type="button"
          className="relative flex min-h-11 items-center"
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
