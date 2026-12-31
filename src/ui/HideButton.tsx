import { Eye, EyeOff } from 'lucide-react'
import { useHidden } from '../lib/hidden'
import { Button } from './Button'

export function HideButton() {
  const [hidden, toggle] = useHidden()
  const Icon = hidden ? EyeOff : Eye

  return (
    <Button
      variant="secondary"
      aria-label={hidden ? 'Show balance' : 'Hide balance'}
      onClick={toggle}
    >
      <Icon size={20} aria-hidden />
    </Button>
  )
}
