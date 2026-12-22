import { useEffect, useRef, useState } from 'react'
import { load, save } from '../../lib/storage'
import { createGame, HEIGHT, launch, step, WIDTH, type Cause, type Game } from './orbit'

const KEY = 'ai-slop:orbit-best'

const CAUSES: Record<Cause, string> = {
  tide: 'The slop got you.',
  lost: 'Lost in space.',
  rock: 'Bonk. Space rock.',
}

interface Over {
  cause: Cause
  score: number
  stars: number
  record: boolean
}

export default function OrbitHopper() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pressRef = useRef<() => void>(() => {})
  const restartRef = useRef<() => void>(() => {})
  const [over, setOver] = useState<Over | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let game = createGame()
    let best = Number(load(KEY)) || 0
    let trail: { x: number; y: number; age: number }[] = []
    let overAt = 0
    let reported = false
    let frame = 0
    let last = performance.now()

    const restart = () => {
      game = createGame()
      trail = []
      reported = false
      setOver(null)
    }
    restartRef.current = restart
    pressRef.current = () => {
      if (!game.over) launch(game)
      else if (performance.now() - overAt > 600) restart()
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientWidth * (HEIGHT / WIDTH) * dpr
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()

    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' && e.code !== 'ArrowUp') return
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      e.preventDefault()
      if (!e.repeat) pressRef.current()
    }
    window.addEventListener('keydown', onKey)

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now
      step(game, dt / 2)
      step(game, dt / 2)

      if (!game.over) {
        trail.push({ x: game.ship.x, y: game.ship.y, age: 0 })
      }
      trail.forEach((t) => (t.age += dt))
      trail = trail.filter((t) => t.age < 0.5)

      if (game.over && !reported) {
        reported = true
        overAt = now
        const record = game.score > best
        if (record) {
          best = game.score
          save(KEY, best)
        }
        setOver({ cause: game.over, score: game.score, stars: game.collected, record })
      }

      draw(ctx, canvas.width / WIDTH, game, trail, now / 1000, best)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div className="orbit">
      <h2>Orbit Hopper</h2>
      <p className="game-help">Tap (or press space) to let go of a planet and catch the next one. Stay ahead of the rising slop.</p>
      <div className="orbit-stage">
        <canvas
          ref={canvasRef}
          aria-label="Orbit Hopper game. Press space to launch."
          onPointerDown={(e) => {
            e.preventDefault()
            pressRef.current()
          }}
        />
        {over && (
          <div className="orbit-over" role="status">
            <p className="cause">{CAUSES[over.cause]}</p>
            <p>
              <b>{over.score}</b> planet{over.score === 1 ? '' : 's'} · <b>{over.stars}</b> star{over.stars === 1 ? '' : 's'}
            </p>
            {over.record && <p className="record">New best!</p>}
            <button type="button" className="btn btn-gold" onClick={() => restartRef.current()}>
              Fly again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function draw(
  ctx: CanvasRenderingContext2D,
  scale: number,
  game: Game,
  trail: { x: number; y: number; age: number }[],
  time: number,
  best: number,
) {
  const { camY, ship } = game
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  const sky = ctx.createLinearGradient(0, 0, 0, HEIGHT)
  sky.addColorStop(0, '#0b0820')
  sky.addColorStop(1, '#1d1547')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  // Two layers of stars, drifting at different depths.
  for (let i = 0; i < 90; i++) {
    const depth = i % 3 === 0 ? 0.35 : 0.15
    const x = (i * 137.5) % WIDTH
    const y = (((i * 89.3 - camY * depth) % HEIGHT) + HEIGHT) % HEIGHT
    ctx.globalAlpha = 0.35 + 0.35 * Math.sin(time * 2 + i)
    ctx.fillStyle = '#fff'
    ctx.fillRect(x, y, depth > 0.2 ? 2 : 1, depth > 0.2 ? 2 : 1)
  }
  ctx.globalAlpha = 1
  ctx.save()
  ctx.translate(0, -camY)

  for (const p of game.planets) {
    const here = ship.planet === p.id
    const radius = p.orbit * 0.46
    ctx.setLineDash([3, 6])
    ctx.lineWidth = here ? 2 : 1
    ctx.strokeStyle = here ? 'rgba(255,255,255,0.75)' : `hsla(${p.hue}, 90%, 75%, ${p.visited ? 0.2 : 0.55})`
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.orbit, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])

    const body = ctx.createRadialGradient(p.x - radius * 0.4, p.y - radius * 0.4, 1, p.x, p.y, radius)
    body.addColorStop(0, `hsl(${p.hue}, 90%, 80%)`)
    body.addColorStop(1, `hsl(${p.hue}, 60%, ${p.visited ? 28 : 45}%)`)
    ctx.fillStyle = body
    ctx.beginPath()
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
    ctx.fill()
    if (p.ring) {
      ctx.strokeStyle = `hsla(${(p.hue + 40) % 360}, 90%, 80%, 0.8)`
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.ellipse(p.x, p.y, radius * 1.6, radius * 0.45, -0.35, 0, Math.PI * 2)
      ctx.stroke()
    }
  }

  ctx.fillStyle = '#ffd86b'
  for (const s of game.stars) {
    const pulse = 1 + 0.15 * Math.sin(time * 5 + s.x)
    ctx.beginPath()
    for (let i = 0; i < 10; i++) {
      const r = (i % 2 ? 2.8 : 6.5) * pulse
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2
      ctx.lineTo(s.x + Math.cos(a) * r, s.y + Math.sin(a) * r)
    }
    ctx.fill()
  }

  ctx.fillStyle = '#8d86a8'
  for (const r of game.rocks) {
    ctx.beginPath()
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + time * (r.vx > 0 ? 1.2 : -1.2)
      const d = r.r * (i % 2 ? 0.75 : 1.1)
      ctx.lineTo(r.x + Math.cos(a) * d, r.y + Math.sin(a) * d)
    }
    ctx.fill()
  }

  for (const t of trail) {
    ctx.fillStyle = `rgba(255, 180, 90, ${0.55 * (1 - t.age / 0.5)})`
    ctx.beginPath()
    ctx.arc(t.x, t.y, 4 * (1 - t.age / 0.5), 0, Math.PI * 2)
    ctx.fill()
  }

  // Aim line for the first few hops, while the player learns the trick.
  if (!game.over && ship.planet !== null && game.score < 3) {
    ctx.setLineDash([2, 7])
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(ship.x, ship.y)
    ctx.lineTo(ship.x - Math.sin(ship.angle) * ship.spin * 120, ship.y + Math.cos(ship.angle) * ship.spin * 120)
    ctx.stroke()
    ctx.setLineDash([])
  }

  const heading =
    ship.planet !== null ? Math.atan2(Math.cos(ship.angle) * ship.spin, -Math.sin(ship.angle) * ship.spin) : Math.atan2(ship.vy, ship.vx)
  ctx.save()
  ctx.translate(ship.x, ship.y)
  ctx.rotate(heading)
  ctx.fillStyle = '#ff9d3c'
  ctx.beginPath()
  ctx.moveTo(-7, -3)
  ctx.lineTo(-13 - Math.random() * 4, 0)
  ctx.lineTo(-7, 3)
  ctx.fill()
  ctx.fillStyle = '#f4f0ff'
  ctx.beginPath()
  ctx.moveTo(10, 0)
  ctx.quadraticCurveTo(2, -8, -7, -6)
  ctx.lineTo(-7, 6)
  ctx.quadraticCurveTo(2, 8, 10, 0)
  ctx.fill()
  ctx.fillStyle = '#41c3ff'
  ctx.beginPath()
  ctx.arc(1, 0, 2.6, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // The rising slop.
  const surface = (x: number) => game.tide + Math.sin(x / 28 + time * 2.4) * 5 + Math.sin(x / 11 - time * 3) * 2
  ctx.fillStyle = 'rgba(132, 196, 36, 0.88)'
  ctx.beginPath()
  ctx.moveTo(0, camY + HEIGHT + 40)
  for (let x = 0; x <= WIDTH; x += 6) ctx.lineTo(x, surface(x))
  ctx.lineTo(WIDTH, camY + HEIGHT + 40)
  ctx.fill()
  ctx.strokeStyle = '#d4ff6b'
  ctx.lineWidth = 3
  ctx.beginPath()
  for (let x = 0; x <= WIDTH; x += 6) ctx.lineTo(x, surface(x))
  ctx.stroke()
  ctx.restore()

  ctx.fillStyle = '#fff'
  ctx.font = '700 34px "Space Mono", monospace'
  ctx.textAlign = 'left'
  ctx.fillText(String(game.score), 16, 44)
  ctx.font = '400 13px "Space Mono", monospace'
  ctx.fillStyle = '#bbb3dc'
  ctx.textAlign = 'right'
  ctx.fillText(`★ ${game.collected}   best ${best}`, WIDTH - 14, 28)
  if (!game.started) {
    ctx.textAlign = 'center'
    ctx.fillStyle = '#fff'
    ctx.font = '700 17px "Space Mono", monospace'
    ctx.fillText('Tap to launch', WIDTH / 2, HEIGHT - 34)
  }
}
