import { ChartColumn, House, Package, ShoppingBag } from 'lucide-react'
import { NavLink } from 'react-router'

const tabs = [
  { to: '/', label: 'Home', Icon: House },
  { to: '/sell', label: 'Sell', Icon: ShoppingBag },
  { to: '/stock', label: 'Stock', Icon: Package },
  { to: '/reports', label: 'Reports', Icon: ChartColumn },
]

export function BottomNav() {
  return (
    <nav className="fixed inset-x-4 bottom-4 mx-auto flex max-w-md justify-around rounded-full bg-surface p-2">
      {tabs.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex min-h-11 min-w-16 flex-col items-center justify-center rounded-full px-3 py-1 text-xs ${isActive ? 'bg-ink text-page' : 'text-muted'}`
          }
        >
          <Icon size={20} aria-hidden />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
