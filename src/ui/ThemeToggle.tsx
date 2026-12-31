import { Monitor, Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { getTheme, setTheme, type Theme } from '../lib/theme'
import { Button } from './Button'

const options = {
  system: { next: 'light', label: 'System', Icon: Monitor },
  light: { next: 'dark', label: 'Light', Icon: Sun },
  dark: { next: 'system', label: 'Dark', Icon: Moon },
} as const

export function ThemeToggle() {
  const [theme, setCurrent] = useState<Theme>(getTheme)
  const { next, label, Icon } = options[theme]

  function change() {
    setTheme(next)
    setCurrent(next)
  }

  return (
    <div className="rounded-full bg-surface">
      <Button variant="icon" aria-label={`Theme: ${label}`} onClick={change}>
        <Icon size={20} aria-hidden />
      </Button>
    </div>
  )
}
