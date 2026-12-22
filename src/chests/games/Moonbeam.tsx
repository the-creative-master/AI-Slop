import { useMemo, useState, type KeyboardEvent } from 'react'
import { load, save } from '../../lib/storage'
import { nearestSolution, parseLevel, trace } from './beam'
import { LEVELS } from './levels'

const KEY = 'ai-slop:moonbeam'

const loadSolved = () => {
  const n = load(KEY)
  return typeof n === 'number' ? Math.max(0, Math.min(LEVELS.length, Math.floor(n))) : 0
}

export default function Moonbeam() {
  const [solvedCount, setSolvedCount] = useState(loadSolved)
  const [index, setIndex] = useState(() => Math.min(loadSolved(), LEVELS.length - 1))

  function onSolved() {
    if (index + 1 > solvedCount) {
      setSolvedCount(index + 1)
      save(KEY, index + 1)
    }
  }

  return (
    <div className="moonbeam">
      <h2>Moonbeam</h2>
      <p className="game-help">Tap the mirrors to turn them. Send the moonlight through every lantern at once.</p>
      <nav className="level-dots" aria-label="Levels">
        {LEVELS.map((level, i) => (
          <button
            key={level.name}
            type="button"
            className={`${i === index ? 'here' : ''}${i < solvedCount ? ' done' : ''}`}
            disabled={i > solvedCount}
            onClick={() => setIndex(i)}
            aria-label={`Level ${i + 1}: ${level.name}${i < solvedCount ? ', solved' : ''}`}
          >
            {i + 1}
          </button>
        ))}
      </nav>
      <Board key={index} number={index} onSolved={onSolved} onNext={index + 1 < LEVELS.length ? () => setIndex(index + 1) : undefined} />
    </div>
  )
}

function Board({ number, onSolved, onNext }: { number: number; onSolved: () => void; onNext?: () => void }) {
  const level = useMemo(() => parseLevel(LEVELS[number].rows), [number])
  const [turns, setTurns] = useState(() => level.pieces.map(() => 0))
  const [hint, setHint] = useState<number | null>(null)

  const flipped = level.initial.map((start, i) => start !== (turns[i] % 2 === 1))
  const { segments, lit } = trace(level, flipped)
  const solved = lit.every(Boolean)
  const moves = turns.reduce((a, b) => a + b, 0)

  function turn(i: number) {
    if (solved) return
    const next = turns.map((t, j) => (j === i ? t + 1 : t))
    setTurns(next)
    setHint(null)
    const after = level.initial.map((start, j) => start !== (next[j] % 2 === 1))
    if (trace(level, after).lit.every(Boolean)) onSolved()
  }

  function onKey(e: KeyboardEvent, i: number) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      turn(i)
    }
  }

  function showHint() {
    const solution = nearestSolution(level, flipped)
    const wrong = solution?.findIndex((v, i) => v !== flipped[i])
    setHint(wrong === undefined || wrong < 0 ? null : wrong)
  }

  const { width, height, source } = level

  return (
    <div className="board-wrap">
      <p className="level-name">
        Level {number + 1}: {LEVELS[number].name}
      </p>
      <svg className={`board${solved ? ' solved' : ''}`} viewBox={`0 0 ${width} ${height}`} role="group" aria-label="Puzzle board">
        {Array.from({ length: width * height }, (_, i) => (
          <rect key={i} className="cell" x={(i % width) + 0.04} y={Math.floor(i / width) + 0.04} width={0.92} height={0.92} rx={0.14} />
        ))}

        {level.rocks.map((r) => (
          <path
            key={`${r.x},${r.y}`}
            className="rock"
            transform={`translate(${r.x} ${r.y})`}
            d="M0.18 0.72C0.12 0.5 0.26 0.24 0.48 0.22C0.62 0.14 0.86 0.3 0.86 0.52C0.94 0.66 0.82 0.82 0.66 0.82L0.32 0.83C0.24 0.83 0.2 0.8 0.18 0.72Z"
          />
        ))}

        <g className="beam" fill="none">
          {segments.map(([x1, y1, x2, y2], i) => (
            <line key={i} className="beam-glow" x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
          {segments.map(([x1, y1, x2, y2], i) => (
            <line key={i} className="beam-core" x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
        </g>

        {level.lanterns.map((l, i) => (
          <g key={`${l.x},${l.y}`} className={`lantern${lit[i] ? ' lit' : ''}`} transform={`translate(${l.x} ${l.y})`}>
            <circle className="halo" cx="0.5" cy="0.54" r="0.42" />
            <path className="cap" d="M0.38 0.24h0.24M0.5 0.14v0.1M0.38 0.82h0.24" />
            <rect className="paper" x="0.29" y="0.28" width="0.42" height="0.5" rx="0.18" />
            <path className="rib" d="M0.29 0.45h0.42M0.29 0.62h0.42" />
          </g>
        ))}

        <g transform={`translate(${source.x} ${source.y})`} aria-hidden="true">
          <circle className="moon" cx="0.5" cy="0.5" r="0.3" />
          <circle className="moon-shade" cx={0.5 - [0.13, 0, -0.13, 0][source.dir]} cy={0.5 - [0, 0.13, 0, -0.13][source.dir]} r="0.24" />
        </g>

        {level.pieces.map((p, i) => {
          const cx = p.x + 0.5
          const cy = p.y + 0.5
          const angle = (level.initial[i] ? 90 : 0) + turns[i] * 90
          return (
            <g
              key={i}
              className={`piece ${p.kind}${hint === i ? ' hinted' : ''}`}
              role="button"
              tabIndex={solved ? -1 : 0}
              aria-label={`${p.kind === 'mirror' ? 'Mirror' : 'Crystal splitter'} at row ${p.y + 1}, column ${p.x + 1}, facing ${flipped[i] ? 'back slash' : 'forward slash'}. Turn it.`}
              onClick={() => turn(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <rect className="hit" x={p.x + 0.04} y={p.y + 0.04} width={0.92} height={0.92} rx={0.14} />
              <g className="spinner" style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${cx}px ${cy}px` }}>
                <line className="glass" x1={cx - 0.3} y1={cy + 0.3} x2={cx + 0.3} y2={cy - 0.3} />
                {p.kind === 'splitter' && <path className="gem" d={`M${cx} ${cy - 0.17}L${cx + 0.17} ${cy}L${cx} ${cy + 0.17}L${cx - 0.17} ${cy}Z`} />}
              </g>
            </g>
          )
        })}
      </svg>

      <div className="board-status" role="status">
        {solved ? (
          <>
            <p className="win">✨ Every lantern lit, in {moves} turn{moves === 1 ? '' : 's'}.</p>
            {onNext ? (
              <button type="button" className="btn btn-gold" onClick={onNext}>
                Next level →
              </button>
            ) : (
              <p>That was the last one. You bent the moon.</p>
            )}
          </>
        ) : (
          <>
            <span>
              Lanterns {lit.filter(Boolean).length}/{lit.length} · Turns {moves}
            </span>
            <button type="button" className="btn btn-small" onClick={showHint}>
              Hint
            </button>
            <button
              type="button"
              className="btn btn-small"
              onClick={() => {
                setTurns(level.pieces.map(() => 0))
                setHint(null)
              }}
            >
              Reset
            </button>
          </>
        )}
      </div>
    </div>
  )
}
