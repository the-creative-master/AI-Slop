import { useEffect, useMemo, useRef, useState } from 'react'
import ChestPage from '../../components/ChestPage'
import { play, type Player } from './engine'
import PianoRoll from './PianoRoll'
import { endlessRain, PIECES, seconds, type Piece } from './score'
import './music.css'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export default function Music() {
  const [piece, setPiece] = useState<Piece>(PIECES[0])
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [failed, setFailed] = useState(false)
  const player = useRef<Player | null>(null)
  const length = useMemo(() => seconds(piece), [piece])

  useEffect(() => () => player.current?.stop(), [])

  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => setTime(player.current?.position() ?? 0), 250)
    return () => window.clearInterval(t)
  }, [playing])

  function stop() {
    player.current?.stop()
    player.current = null
    setPlaying(false)
    setTime(0)
  }

  function start(chosen: Piece) {
    stop()
    // A fresh seed each time: Endless Rain is composed on the spot.
    const next = chosen.endless ? endlessRain(Date.now()) : chosen
    setPiece(next)
    try {
      player.current = play(next, () => {
        // Endless Rain is rule-written, so when one run ends we compose another.
        if (chosen.endless) start(chosen)
        else {
          setPlaying(false)
          setTime(0)
        }
      })
      setPlaying(true)
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }

  return (
    <ChestPage id="music" lede="Four original pieces written by AI. No recordings and no voices: your browser performs every note as you listen.">
      <div className="music">
        <div className="deck">
          <PianoRoll piece={piece} position={() => player.current?.position() ?? 0} playing={playing} />
          <div className="deck-info">
            <strong>{piece.title}</strong>
            <span>{piece.endless ? `${clock(time)} · ∞` : `${clock(Math.min(time, length))} / ${clock(length)}`}</span>
          </div>
          <div className="deck-bar">
            <div style={{ width: piece.endless ? '100%' : `${Math.min(100, (time / length) * 100)}%` }} />
          </div>
        </div>

        {failed && (
          <p className="error" role="alert">
            This browser wouldn’t start audio.
          </p>
        )}

        <ul className="tracks">
          {PIECES.map((p) => {
            const active = playing && piece.id === p.id
            return (
              <li key={p.id} className={active ? 'active' : ''}>
                <button type="button" className="play" onClick={() => (active ? stop() : start(p))} aria-label={`${active ? 'Stop' : 'Play'} ${p.title}`}>
                  {active ? '■' : '▶'}
                </button>
                <div>
                  <h2>{p.title}</h2>
                  <p className="mood">
                    {p.mood} · {p.endless ? 'endless' : clock(seconds(p))}
                  </p>
                  <p>{p.about}</p>
                </div>
              </li>
            )
          })}
        </ul>
        <p className="music-note">Nothing plays until you press ▶. If it’s silent on an iPhone, check the silent switch.</p>
      </div>
    </ChestPage>
  )
}
