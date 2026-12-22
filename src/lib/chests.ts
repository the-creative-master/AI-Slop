export const CHEST_IDS = ['stories', 'images', 'games', 'tools', 'music', 'discoveries'] as const

export type ChestId = (typeof CHEST_IDS)[number]

export interface ChestMeta {
  id: ChestId
  name: string
  tagline: string
  color: string
}

export const CHESTS: ChestMeta[] = [
  { id: 'stories', name: 'AI Stories', tagline: 'Three short tales, one you steer, and a poetry blind test', color: '#a283ff' },
  { id: 'images', name: 'AI Images', tagline: 'A tiny museum with the prompt on every label', color: '#ff6f93' },
  { id: 'games', name: 'AI Games', tagline: 'A light-bending puzzle and a one-button space flight', color: '#34d399' },
  { id: 'tools', name: 'AI Tools', tagline: 'Three little things you might actually use again', color: '#ffa041' },
  { id: 'music', name: 'AI Music', tagline: 'Original pieces your browser plays live. No voices.', color: '#41c3ff' },
  { id: 'discoveries', name: 'AI Discoveries', tagline: 'Real science it helped pull off, 2024 to 2026', color: '#f6d04d' },
]

export const chestById = (id: ChestId) => CHESTS.find((c) => c.id === id)!

export const isChestId = (value: string): value is ChestId => (CHEST_IDS as readonly string[]).includes(value)
