import { describe, expect, it } from 'vitest'
import { DISCOVERIES } from '../src/chests/discoveries/discoveries'
import { COMPARE, GALLERY } from '../src/chests/images/gallery'
import { PIECES, endlessRain, notesOf, parseBar, toMidi, type Piece } from '../src/chests/music/score'
import { ENDINGS, SCENES, START } from '../src/chests/stories/adventure'
import { POEMS } from '../src/chests/stories/poems'
import { dealRound } from '../src/chests/stories/PoemTest'
import { STORIES } from '../src/chests/stories/stories'
import { CHEST_IDS, CHESTS } from '../src/lib/chests'
import { allOpened, parseProgress } from '../src/lib/progress'
import { POSTS } from '../src/scenes/posts'

describe('progress', () => {
  it('ignores junk in storage', () => {
    expect(parseProgress('nope')).toEqual({ visited: [], seenIntro: false, seenFinale: false })
    expect(parseProgress({ visited: ['games', 'games', 'dragons', 7], seenIntro: 'yes' }).visited).toEqual(['games'])
  })

  it('only counts as complete with all six chests', () => {
    expect(CHESTS.map((c) => c.id)).toEqual([...CHEST_IDS])
    expect(allOpened(parseProgress({ visited: CHEST_IDS.slice(1) }))).toBe(false)
    expect(allOpened(parseProgress({ visited: [...CHEST_IDS] }))).toBe(true)
  })
})

describe('pictures', () => {
  const files = Object.keys(import.meta.glob('/public/img/*.webp')).map((path) => path.split('/').pop()!.replace('.webp', ''))

  it('exist for everything that shows one', () => {
    const wanted = [
      'hero',
      'octopus-sm',
      COMPARE.lazy.name,
      COMPARE.careful.name,
      ...GALLERY.flatMap((p) => [p.id, `${p.id}-sm`]),
      ...STORIES.map((s) => s.image),
      ...POSTS.flatMap((p) => (p.kind === 'parody' && p.image ? [p.image.name] : [])),
    ]
    expect(wanted.filter((name) => !files.includes(name))).toEqual([])
  })
})

describe('stories', () => {
  it('never leads the reader to a dead end', () => {
    const seen = new Set<string>()
    const queue = [START]
    while (queue.length) {
      const id = queue.pop()!
      if (seen.has(id)) continue
      seen.add(id)
      const scene = SCENES[id]
      expect(scene, id).toBeDefined()
      expect(Boolean(scene.ending) !== Boolean(scene.choices), id).toBe(true)
      scene.choices?.forEach((c) => queue.push(c.to))
    }
    expect(seen.size).toBe(Object.keys(SCENES).length)
    expect(ENDINGS).toHaveLength(4)
  })

  it('deals three human and three machine poems', () => {
    expect(POEMS.filter((p) => p.machine).length).toBeGreaterThanOrEqual(6)
    for (let i = 0; i < 20; i++) {
      const round = dealRound()
      expect(round).toHaveLength(6)
      expect(round.filter((p) => p.machine)).toHaveLength(3)
      expect(new Set(round.map((p) => p.id)).size).toBe(6)
    }
  })

  it('serves unseen poems on a second go', () => {
    const first = dealRound()
    const second = dealRound(new Set(first.map((p) => p.id)))
    expect(second.filter((p) => first.includes(p))).toEqual([])
  })
})

describe('discoveries', () => {
  it('each has a valid answer and an https source', () => {
    for (const d of DISCOVERIES) {
      expect(d.options[d.answer], d.id).toBeDefined()
      expect(d.source.url.startsWith('https://'), d.id).toBe(true)
      expect(d.finePrint.length, d.id).toBeGreaterThan(20)
    }
  })
})

describe('music', () => {
  const check = (piece: Piece) => {
    const bars = piece.tracks[0].bars.length
    for (const track of piece.tracks) {
      expect(track.bars.length, `${piece.id} ${track.instrument}`).toBe(bars)
      track.bars.forEach((bar, i) => expect(parseBar(bar).beats, `${piece.id} ${track.instrument} bar ${i + 1}: ${bar}`).toBe(piece.beatsPerBar))
    }
    expect(notesOf(piece).length).toBeGreaterThan(50)
  }

  it('reads note names', () => {
    expect(toMidi('C4')).toBe(60)
    expect(toMidi('A4')).toBe(69)
    expect(toMidi('Bb3')).toBe(toMidi('A#3'))
    expect(() => toMidi('H2')).toThrow()
  })

  it.each(PIECES)('$title keeps every part in time', check)

  it('composes a different Endless Rain for each seed', () => {
    check(endlessRain(99))
    expect(endlessRain(1).tracks[0].bars).not.toEqual(endlessRain(2).tracks[0].bars)
    expect(endlessRain(5)).toEqual(endlessRain(5))
  })
})
