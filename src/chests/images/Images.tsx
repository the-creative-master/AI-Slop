import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import ChestPage from '../../components/ChestPage'
import { copyText, img } from '../../lib/util'
import Compare from './Compare'
import { GALLERY } from './gallery'
import './images.css'

export default function Images() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <ChestPage id="images" lede="Nine pieces, each with the exact words that made it. Tap one to look closely.">
      <ul className="museum">
        {GALLERY.map((p, i) => (
          <li key={p.id}>
            <button type="button" className="frame" onClick={() => setOpen(i)} onPointerMove={tilt} onPointerLeave={untilt}>
              <img src={img(`${p.id}-sm`)} alt={p.alt} loading="lazy" width={640} height={640} />
              <span className="placard">
                <strong>{p.title}</strong>
                <em>{p.medium}</em>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Compare />

      {open !== null && <Lightbox index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </ChestPage>
  )
}

function tilt(e: PointerEvent<HTMLButtonElement>) {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`)
  el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`)
}

function untilt(e: PointerEvent<HTMLButtonElement>) {
  e.currentTarget.style.removeProperty('--rx')
  e.currentTarget.style.removeProperty('--ry')
}

function Lightbox({ index, onIndex, onClose }: { index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const piece = GALLERY[index]
  const [zoom, setZoom] = useState(false)
  const [copied, setCopied] = useState(false)

  const step = useCallback(
    (delta: number) => {
      setZoom(false)
      setCopied(false)
      onIndex((index + delta + GALLERY.length) % GALLERY.length)
    },
    [index, onIndex],
  )

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step])

  function pan(e: MouseEvent<HTMLButtonElement>) {
    if (!zoom) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--ox', `${((e.clientX - r.left) / r.width) * 100}%`)
    e.currentTarget.style.setProperty('--oy', `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <dialog ref={ref} className="lightbox" onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} aria-label={piece.title}>
      <div className="lightbox-inner">
        <button
          type="button"
          className={`zoomer${zoom ? ' zoomed' : ''}`}
          onClick={(e) => {
            setZoom(!zoom)
            pan(e)
          }}
          onMouseMove={pan}
          aria-label={zoom ? 'Zoom out' : 'Zoom in'}
        >
          <img src={img(piece.id)} alt={piece.alt} />
        </button>
        <div className="lightbox-info">
          <p className="medium">{piece.medium}</p>
          <h2>{piece.title}</h2>
          <p className="look">
            <strong>Look for:</strong> {piece.lookFor}
          </p>
          <div className="ticket">
            <span>The prompt</span>
            <p>{piece.prompt}</p>
            <button type="button" className="btn btn-small" onClick={async () => setCopied(await copyText(piece.prompt))}>
              {copied ? 'Copied ✓' : 'Copy prompt'}
            </button>
          </div>
          <div className="lightbox-nav">
            <button type="button" className="btn" onClick={() => step(-1)} aria-label="Previous piece">
              ←
            </button>
            <button type="button" className="btn" onClick={() => step(1)} aria-label="Next piece">
              →
            </button>
            <button type="button" className="btn btn-gold" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
