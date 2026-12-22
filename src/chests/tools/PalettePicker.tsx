import { useEffect, useRef, useState, type DragEvent } from 'react'
import { copyText, img } from '../../lib/util'
import { inkFor, palette, type Swatch } from './palette'

const SAMPLES = ['capybara', 'octopus', 'mars', 'jazz', 'whale']

export default function PalettePicker() {
  const [source, setSource] = useState(img('mars-sm'))
  const [swatches, setSwatches] = useState<Swatch[]>([])
  const [copied, setCopied] = useState('')
  const [error, setError] = useState('')
  const objectUrl = useRef<string | null>(null)

  useEffect(
    () => () => {
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
    },
    [],
  )

  useEffect(() => {
    let cancelled = false
    const image = new Image()
    image.onload = () => {
      if (cancelled) return
      const scale = 96 / Math.max(image.width, image.height)
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(image.width * scale))
      canvas.height = Math.max(1, Math.round(image.height * scale))
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
      setSwatches(palette(ctx.getImageData(0, 0, canvas.width, canvas.height).data))
    }
    image.onerror = () => {
      if (!cancelled) setError('That file couldn’t be read as a picture.')
    }
    image.src = source
    return () => {
      cancelled = true
    }
  }, [source])

  function show(next: string) {
    setSource(next)
    setError('')
    setCopied('')
  }

  function takeFile(file: File | undefined) {
    if (!file) return
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
    objectUrl.current = URL.createObjectURL(file)
    show(objectUrl.current)
  }

  function onDrop(e: DragEvent) {
    e.preventDefault()
    takeFile(e.dataTransfer.files[0])
  }

  async function copy(value: string, what: string) {
    if (await copyText(value)) setCopied(what)
  }

  return (
    <section className="tool">
      <h2>Palette Picker</h2>
      <p className="tool-help">Drop in a photo and get its five main colours. The picture never leaves your device.</p>

      <label className="drop" onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
        <img src={source} alt="The picture being sampled" />
        <span>Tap to choose a photo, or drop one here</span>
        <input type="file" accept="image/*" className="visually-hidden" onChange={(e) => takeFile(e.target.files?.[0])} />
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <div className="samples" aria-label="Or try one of these">
        {SAMPLES.map((s) => (
          <button key={s} type="button" onClick={() => show(img(`${s}-sm`))} aria-label={`Sample: ${s}`}>
            <img src={img(`${s}-sm`)} alt="" loading="lazy" />
          </button>
        ))}
      </div>

      <div className="swatches">
        {swatches.map((s) => (
          <button key={s.hex} type="button" style={{ background: s.hex, color: inkFor(s.hex) }} onClick={() => copy(s.hex, s.hex)}>
            <b>{copied === s.hex ? 'Copied ✓' : s.hex}</b>
            <small>{Math.round(s.share * 100)}%</small>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="btn btn-small"
        disabled={!swatches.length}
        onClick={() => copy(swatches.map((s, i) => `--color-${i + 1}: ${s.hex};`).join('\n'), 'css')}
      >
        {copied === 'css' ? 'Copied ✓' : 'Copy all as CSS'}
      </button>
    </section>
  )
}
