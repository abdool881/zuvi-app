import { useNavigate } from 'react-router'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { CurrencyToggle } from '../ui/CurrencyToggle'
import { HideButton } from '../ui/HideButton'
import { Money } from '../ui/Money'
import { ProfileMenu } from '../ui/ProfileMenu'
import { Screen } from '../ui/Screen'
import { SyncStatus } from '../ui/SyncStatus'
import { ThemeToggle } from '../ui/ThemeToggle'

function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  return hour < 17 ? 'Good afternoon' : 'Good evening'
}

export function HomePage() {
  const navigate = useNavigate()
  return (
    <Screen
      title={greeting()}
      leading={<ProfileMenu />}
      subtitle={<SyncStatus synced={false} />}
      action={<ThemeToggle />}
    >
      <Card dark>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <p>Today's sales</p>
            <HideButton />
          </div>
          <CurrencyToggle />
        </div>
        <Money kobo={0} />
        <div className="mt-4 flex gap-2">
          <Button variant="light" onClick={() => navigate('/sell')}>
            New sale
          </Button>
          <Button variant="outline" onClick={() => navigate('/stock')}>
            Add stock
          </Button>
        </div>
      </Card>
    </Screen>
  )
}
