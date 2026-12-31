import { useSyncExternalStore } from 'react'

const KEY = 'hide-balance'
const listeners = new Set<() => void>()
const isHidden = () => localStorage.getItem(KEY) === 'yes'

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function toggle() {
  localStorage.setItem(KEY, isHidden() ? 'no' : 'yes')
  listeners.forEach((listener) => listener())
}

export function useHidden() {
  return [useSyncExternalStore(subscribe, isHidden), toggle] as const
}
