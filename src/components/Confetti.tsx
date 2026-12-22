import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/util'

const COLORS = ['#ffcc5c', '#a283ff', '#ff6f93', '#34d399', '#41c3ff', '#ffffff']

export default function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || prefersReducedMotion()) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
    }
    resize()
    window.addEventListener('resize', resize)

    const pieces = Array.from({ length: 160 }, () => ({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 60,
      vy: 80 + Math.random() * 140,
      size: 5 + Math.random() * 7,
      spin: Math.random() * Math.PI,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }))

    let frame = 0
    let last = performance.now()
    const started = last
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      let visible = 0
      for (const p of pieces) {
        p.x += (p.vx + Math.sin(now / 500 + p.spin) * 30) * dt
        p.y += p.vy * dt
        p.spin += dt * 4
        // Keep refilling for a few seconds, then let the last pieces fall away.
        if (p.y > window.innerHeight + 20) {
          if (now - started < 5000) p.y = -20
          else continue
        }
        visible++
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.spin)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, (p.size / 2) * Math.abs(Math.cos(p.spin)) + 1)
        ctx.restore()
      }
      if (visible) frame = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 50 }} />
}
