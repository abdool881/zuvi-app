import { useNavigate } from 'react-router'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Money } from '../ui/Money'
import { Screen } from '../ui/Screen'
import { SyncStatus } from '../ui/SyncStatus'
import { ThemeToggle } from '../ui/ThemeToggle'

export function HomePage() {
  const navigate = useNavigate()
  return (
    <Screen title="Home">
      <div className="flex items-center justify-between">
        <SyncStatus synced={false} />
        <ThemeToggle />
      </div>
      <Card dark>
        <p>Today's sales</p>
        <Money kobo={0} />
        <div className="mt-4 flex gap-2">
          <Button variant="secondary" onClick={() => navigate('/sell')}>
            New sale
          </Button>
          <Button variant="secondary" onClick={() => navigate('/stock')}>
            Add stock
          </Button>
        </div>
      </Card>
    </Screen>
  )
}
