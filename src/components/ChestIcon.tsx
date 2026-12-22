import type { ChestId } from '../lib/chests'

const PATHS: Record<ChestId, string> = {
  // open book
  stories: 'M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zm0 0v13',
  // picture
  images: 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm-1 11l5-5 4 4 3-3 6 6M15.5 9.5h.01',
  // gamepad
  games: 'M7 7h10a5 5 0 014.9 6l-.8 4a2.5 2.5 0 01-4.4 1.1L15 16H9l-1.7 2.1A2.5 2.5 0 012.9 17l-.8-4A5 5 0 017 7zm1 3v4m-2-2h4m6-1h.01M17.5 13h.01',
  // wrench
  tools: 'M14.5 6.5a4 4 0 005 5L11 20a2.1 2.1 0 01-3-3l8.5-8.5a4 4 0 00-2-2zM14.5 6.5A4 4 0 0119 3l-2.5 2.5 2 2L21 5a4 4 0 01-1.5 6.5',
  // music notes
  music: 'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm11-2a3 3 0 11-6 0 3 3 0 016 0z',
  // sparkle / discovery
  discoveries: 'M12 3l2.1 5.9L20 11l-5.9 2.1L12 19l-2.1-5.9L4 11l5.9-2.1zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
}

export default function ChestIcon({ id, size = 24 }: { id: ChestId; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[id]} />
    </svg>
  )
}
