import { Route, Routes } from 'react-router'
import { HomePage } from '../pages/HomePage'
import { ReportsPage } from '../pages/ReportsPage'
import { SellPage } from '../pages/SellPage'
import { StockPage } from '../pages/StockPage'
import { BottomNav } from '../ui/BottomNav'
import { OfflineBanner } from '../ui/States'

export function App() {
  return (
    <>
      <OfflineBanner />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sell" element={<SellPage />} />
        <Route path="/stock" element={<StockPage />} />
        <Route path="/reports" element={<ReportsPage />} />
      </Routes>
      <BottomNav />
    </>
  )
}
