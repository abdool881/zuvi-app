import { Screen } from '../ui/Screen'
import { Empty } from '../ui/States'
import { Tabs } from '../ui/Tabs'

export function ReportsPage() {
  return (
    <Screen title="Reports">
      <Tabs options={['1M', '3M', '1Y']} />
      <Empty message="No reports yet." />
    </Screen>
  )
}
