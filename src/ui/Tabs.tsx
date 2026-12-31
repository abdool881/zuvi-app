import { useState } from 'react'
import { Button } from './Button'

export function Tabs({ options }: { options: string[] }) {
  const [active, setActive] = useState(options[0])
  return (
    <div className="flex gap-2 rounded-full bg-surface p-1">
      {options.map((option) => (
        <Button
          key={option}
          variant={option === active ? 'primary' : 'secondary'}
          aria-pressed={option === active}
          onClick={() => setActive(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
