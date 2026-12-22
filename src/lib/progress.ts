import { useSyncExternalStore } from 'react'
import { CHEST_IDS, isChestId, type ChestId } from './chests'
import { load, save } from './storage'

export interface Progress {
  visited: ChestId[]
  seenIntro: boolean
  seenFinale: boolean
}

const KEY = 'ai-slop:progress:v1'
const EMPTY: Progress = { visited: [], seenIntro: false, seenFinale: false }

/** Accepts whatever was in storage and returns a well-formed Progress. */
export function parseProgress(raw: unknown): Progress {
  if (!raw || typeof raw !== 'object') return EMPTY
  const data = raw as Partial<Record<keyof Progress, unknown>>
  const visited = Array.isArray(data.visited)
    ? [...new Set(data.visited.filter((v): v is ChestId => typeof v === 'string' && isChestId(v)))]
    : []
  return { visited, seenIntro: data.seenIntro === true, seenFinale: data.seenFinale === true }
}

export const allOpened = (p: Progress) => CHEST_IDS.every((id) => p.visited.includes(id))

let state: Progress | null = null
const listeners = new Set<() => void>()

function get(): Progress {
  state ??= parseProgress(load(KEY))
  return state
}

function set(next: Progress) {
  state = next
  save(KEY, next)
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const useProgress = () => useSyncExternalStore(subscribe, get, () => EMPTY)

export function markVisited(id: ChestId) {
  const p = get()
  if (!p.visited.includes(id)) set({ ...p, visited: [...p.visited, id] })
}

export function markSeenIntro() {
  if (!get().seenIntro) set({ ...get(), seenIntro: true })
}

export function markSeenFinale() {
  if (!get().seenFinale) set({ ...get(), seenFinale: true })
}

export function resetProgress() {
  set(EMPTY)
}
