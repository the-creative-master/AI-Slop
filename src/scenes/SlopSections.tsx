import { img } from '../lib/util'
import './slop-sections.css'

const TELLS = [
  { title: 'Too many fingers', body: 'Hands are the first thing a model gives up on. Count them.' },
  { title: 'Words that aren’t words', body: 'Letters are drawn, not spelled. One extra S is a tell.' },
  { title: 'Faces that melt', body: 'Skin and teeth go waxy when nobody asked for a portrait.' },
  { title: 'Everything is shaking hands', body: 'Ask for business and you get business hands, then more hands.' },
  { title: 'Nothing casts a shadow', body: 'Objects float. Candles hover. Physics is optional.' },
  { title: 'It never says “I don’t know”', body: 'The same confidence that writes a sonnet will cite a paper that doesn’t exist.' },
]

const STRIP = [
  { name: 'slop-grandma', alt: 'AI-generated grandmother with floating candles and a cake reading “Happy Birtday Granmom Luve You Fovever”', caption: 'Fused fingers, floating candles' },
  { name: 'slop-poster', alt: 'AI-generated motivational poster reading “SUCCESSS” with misspelled slogans', caption: 'SUCCESSS' },
  { name: 'slop-shrimp', alt: 'AI-generated horse made of shrimp, surrounded by amazed villagers with identical faces', caption: 'The crowd, all one face' },
  { name: 'slop-synergy', alt: 'AI-generated stock photo of office workers in a handshake with far too many hands', caption: 'Whose hand is that?' },
]

const WHY = [
  { title: 'It’s a next-word machine', body: 'No facts, no database — just a very good guess at what comes next.' },
  { title: 'Nobody checked', body: 'The slop that hurts is the slop that shipped without a human reading it.' },
  { title: 'The incentive is reach', body: 'Cheap content at volume wins attention. Somebody else fixes it later.' },
]

export function Tells() {
  return (
    <section className="slop-section tells">
      <h2>How to spot it</h2>
      <p className="section-sub">Six things slop does every time. You’ll start seeing them everywhere.</p>
      <ol className="tell-grid">
        {TELLS.map((t, i) => (
          <li key={t.title}>
            <span className="tell-num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="tell-strip">
        {STRIP.map((s) => (
          <figure key={s.name}>
            <img src={img(s.name)} alt={s.alt} loading="lazy" />
            <figcaption>{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function Why() {
  return (
    <section className="slop-section why">
      <h2>Why it happens</h2>
      <p className="section-sub">Three reasons the slop keeps coming.</p>
      <div className="why-grid">
        {WHY.map((w) => (
          <div key={w.title} className="why-card">
            <h3>{w.title}</h3>
            <p>{w.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
