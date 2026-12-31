import type { ReactNode } from 'react'
import { useAuth } from '../features/auth/auth'
import { LoginPage } from '../pages/LoginPage'
import { NewPasswordPage } from '../pages/NewPasswordPage'

export function AuthGate({ children }: { children: ReactNode }) {
  const { session, recovering } = useAuth()
  if (session === undefined) return <p className="p-4 text-muted">Loading…</p>
  if (!session) return <LoginPage />
  return recovering ? <NewPasswordPage /> : children
}
