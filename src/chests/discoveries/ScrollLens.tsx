import { useState, type PointerEvent } from 'react'

// Decorative Greek (“I know that I know nothing”, “know thyself”, and so on), not the scroll's real text.
const LINES = ['ΓΝΩΘΙ ΣΕΑΥΤΟΝ', 'ΜΗΔΕΝ ΑΓΑΝ', 'ΠΑΝΤΑ ΡΕΙ', 'ΕΝ ΟΙΔΑ ΟΤΙ', 'ΟΥΔΕΝ ΟΙΔΑ', 'ΜΕΤΡΟΝ ΑΡΙΣΤΟΝ']

export default function ScrollLens() {
  const [lens, setLens] = useState({ x: 30, y: 35 })

  function move(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    setLens({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }

  return (
    <figure className="lens-figure">
      <div className="lens" style={{ ['--x' as string]: `${lens.x}%`, ['--y' as string]: `${lens.y}%` }} onPointerMove={move} onPointerDown={move}>
        <div className="ink" aria-hidden="true">
          {LINES.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <div className="ring" aria-hidden="true" />
      </div>
      <figcaption>Drag the lens. An illustration of the idea, not the real scroll or its words.</figcaption>
    </figure>
  )
}
