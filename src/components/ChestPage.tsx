import { useEffect, type ReactNode } from 'react'
import { CHESTS, chestById, type ChestId } from '../lib/chests'
import { allOpened, markVisited, useProgress } from '../lib/progress'
import ChestIcon from './ChestIcon'

interface Props {
  id: ChestId
  lede: ReactNode
  children: ReactNode
}

export default function ChestPage({ id, lede, children }: Props) {
  const chest = chestById(id)
  const progress = useProgress()
  const complete = allOpened(progress)
  const nextUnopened = CHESTS.find((c) => c.id !== id && !progress.visited.includes(c.id))

  useEffect(() => {
    markVisited(id)
    document.title = `${chest.name} · AI Slop`
  }, [id, chest.name])

  return (
    <div className="chest-page" style={{ ['--accent' as string]: chest.color }}>
      <header className="chest-bar">
        <a className="back" href="#/vault">
          ← Vault
        </a>
        <span className="where">
          <ChestIcon id={id} size={20} />
          {chest.name}
        </span>
        <nav className="chest-dots" aria-label="Your chests">
          {CHESTS.map((c) => {
            const opened = progress.visited.includes(c.id)
            return (
              <a
                key={c.id}
                href={`#/chest/${c.id}`}
                className={`${opened ? 'on' : ''}${c.id === id ? ' here' : ''}`}
                style={{ ['--c' as string]: c.color }}
                aria-label={`${c.name}${opened ? ' (opened)' : ''}`}
                title={c.name}
              />
            )
          })}
        </nav>
      </header>

      <main className="chest-main">
        <div className="chest-intro">
          <h1>{chest.name}</h1>
          <p>{lede}</p>
        </div>
        {children}
      </main>

      <footer className="chest-foot">
        {complete ? (
          <a className="btn btn-gold" href="#/finale">
            ✨ All six opened. See what happens →
          </a>
        ) : (
          nextUnopened && (
            <a className="btn" href={`#/chest/${nextUnopened.id}`}>
              Next chest: {nextUnopened.name} →
            </a>
          )
        )}
      </footer>

      {complete && !progress.seenFinale && (
        <a className="btn btn-gold claim-pill" href="#/finale">
          ✨ That was the sixth chest
        </a>
      )}
    </div>
  )
}
