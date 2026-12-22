import { useEffect, useState } from 'react'
import Confetti from '../components/Confetti'
import { allOpened, markSeenFinale, resetProgress, useProgress } from '../lib/progress'
import { navigate } from '../lib/router'
import { copyText, img } from '../lib/util'
import './finale.css'

export default function Finale() {
  const progress = useProgress()
  const complete = allOpened(progress)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!complete) {
      navigate('/vault')
      return
    }
    document.title = 'Maybe AI isn’t slop at all · AI Slop'
    markSeenFinale()
  }, [complete])

  if (!complete) return null

  return (
    <div className="finale">
      <Confetti />
      <div className="finale-rays" aria-hidden="true" />

      <main>
        <p className="finale-eyebrow">All six chests opened</p>
        <h1>Maybe AI isn’t slop at all.</h1>

        <figure>
          <img src={img('hero')} alt="A friendly robot chef ladles a glowing stew full of tiny whales, planets and flowers while a child watches" />
          <figcaption>The pot you were about to throw out.</figcaption>
        </figure>

        <p>
          Half the feed was real, and the half that wasn’t is the lesson. The chests held a voice found again in a story, a puzzle you
          had to think about, and a scroll nobody could open for two thousand years.
        </p>
        <p className="takeaway">
          The difference isn’t the machine. It’s whether somebody <strong>cared</strong>: asked for something specific, checked
          what came back, and was honest about how it was made.
        </p>

        <div className="finale-actions">
          <a className="btn btn-gold" href="#/vault">
            Back to the vault
          </a>
          <button
            type="button"
            className="btn"
            onClick={async () => {
              setCopied(await copyText(window.location.href.split('#')[0]))
            }}
          >
            {copied ? 'Link copied ✓' : 'Copy link to share'}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              resetProgress()
              navigate('/')
            }}
          >
            Start over
          </button>
        </div>
      </main>
    </div>
  )
}
