import { useEffect, useRef } from 'react'
import { notesOf, type Instrument, type Piece } from './score'

const COLOURS: Record<Instrument, string> = {
  bell: '#ffe08a',
  reed: '#ffa041',
  harp: '#41c3ff',
  pluck: '#41c3ff',
  pad: '#a283ff',
  horn: '#a283ff',
  bass: '#34d399',
  tuba: '#34d399',
  goose: '#ff6f93',
  kick: '#ffffff',
  snare: '#ffffff',
}

const AHEAD = 6 // seconds visible to the right of the playhead
const BEHIND = 2

export default function PianoRoll({ piece, position, playing }: { piece: Piece; position: () => number; playing: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const positionRef = useRef(position)
  positionRef.current = position

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const notes = notesOf(piece)
    const pitched = notes.filter((n) => n.instrument !== 'kick' && n.instrument !== 'snare')
    const low = Math.min(...pitched.map((n) => n.midi)) - 2
    const high = Math.max(...pitched.map((n) => n.midi)) + 2
    const beat = 60 / piece.bpm
    let frame = 0

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (canvas.width !== Math.round(w * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      // When stopped, show the opening bars as a still preview.
      const now = playing ? positionRef.current() : BEHIND
      const scale = w / (AHEAD + BEHIND)
      const x = (t: number) => (t - now + BEHIND) * scale

      for (const n of notes) {
        const from = n.beat * beat
        const to = from + n.length * beat
        if (from > now + AHEAD) break
        if (to < now - BEHIND) continue
        const active = playing && from <= now && now < to
        const drum = n.instrument === 'kick' || n.instrument === 'snare'
        const y = drum ? h - (n.instrument === 'kick' ? 6 : 13) : h - 20 - ((n.midi - low) / (high - low)) * (h - 28)
        ctx.globalAlpha = active ? 1 : from < now && playing ? 0.3 : 0.65
        ctx.fillStyle = COLOURS[n.instrument]
        ctx.shadowColor = COLOURS[n.instrument]
        ctx.shadowBlur = active ? 14 : 0
        ctx.beginPath()
        ctx.roundRect(x(from), y - 3, drum ? 4 : Math.max(4, (to - from) * scale - 2), drum ? 4 : 6, 3)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0
      if (playing) {
        ctx.fillStyle = 'rgba(255,255,255,0.6)'
        ctx.fillRect(x(now), 0, 1.5, h)
        frame = requestAnimationFrame(draw)
      }
    }
    draw()
    const observer = new ResizeObserver(() => !playing && draw())
    observer.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [piece, playing])

  return <canvas ref={ref} className="roll" aria-hidden="true" />
}
