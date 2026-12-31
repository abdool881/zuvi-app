import type { ReactNode } from 'react'
import { useSession } from '../features/auth/auth'
import { LoginPage } from '../pages/LoginPage'

export function AuthGate({ children }: { children: ReactNode }) {
  const session = useSession()
  if (session === undefined) return <p className="p-4 text-muted">Loading…</p>
  return session ? children : <LoginPage />
}
