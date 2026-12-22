// Pure simulation for Orbit Hopper. World units; y grows downwards, so climbing means smaller y.

export const WIDTH = 360
export const HEIGHT = 560
export const ORBIT_SPEED = 150
export const LAUNCH_SPEED = 340
const MAX_FLIGHT = 3

export interface Planet {
  id: number
  x: number
  y: number
  orbit: number
  hue: number
  ring: boolean
  drift: number
  visited: boolean
}

export interface Rock {
  x: number
  y: number
  r: number
  vx: number
}

export interface Star {
  x: number
  y: number
}

export type Cause = 'tide' | 'lost' | 'rock'

export interface Game {
  planets: Planet[]
  rocks: Rock[]
  stars: Star[]
  ship: {
    x: number
    y: number
    vx: number
    vy: number
    /** Planet being orbited, or null while flying. */
    planet: number | null
    angle: number
    spin: 1 | -1
    flight: number
    /** Planet just departed; it cannot recapture until the ship has cleared it. */
    departed: number | null
  }
  camY: number
  /** Surface of the slop: everything below is drowned. */
  tide: number
  score: number
  collected: number
  started: boolean
  over: Cause | null
  nextId: number
}

export const tideSpeed = (score: number) => Math.min(13 + score * 1.5, 46)

function place(game: Game, random: () => number) {
  const prev = game.planets[game.planets.length - 1]
  const id = game.nextId++
  const y = prev.y - (140 + random() * 60)
  let x = 60 + random() * (WIDTH - 120)
  if (Math.abs(x - prev.x) < 60) x = WIDTH - x
  const orbit = Math.max(34, 56 - id * 1.1)
  game.planets.push({
    id,
    x,
    y,
    orbit,
    hue: Math.floor(random() * 360),
    ring: random() < 0.3,
    drift: id > 12 && random() < 0.35 ? (random() < 0.5 ? -26 : 26) : 0,
    visited: false,
  })
  const middle = (prev.y + y) / 2
  game.stars.push({ x: 40 + random() * (WIDTH - 80), y: middle + (random() - 0.5) * 40 })
  if (id > 7 && random() < 0.45) {
    game.rocks.push({ x: random() * WIDTH, y: middle, r: 10, vx: (random() < 0.5 ? -1 : 1) * (26 + random() * 34) })
  }
}

export function createGame(random: () => number = Math.random): Game {
  const first: Planet = { id: 0, x: WIDTH / 2, y: 430, orbit: 56, hue: 205, ring: true, drift: 0, visited: true }
  const game: Game = {
    planets: [first],
    rocks: [],
    stars: [],
    ship: { x: first.x, y: first.y + first.orbit, vx: 0, vy: 0, planet: 0, angle: Math.PI / 2, spin: 1, flight: 0, departed: null },
    camY: 0,
    tide: HEIGHT + 60,
    score: 0,
    collected: 0,
    started: false,
    over: null,
    nextId: 1,
  }
  while (game.planets[game.planets.length - 1].y > -HEIGHT) place(game, random)
  return game
}

/** Leave orbit along the tangent. */
export function launch(game: Game) {
  const ship = game.ship
  if (game.over || ship.planet === null) return
  ship.vx = -Math.sin(ship.angle) * ship.spin * LAUNCH_SPEED
  ship.vy = Math.cos(ship.angle) * ship.spin * LAUNCH_SPEED
  ship.departed = ship.planet
  ship.planet = null
  ship.flight = 0
  game.started = true
}

export function step(game: Game, dt: number, random: () => number = Math.random) {
  if (game.over) return
  const ship = game.ship

  for (const p of game.planets) {
    if (!p.drift) continue
    p.x += p.drift * dt
    if (p.x < 60 || p.x > WIDTH - 60) {
      p.drift = -p.drift
      p.x = Math.min(WIDTH - 60, Math.max(60, p.x))
    }
  }
  for (const r of game.rocks) {
    r.x += r.vx * dt
    if (r.x < -r.r) r.x = WIDTH + r.r
    if (r.x > WIDTH + r.r) r.x = -r.r
  }

  if (ship.planet !== null) {
    const p = game.planets.find((q) => q.id === ship.planet)!
    ship.angle += ship.spin * (ORBIT_SPEED / p.orbit) * dt
    ship.x = p.x + Math.cos(ship.angle) * p.orbit
    ship.y = p.y + Math.sin(ship.angle) * p.orbit
  } else {
    ship.x += ship.vx * dt
    ship.y += ship.vy * dt
    ship.flight += dt
    if ((ship.x < 6 && ship.vx < 0) || (ship.x > WIDTH - 6 && ship.vx > 0)) ship.vx = -ship.vx

    for (const p of game.planets) {
      const dx = ship.x - p.x
      const dy = ship.y - p.y
      const distance = Math.hypot(dx, dy)
      if (p.id === ship.departed) {
        if (distance > p.orbit * 1.25) ship.departed = null
        continue
      }
      if (distance > p.orbit) continue
      ship.planet = p.id
      ship.angle = Math.atan2(dy, dx)
      // Keep turning the same way the ship was already curving around the planet.
      ship.spin = dx * ship.vy - dy * ship.vx >= 0 ? 1 : -1
      ship.departed = null
      if (!p.visited) {
        p.visited = true
        game.score++
      }
      break
    }
    if (ship.planet === null && (ship.flight > MAX_FLIGHT || ship.y > game.camY + HEIGHT + 30)) game.over = 'lost'
  }

  if (game.rocks.some((r) => Math.hypot(r.x - ship.x, r.y - ship.y) < r.r + 5)) game.over = 'rock'

  game.stars = game.stars.filter((s) => {
    if (Math.hypot(s.x - ship.x, s.y - ship.y) > 16) return true
    game.collected++
    return false
  })

  const anchor = game.planets.find((p) => p.id === ship.planet)
  if (game.started) {
    game.tide -= tideSpeed(game.score) * dt
    // The slop never falls far behind, so there is always a reason to move.
    if (anchor) game.tide = Math.min(game.tide, anchor.y + 300)
    if (ship.y > game.tide) game.over = 'tide'
  }

  const target = anchor ? anchor.y - HEIGHT * 0.66 : Math.min(game.camY, ship.y - HEIGHT * 0.4)
  game.camY += (target - game.camY) * Math.min(1, dt * 4)

  const floor = game.camY + HEIGHT + 220
  const highest = game.planets[game.planets.length - 1] // always kept: new planets are placed from it
  game.planets = game.planets.filter((p) => p.y < floor || p === highest || p.id === ship.planet)
  game.rocks = game.rocks.filter((r) => r.y < floor)
  game.stars = game.stars.filter((s) => s.y < floor)
  while (game.planets[game.planets.length - 1].y > game.camY - 260) place(game, random)
}
