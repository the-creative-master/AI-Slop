import { useEffect, useRef, useState } from 'react'
import ChestArt from '../components/ChestArt'
import { CHESTS, type ChestId } from '../lib/chests'
import { allOpened, resetProgress, useProgress } from '../lib/progress'
import { navigate } from '../lib/router'
import { prefersReducedMotion } from '../lib/util'
import './vault.css'

export default function Vault() {
  const progress = useProgress()
  const [opening, setOpening] = useState<ChestId | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const opened = progress.visited.length
  const complete = allOpened(progress)
  const slop = Math.round(((CHESTS.length - opened) / CHESTS.length) * 100)

  useEffect(() => {
    document.title = 'The Vault · AI Slop'
    return () => window.clearTimeout(timer.current)
  }, [])

  // The first time every chest is open, give the slop a moment to drain, then reveal.
  useEffect(() => {
    if (!complete || progress.seenFinale) return
    const t = window.setTimeout(() => navigate('/finale'), prefersReducedMotion() ? 600 : 3200)
    return () => window.clearTimeout(t)
  }, [complete, progress.seenFinale])

  function open(id: ChestId) {
    if (opening) return
    setOpening(id)
    timer.current = window.setTimeout(() => navigate(`/chest/${id}`), prefersReducedMotion() ? 0 : 750)
  }

  return (
    <div className={`vault${complete ? ' is-clean' : ''}`}>
      <div className="vault-stars" aria-hidden="true" />

      <header className="vault-head">
        <a href="#/" className="vault-logo">
          AI SLOP
        </a>
        <h1>{complete ? 'All six are open.' : opened === 0 ? 'Six chests were buried under the slop.' : 'Keep digging.'}</h1>
        <p>
          {complete
            ? 'Look. The slop is gone.'
            : opened === 0
              ? 'Open every one. Then decide what you think.'
              : `${CHESTS.length - opened} still buried.`}
        </p>
        <div className="vault-count" aria-label={`${opened} of ${CHESTS.length} chests opened`}>
          <b>
            {opened}/{CHESTS.length}
          </b>{' '}
          opened · slop level {slop}%
        </div>
      </header>

      <ul className="chest-grid">
        {CHESTS.map((c) => {
          const visited = progress.visited.includes(c.id)
          return (
            <li key={c.id}>
              <button
                type="button"
                className={`chest-button${visited ? ' visited' : ''}`}
                style={{ ['--c' as string]: c.color }}
                onClick={() => open(c.id)}
              >
                <ChestArt id={c.id} color={c.color} open={visited || opening === c.id} slimed={!visited && opening !== c.id} />
                <span className="chest-name">{c.name}</span>
                <span className="chest-tag">{c.tagline}</span>
                <span className="chest-state">{visited ? '✓ Opened' : 'Open the chest'}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="vault-actions">
        {complete && (
          <a className="btn btn-gold" href="#/finale">
            See what it means →
          </a>
        )}
        {opened > 0 && (
          <button type="button" className="btn btn-small" onClick={resetProgress}>
            Bury them again
          </button>
        )}
      </div>

      <div className="swamp" style={{ height: `${(slop / 100) * 46}vh` }} aria-hidden="true">
        <Wave className="wave wave-back" />
        <Wave className="wave wave-front" />
      </div>
      {opening && <div className="flash" aria-hidden="true" />}
    </div>
  )
}

function Wave({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 1600 100" preserveAspectRatio="none">
      <path d="M0 40 C 100 10, 200 10, 300 40 S 500 70, 600 40 S 800 10, 900 40 S 1100 70, 1200 40 S 1400 10, 1600 40 V100 H0 Z" />
    </svg>
  )
}
