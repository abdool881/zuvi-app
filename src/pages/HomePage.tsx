import { useNavigate } from 'react-router'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Money } from '../ui/Money'
import { Screen } from '../ui/Screen'

export function HomePage() {
  const navigate = useNavigate()
  return (
    <Screen title="Home">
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
