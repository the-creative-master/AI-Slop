import { useSyncExternalStore } from 'react'

// Hash routing keeps the built site deployable on any static host with no server rules.
function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

const currentPath = () => window.location.hash.slice(1) || '/'

export function useRoute() {
  return useSyncExternalStore(subscribe, currentPath, () => '/')
}

export function navigate(path: string) {
  window.location.hash = path
}
