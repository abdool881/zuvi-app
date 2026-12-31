import { Input } from '../ui/Input'
import { Screen } from '../ui/Screen'
import { Empty } from '../ui/States'

export function StockPage() {
  return (
    <Screen title="Stock">
      <Input label="Search products" type="search" />
      <Empty message="No products yet." />
    </Screen>
  )
}
