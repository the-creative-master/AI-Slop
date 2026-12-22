import { useEffect } from 'react'
import { useProgress } from '../lib/progress'
import './sides.css'

export default function Sides() {
  const { seenIntro } = useProgress()

  useEffect(() => {
    document.title = 'AI Slop'
  }, [])

  return (
    <section className="sides">
      <p className="sides-logo">AI SLOP</p>
      <p className="sides-eyebrow">
        Merriam-Webster’s 2025 Word of the Year: <b>slop</b>
      </p>
      <h1>
        Two sides of the
        <br />
        same machine.
      </h1>
      <p className="sides-sub">
        AI makes a lot of sloppy things. It also does things nobody could do alone. Pick a side — both end at the same six
        chests.
      </p>

      <div className="sides-buttons">
        <span className="sides-vs" aria-hidden="true">
          vs
        </span>
        <a className="side side-slop" href="#/slop">
          <span className="side-verdict">AI is slop</span>
          <span className="side-desc">The feed, the fails, the funny horrors.</span>
          <span className="side-go">See the slop →</span>
        </a>
        <a className="side side-not" href="#/not-slop">
          <span className="side-verdict">AI is not slop</span>
          <span className="side-desc">The wins, the science, the things it made possible.</span>
          <span className="side-go">See the good →</span>
        </a>
      </div>

      <p className="sides-note">
        You can switch sides any time.
        {seenIntro && (
          <>
            {' '}
            Already saw the feed? <a href="#/vault">Skip to the chests →</a>
          </>
        )}
      </p>
    </section>
  )
}
