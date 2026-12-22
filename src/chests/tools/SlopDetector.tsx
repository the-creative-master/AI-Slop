import { useMemo, useState } from 'react'
import { copyText } from '../../lib/util'
import { EXAMPLE, findSlop, label, score, tidy } from './slop'

export default function SlopDetector() {
  const [text, setText] = useState('')
  const [copied, setCopied] = useState(false)
  const findings = useMemo(() => findSlop(text), [text])
  const level = score(text)
  const tidied = useMemo(() => tidy(text), [text])

  function marked() {
    const parts = []
    let cursor = 0
    findings.forEach((f, i) => {
      parts.push(text.slice(cursor, f.start))
      parts.push(
        <mark key={i} title={f.tip}>
          {f.phrase}
        </mark>,
      )
      cursor = f.end
    })
    parts.push(text.slice(cursor))
    return parts
  }

  return (
    <section className="tool">
      <h2>Slop Detector</h2>
      <p className="tool-help">
        Paste anything you’ve written. It highlights filler and suggests plain words. It can’t tell who wrote it, and nothing here
        leaves your device.
      </p>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          setCopied(false)
        }}
        rows={6}
        placeholder="Paste your text here…"
        aria-label="Text to check"
      />
      <div className="tool-row">
        <button type="button" className="btn btn-small" onClick={() => setText(EXAMPLE)}>
          Try a sloppy example
        </button>
        {text && (
          <button type="button" className="btn btn-small" onClick={() => setText('')}>
            Clear
          </button>
        )}
      </div>

      {text.trim() && (
        <div className="slop-result" aria-live="polite">
          <div className="gauge">
            <div className="gauge-fill" style={{ width: `${level}%` }} />
          </div>
          <p className="gauge-label">
            <b>{label(level)}</b> · {findings.length} thing{findings.length === 1 ? '' : 's'} flagged
          </p>
          <p className="marked">{marked()}</p>
          {findings.length > 0 && (
            <>
              <ul className="findings">
                {findings.map((f, i) => (
                  <li key={i}>
                    <span className="bad">{f.phrase.trim()}</span>
                    {f.replacement !== null && <span className="good">{f.replacement.trim() || '(cut it)'}</span>}
                    <small>{f.tip}</small>
                  </li>
                ))}
              </ul>
              {tidied !== text && (
                <div className="tidied">
                  <h3>A plainer version</h3>
                  <p>{tidied}</p>
                  <button type="button" className="btn btn-small btn-gold" onClick={async () => setCopied(await copyText(tidied))}>
                    {copied ? 'Copied ✓' : 'Copy it'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  )
}
