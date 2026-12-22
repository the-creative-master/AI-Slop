import { describe, expect, it } from 'vitest'
import { isSolved, nearestSolution, parseLevel, solve, trace } from '../src/chests/games/beam'
import { LEVELS } from '../src/chests/games/levels'
import { createGame, HEIGHT, launch, LAUNCH_SPEED, step, type Game } from '../src/chests/games/orbit'

describe('moonbeam', () => {
  it('reflects off both kinds of mirror', () => {
    const down = parseLevel(['>.\\', '...', '..o'])
    expect(trace(down, down.initial).lit).toEqual([true])
    expect(trace(down, [false]).lit).toEqual([false])
  })

  it('splits a beam through a crystal', () => {
    const level = parseLevel(['..o', '>Bo', '.o.'])
    expect(trace(level, level.initial).lit.filter(Boolean)).toHaveLength(2)
  })

  it('stops at rocks and does not spin forever in a loop', () => {
    const rock = parseLevel(['>#o'])
    expect(trace(rock, []).lit).toEqual([false])
    const loop = parseLevel(['./.\\', '>S..', '....', '.\\./'])
    expect(() => trace(loop, loop.initial)).not.toThrow()
  })

  it.each(LEVELS)('level "$name" starts unsolved and has exactly one solution', ({ rows }) => {
    const level = parseLevel(rows)
    expect(isSolved(level, level.initial)).toBe(false)
    const solutions = solve(level)
    expect(solutions).toHaveLength(1)
    expect(nearestSolution(level, level.initial)).toEqual(solutions[0])
  })
})

const seeded = (seed = 1) => () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}

const run = (game: Game, seconds: number, random = seeded()) => {
  for (let t = 0; t < seconds && !game.over; t += 1 / 120) step(game, 1 / 120, random)
}

describe('orbit hopper', () => {
  it('keeps the ship on its orbit and launches along the tangent', () => {
    const game = createGame(seeded())
    run(game, 0.7)
    const planet = game.planets[0]
    const { x, y } = game.ship
    expect(Math.hypot(x - planet.x, y - planet.y)).toBeCloseTo(planet.orbit, 5)
    launch(game)
    const radial = (x - planet.x) * game.ship.vx + (y - planet.y) * game.ship.vy
    expect(radial).toBeCloseTo(0, 5)
    expect(Math.hypot(game.ship.vx, game.ship.vy)).toBeCloseTo(LAUNCH_SPEED, 5)
  })

  it('captures a ship aimed at the next planet and scores it once', () => {
    const game = createGame(seeded())
    const next = game.planets[1]
    const { ship } = game
    launch(game)
    const dx = next.x - ship.x
    const dy = next.y - ship.y
    ship.vx = (dx / Math.hypot(dx, dy)) * LAUNCH_SPEED
    ship.vy = (dy / Math.hypot(dx, dy)) * LAUNCH_SPEED
    game.rocks = []
    run(game, 1.5)
    expect(ship.planet).toBe(next.id)
    expect(game.score).toBe(1)
    run(game, 0.5)
    expect(game.score).toBe(1)
  })

  it('waits for the first launch, then drowns anyone who dawdles', () => {
    const idle = createGame(seeded())
    run(idle, 60)
    expect(idle.over).toBeNull()

    const game = createGame(seeded())
    game.started = true
    run(game, 60)
    expect(game.over).toBe('tide')
  })

  it('every next planet can be reached by timing the launch', () => {
    // Try release moments around a full orbit until one of them is captured.
    for (let seed = 1; seed <= 25; seed++) {
      let reached = false
      for (let wait = 0; wait < 2.4 && !reached; wait += 1 / 60) {
        const game = createGame(seeded(seed))
        game.rocks = []
        run(game, wait)
        launch(game)
        run(game, 1.6)
        reached = game.score === 1
      }
      expect(reached, `seed ${seed}`).toBe(true)
    }
  })

  it('keeps making planets above the camera', () => {
    const game = createGame(seeded())
    game.camY = -5000
    game.ship.planet = null
    game.ship.y = -5000 + HEIGHT / 2
    step(game, 1 / 60, seeded())
    expect(game.planets[game.planets.length - 1].y).toBeLessThan(game.camY)
  })
})
