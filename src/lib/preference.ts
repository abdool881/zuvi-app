import { useSyncExternalStore } from 'react'

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function usePreference(key: string, fallback: string) {
  const read = () => localStorage.getItem(key) ?? fallback
  const save = (value: string) => {
    localStorage.setItem(key, value)
    listeners.forEach((listener) => listener())
  }
  return [useSyncExternalStore(subscribe, read), save] as const
}
