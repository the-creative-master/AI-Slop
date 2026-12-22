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

const DAMAGE_STATS = [
  { big: '40%', small: 'of 1,150 US desk workers got workslop last month' },
  { big: '1h 56m', small: 'spent dealing with each instance' },
  { big: '40M', small: 'views on one AI image post' },
  { big: '10 of 15', small: 'books in one reading list didn’t exist' },
]

const DAMAGE = [
  {
    field: 'Fake news',
    title: 'A shooting that never happened',
    body: 'NewsBreak, 50 million monthly users, published a fatal shooting in Bridgeton, New Jersey. Police said nothing like it occurred. Reuters counted at least 40 erroneous stories since 2021.',
    source: {
      label: 'Ars Technica',
      url: 'https://arstechnica.com/tech-policy/2024/06/top-news-app-caught-sharing-fake-ai-news-based-on-ai-summaries/',
    },
  },
  {
    field: 'Scams',
    title: '40 million views for a page nobody followed',
    body: 'Researchers studied 125 Facebook pages posting AI images. One post reached 40 million views and 1.9 million interactions; the median page had 81,000 followers.',
    source: {
      label: 'HKS Misinformation Review',
      url: 'https://misinforeview.hks.harvard.edu/article/how-spammers-and-scammers-leverage-ai-generated-images-on-facebook-for-audience-growth/',
    },
  },
  {
    field: 'Dangerous advice',
    title: 'Glue on pizza, and taste a mushroom',
    body: 'Google’s AI told people to add non-toxic glue and eat a rock a day. AI foraging guides sold on Amazon suggested tasting a mushroom to identify it.',
    source: { label: 'BBC · The Guardian', url: 'https://www.bbc.com/news/articles/cd11gzejgz4o' },
  },
  {
    field: 'Fake books',
    title: '10 of 15 books didn’t exist',
    body: 'A syndicated summer reading list credited real authors with invented titles. The newsrooms had no hand in it; an outside vendor used AI and nobody checked.',
    source: {
      label: 'Ars Technica',
      url: 'https://arstechnica.com/ai/2025/05/chicago-sun-times-prints-summer-reading-list-full-of-fake-books/',
    },
  },
  {
    field: 'Hallucinated citations',
    title: 'A $440,000 report full of fake sources',
    body: 'Deloitte’s report for the Australian government cited books that don’t exist and invented a judge’s quote. It repaid the final instalment of the contract.',
    source: {
      label: 'Ars Technica',
      url: 'https://arstechnica.com/ai/2025/10/deloitte-will-refund-australian-government-for-ai-hallucination-filled-report/',
    },
  },
  {
    field: 'Workslop',
    title: 'Work that looks finished and isn’t',
    body: 'In a survey of 1,150 US desk workers, 40% had received workslop in the past month. Each case took about 1 hour 56 minutes to deal with.',
    source: { label: 'BetterUp Labs · Stanford Social Media Lab', url: 'https://www.betterup.com/blog/hidden-costs-workslop' },
  },
]

const WORDS = [
  {
    term: 'slop',
    part: 'n.',
    def: '“digital content of low quality that is produced usually in quantity by means of artificial intelligence.”',
    source: 'Merriam-Webster, 2025 Word of the Year',
  },
  {
    term: 'workslop',
    part: 'n.',
    def: 'AI work that looks finished but lacks the substance to move the task on — the effort moves to the reader.',
    source: 'BetterUp Labs & Stanford Social Media Lab, 2025',
  },
  {
    term: 'hallucination',
    part: 'n.',
    def: 'A confident answer that is simply made up: a citation to a book that doesn’t exist, a quote nobody said.',
    source: null,
  },
  {
    term: 'deepfake',
    part: 'n.',
    def: 'A fake video or audio clip of a real person, made with AI.',
    source: null,
  },
  {
    term: 'vibe coding',
    part: 'n.',
    def: 'Using AI to write computer code for you.',
    source: 'Collins English Dictionary, 2025 Word of the Year',
  },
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

export function Damage() {
  return (
    <section className="slop-section damage">
      <h2>The damage, in six exhibits</h2>
      <p className="section-sub">Slop isn’t just ugly. It costs time, trust and sometimes lives.</p>
      <div className="damage-stats">
        {DAMAGE_STATS.map((s) => (
          <div key={s.big} className="damage-stat">
            <b>{s.big}</b>
            <span>{s.small}</span>
          </div>
        ))}
      </div>
      <ol className="damage-list">
        {DAMAGE.map((d, i) => (
          <li key={d.title}>
            <span className="tell-num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <p className="damage-meta">{d.field}</p>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
              <a href={d.source.url} target="_blank" rel="noreferrer">
                Source: {d.source.label} ↗
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Words() {
  return (
    <section className="slop-section words">
      <h2>The words</h2>
      <p className="section-sub">Five terms worth knowing. Two of them were Words of the Year.</p>
      <ul className="words-list">
        {WORDS.map((w) => (
          <li key={w.term}>
            <span className="word">
              {w.term}
              <span className="part">{w.part}</span>
            </span>
            <p>{w.def}</p>
            {w.source && <span className="word-src">{w.source}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Fair() {
  return (
    <section className="slop-section fair">
      <h2>Being fair</h2>
      <p className="section-sub">
        The same machine writes the slop. It also did every one of the things on the other side — the science, the
        medicine, the sealed scroll.
      </p>
      <a className="btn btn-gold" href="#/not-slop">
        See the other side →
      </a>
    </section>
  )
}
