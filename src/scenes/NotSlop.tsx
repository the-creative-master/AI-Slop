import { useEffect } from 'react'
import { DISCOVERIES, type Discovery } from '../chests/discoveries/discoveries'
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
                <a href={d.source.url} target="_blank" rel="noreferrer">
                  Source: {d.source.label} ↗
                </a>
              </div>
            </li>
          ))}
        </ol>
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
        <p className="ns-cta-note">Stories, images, games, tools, music and the discoveries above — in the chests.</p>
      </div>
    </div>
  )
}
