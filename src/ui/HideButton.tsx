import { Eye, EyeOff } from 'lucide-react'
import { usePreference } from '../lib/preference'
import { Button } from './Button'

export function HideButton() {
  const [value, setValue] = usePreference('hide-balance', 'no')
  const hidden = value === 'yes'
  const Icon = hidden ? EyeOff : Eye

  return (
    <Button
      variant="icon"
      aria-label={hidden ? 'Show balance' : 'Hide balance'}
      onClick={() => setValue(hidden ? 'no' : 'yes')}
    >
      <Icon size={18} aria-hidden />
    </Button>
  )
}
