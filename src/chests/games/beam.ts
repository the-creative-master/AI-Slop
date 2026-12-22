// Pure logic for Moonbeam. No imports, so the level generator can run it directly with Node.

export type Dir = 0 | 1 | 2 | 3 // right, down, left, up
const DX = [1, 0, -1, 0]
const DY = [0, 1, 0, -1]

export interface Piece {
  x: number
  y: number
  kind: 'mirror' | 'splitter'
}

export interface Level {
  width: number
  height: number
  source: { x: number; y: number; dir: Dir }
  rocks: { x: number; y: number }[]
  lanterns: { x: number; y: number }[]
  pieces: Piece[]
  /** Starting orientation of each piece: false is "/", true is "\". */
  initial: boolean[]
}

/** Segment endpoints in cell units, so the centre of cell (0, 0) is (0.5, 0.5). */
export type Segment = [number, number, number, number]

export interface Trace {
  segments: Segment[]
  lit: boolean[]
}

// Legend: . empty  # rock  o lantern  / \ mirrors  S B splitters ("/" and "\")  > v < ^ moon
export function parseLevel(rows: string[]): Level {
  const level: Level = {
    width: rows[0].length,
    height: rows.length,
    source: { x: 0, y: 0, dir: 0 },
    rocks: [],
    lanterns: [],
    pieces: [],
    initial: [],
  }
  let sources = 0
  rows.forEach((row, y) => {
    if (row.length !== level.width) throw new Error(`Row ${y} has the wrong length`)
    ;[...row].forEach((char, x) => {
      const dir = '>v<^'.indexOf(char)
      if (dir >= 0) {
        level.source = { x, y, dir: dir as Dir }
        sources++
      } else if (char === '#') level.rocks.push({ x, y })
      else if (char === 'o') level.lanterns.push({ x, y })
      else if ('/\\SB'.includes(char)) {
        level.pieces.push({ x, y, kind: char === 'S' || char === 'B' ? 'splitter' : 'mirror' })
        level.initial.push(char === '\\' || char === 'B')
      } else if (char !== '.') throw new Error(`Unknown level character "${char}"`)
    })
  })
  if (sources !== 1) throw new Error('A level needs exactly one moon')
  return level
}

const reflect = (dir: Dir, backslash: boolean) => (backslash ? dir ^ 1 : 3 - dir) as Dir

export function trace(level: Level, flipped: boolean[]): Trace {
  const { width, height, source } = level
  // -1 empty, -2 solid, >= 0 index of a piece
  const cells = new Array<number>(width * height).fill(-1)
  const lanternAt = new Array<number>(width * height).fill(-1)
  level.rocks.forEach((r) => (cells[r.y * width + r.x] = -2))
  cells[source.y * width + source.x] = -2
  level.pieces.forEach((p, i) => (cells[p.y * width + p.x] = i))
  level.lanterns.forEach((l, i) => (lanternAt[l.y * width + l.x] = i))

  const segments: Segment[] = []
  const lit = level.lanterns.map(() => false)
  const seen = new Set<number>()
  const queue: [number, number, Dir][] = [[source.x, source.y, source.dir]]

  while (queue.length) {
    const [x, y, dir] = queue.pop()!
    const nx = x + DX[dir]
    const ny = y + DY[dir]
    const blocked = nx < 0 || ny < 0 || nx >= width || ny >= height || cells[ny * width + nx] === -2
    if (blocked) {
      segments.push([x + 0.5, y + 0.5, x + 0.5 + DX[dir] / 2, y + 0.5 + DY[dir] / 2])
      continue
    }
    const at = ny * width + nx
    const key = at * 4 + dir
    if (seen.has(key)) continue // this stretch is already lit, possibly a loop
    seen.add(key)
    segments.push([x + 0.5, y + 0.5, nx + 0.5, ny + 0.5])
    if (lanternAt[at] >= 0) lit[lanternAt[at]] = true

    const piece = cells[at]
    if (piece < 0) queue.push([nx, ny, dir])
    else {
      queue.push([nx, ny, reflect(dir, flipped[piece])])
      if (level.pieces[piece].kind === 'splitter') queue.push([nx, ny, dir])
    }
  }
  return { segments, lit }
}

export const isSolved = (level: Level, flipped: boolean[]) => trace(level, flipped).lit.every(Boolean)

/** Every orientation set that lights all lanterns. Levels are small enough to try them all. */
export function solve(level: Level): boolean[][] {
  const n = level.pieces.length
  const solutions: boolean[][] = []
  for (let mask = 0; mask < 1 << n; mask++) {
    const flipped = level.pieces.map((_, i) => Boolean(mask & (1 << i)))
    if (isSolved(level, flipped)) solutions.push(flipped)
  }
  return solutions
}

/** The solution reachable with the fewest turns from where the player is now. */
export function nearestSolution(level: Level, flipped: boolean[]): boolean[] | null {
  const distance = (s: boolean[]) => s.reduce((sum, v, i) => sum + (v === flipped[i] ? 0 : 1), 0)
  return solve(level).sort((a, b) => distance(a) - distance(b))[0] ?? null
}
