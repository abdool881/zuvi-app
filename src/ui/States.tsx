import { useSyncExternalStore } from 'react'
import { Button } from './Button'
import { Card } from './Card'

export function Empty({ message }: { message: string }) {
  return (
    <Card>
      <p className="text-muted">{message}</p>
    </Card>
  )
}

export function Loading() {
  return (
    <p role="status" className="text-muted">
      Loading…
    </p>
  )
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <Card>
      <p role="alert" className="mb-3 text-danger">
        Something went wrong.
      </p>
      <Button onClick={onRetry}>Try again</Button>
    </Card>
  )
}

function subscribe(update: () => void) {
  window.addEventListener('online', update)
  window.addEventListener('offline', update)
  return () => {
    window.removeEventListener('online', update)
    window.removeEventListener('offline', update)
  }
}

export function OfflineBanner() {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine)
  if (online) return null
  return (
    <p role="status" className="bg-due-bg p-2 text-center text-sm text-due">
      You are offline
    </p>
  )
}
