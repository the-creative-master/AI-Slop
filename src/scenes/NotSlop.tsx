import { useEffect } from 'react'
import ChestIcon from '../components/ChestIcon'
import { DISCOVERIES, type Discovery } from '../chests/discoveries/discoveries'
import { CHESTS } from '../lib/chests'
import { img } from '../lib/util'
import './notslop.css'

/** One-line version of each discovery, for the opening statement. */
const CLAIMS: Record<Discovery['id'], string> = {
  proteins: 'AlphaFold2 predicted the shape of virtually all 200 million proteins researchers have identified.',
  nazca: 'AI flagged likely spots from aerial photos; people walked out and confirmed 303 new geoglyphs.',
  melissa: 'Forecasters warned of a Category 5 landfall nearly three days ahead, from a Category 1 start.',
  mammograms: 'With AI support, screening caught 80.5% of cancers against 73.8%, with the same false alarms.',
  scroll: 'A scroll turned to charcoal in 79 AD was read from start to finish without being opened.',
  maths: 'A claimed proof of the Riemann hypothesis, written so software can check it line by line.',
}

const LIMITS = [
  { title: 'It can’t check itself', body: 'The same confidence that writes a sonnet will cite a paper that doesn’t exist. You have to verify.' },
  { title: 'It doesn’t know what it’s saying', body: 'No understanding, no memory, no stake in being right.' },
  { title: 'It needs a human in the loop', body: 'Every good result here had somebody asking, checking and signing their name.' },
]

export default function NotSlop() {
  useEffect(() => {
    document.title = 'AI is not slop · AI Slop'
  }, [])

  return (
    <div className="notslop">
      <header className="ns-head">
        <p className="ns-eyebrow">The other side</p>
        <h1>AI is not slop.</h1>
        <p className="ns-lede">
          Same machine, different result. Here’s the case: real things AI helped people do, each with its source. No
          guessing, no hype.
        </p>
        <a className="ns-switch" href="#/slop">
          ← Read the other side
        </a>
      </header>

      <figure className="ns-hero">
        <img
          src={img('hero')}
          alt="A friendly robot chef ladles a glowing stew full of tiny whales, planets and flowers while a child watches"
        />
        <figcaption>It made this, too.</figcaption>
      </figure>

      <section className="ns-case">
        <h2>The case, in six exhibits</h2>
        <ol className="ns-exhibits">
          {DISCOVERIES.map((d, i) => (
            <li key={d.id} className="ns-exhibit">
              <span className="ns-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="ns-meta">
                  {d.field} · {d.year}
                </p>
                <h3>{d.title}</h3>
                <p>{CLAIMS[d.id]}</p>
                <p className="ns-fine">{d.finePrint}</p>
                <a href={d.source.url} target="_blank" rel="noreferrer">
                  Source: {d.source.label} ↗
                </a>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="ns-made">
        <h2>And it made the things in the chests</h2>
        <p className="ns-lede">
          Stories, pictures, games, tools and music — all of it made by the same machine, with somebody asking for it.
        </p>
        <ul className="ns-chests">
          {CHESTS.map((c) => (
            <li key={c.id}>
              <a href={`#/chest/${c.id}`} style={{ ['--c' as string]: c.color }}>
                <ChestIcon id={c.id} size={22} />
                <strong>{c.name}</strong>
                <span>{c.tagline}</span>
                <em>Open →</em>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="ns-limits">
        <h2>What it still can’t do</h2>
        <div className="ns-limit-grid">
          {LIMITS.map((l) => (
            <div key={l.title} className="ns-limit">
              <h3>{l.title}</h3>
              <p>{l.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ns-honest">
        <h2>Being fair</h2>
        <p>
          The same machine writes the slop. It also did every one of these. The difference isn’t the machine — it’s whether
          somebody cared: asked for something specific, checked what came back, and was honest about how it was made.
        </p>
        <p>
          <a href="#/slop">See the other side →</a>
        </p>
      </section>

      <div className="ns-cta">
        <a className="btn btn-gold" href="#/vault">
          Open the six chests →
        </a>
        <p className="ns-cta-note">
          Want to test yourself on the six discoveries first?{' '}
          <a href="#/chest/discoveries">Open the Discoveries chest →</a>
        </p>
      </div>
    </div>
  )
}
