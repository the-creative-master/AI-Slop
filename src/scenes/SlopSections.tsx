import { useState } from 'react'
import { load, save } from '../lib/storage'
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

const TIMELINE = [
  { year: '2023', title: 'The mushroom guides', body: 'Amazon sellers list foraging books that appear to be written by AI. Experts warn they suggest tasting a mushroom to identify it.', source: { label: 'The Guardian', url: 'https://www.theguardian.com/technology/2023/sep/01/mushroom-pickers-urged-to-avoid-foraging-books-on-amazon-that-appear-to-be-written-by-ai' } },
  { year: '2023', title: 'A shooting that never happened', body: 'NewsBreak publishes a fatal Christmas Day shooting in Bridgeton, New Jersey. Police call it “entirely false”.', source: { label: 'Ars Technica', url: 'https://arstechnica.com/tech-policy/2024/06/top-news-app-caught-sharing-fake-ai-news-based-on-ai-summaries/' } },
  { year: '2024', title: 'The apology listings', body: 'Amazon product names turn out to be an AI apologising for refusing to help: “I’m sorry but I cannot fulfill this request…”.', source: { label: 'Defector', url: 'https://defector.com/the-future-of-e-commerce-is-a-product-whose-name-is-a-boilerplate-ai-generated-apology' } },
  { year: '2024', title: 'Willy’s Chocolate Experience', body: 'Glasgow families pay £35 for a “candy wonderland” drawn by AI. They find a near-empty warehouse; police are called.', source: { label: 'Ars Technica', url: 'https://arstechnica.com/information-technology/2024/02/cops-called-after-parents-get-tricked-by-ai-generated-images-of-wonka-like-event/' } },
  { year: '2024', title: 'Glue on pizza', body: 'Google’s AI Overviews tell people to add non-toxic glue to pizza sauce, and that geologists recommend eating a rock a day.', source: { label: 'BBC', url: 'https://www.bbc.com/news/articles/cd11gzejgz4o' } },
  { year: '2024', title: 'The slop farms', body: '404 Media traces Facebook’s AI slop to content farms in India, Vietnam and the Philippines, paid through Meta’s Creator Bonus.', source: { label: '404 Media', url: 'https://www.404media.co/where-facebooks-ai-slop-comes-from/' } },
  { year: '2024', title: 'Shrimp Jesus', body: 'Researchers study 125 Facebook pages posting AI images. One post reaches 40 million views and 1.9 million interactions.', source: { label: 'HKS Misinformation Review', url: 'https://misinforeview.hks.harvard.edu/article/how-spammers-and-scammers-leverage-ai-generated-images-on-facebook-for-audience-growth/' } },
  { year: '2025', title: 'The fake reading list', body: 'The Chicago Sun-Times prints a summer reading list of books that don’t exist, credited to real authors who never wrote them.', source: { label: 'Ars Technica', url: 'https://arstechnica.com/ai/2025/05/chicago-sun-times-prints-summer-reading-list-full-of-fake-books/' } },
  { year: '2025', title: '“Workslop” gets a name', body: 'BetterUp Labs and the Stanford Social Media Lab name the polished-but-hollow work AI sends into offices.', source: { label: 'BetterUp Labs', url: 'https://www.betterup.com/blog/hidden-costs-workslop' } },
  { year: '2025', title: 'The Deloitte report', body: 'A $440,000 Australian government report cites books that don’t exist. Deloitte repays part of the fee.', source: { label: 'Ars Technica', url: 'https://arstechnica.com/ai/2025/10/deloitte-will-refund-australian-government-for-ai-hallucination-filled-report/' } },
  { year: '2025', title: 'Slop, word of the year', body: 'Merriam-Webster names slop its 2025 Word of the Year: low-quality content produced usually in quantity by AI.', source: { label: 'Merriam-Webster', url: 'https://www.merriam-webster.com/wordplay/word-of-the-year-2025' } },
  { year: '2026', title: 'Agency, word of the year', body: 'Merriam-Webster’s 2026 Word of the Year is “Agency”. The slop, meanwhile, is still here.', source: { label: 'Merriam-Webster', url: 'https://www.merriam-webster.com/wordplay/word-of-the-year' } },
]

const ANATOMY = [
  { n: 1, title: 'The grief hook', body: '“She turned 107 today and NOBODY wished her happy birthday.” A real emotion, borrowed to stop your thumb.' },
  { n: 2, title: 'The instruction', body: '“Type AMEN if you love grandmas.” You are not the audience; you are the engagement.' },
  { n: 3, title: 'The impossible picture', body: 'Floating candles, fused fingers, a cake that can’t be read. The model never saw a birthday party.' },
  { n: 4, title: 'The misspelling', body: '“Happy Birtday Granmom Luve You Fovever!” Letters are drawn, not spelled.' },
  { n: 5, title: 'The comment section', body: '“happy birtday granmom” — somebody typed it, and the post did its job.' },
  { n: 6, title: 'The sponsor', body: '“Sponsored · 2h”. The whole thing is an ad for a page that sells attention.' },
]

const ECONOMY = [
  { title: 'It’s a job', body: 'Operators in India, Vietnam and the Philippines run networks of pages, learning the format from YouTube tutorials and Telegram groups.', source: { label: '404 Media', url: 'https://www.404media.co/where-facebooks-ai-slop-comes-from/' } },
  { title: 'The bonus pays', body: 'Meta’s Creator Bonus pays by reach. One tutorial promised “$100 for 1,000 likes”; one leaf-train image earned its maker $431.', source: { label: '404 Media', url: 'https://www.404media.co/where-facebooks-ai-slop-comes-from/' } },
  { title: 'The wages', body: 'Operators reported earning $400 to $1,000 a month — more than many local salaries — for posting dozens of images a day.', source: { label: 'Cointelegraph', url: 'https://cointelegraph.com/magazine/ai-hits-trough-of-disillusionment-ai-bubble-not-over-ai-eye' } },
  { title: 'The audience', body: 'CNN found pages like “History for Everyone”, with 40,000 followers, posting AI images with recycled captions and no disclosure.', source: { label: 'CNN', url: 'https://www.cnn.com/2024/09/03/tech/facebook-spam-ai-meta' } },
]

const CASES = [
  {
    title: 'Google’s glue pizza',
    body: 'In May 2024 Google’s AI Overviews started answering search questions with confident nonsense. One answer recommended adding about ⅛ cup of non-toxic glue to pizza sauce to make cheese stick. Another said geologists recommend eating one rock a day. A reporter who asked about cooking spaghetti faster with gasoline was told he could use it to make a “spicy spaghetti dish”. Google said the examples came from sarcastic forum posts and satire, and called them isolated. They were not isolated; they were the product working as designed.',
    source: { label: 'BBC', url: 'https://www.bbc.com/news/articles/cd11gzejgz4o' },
  },
  {
    title: 'The Sun-Times fake books',
    body: 'On 18 May 2025 the Chicago Sun-Times printed a syndicated summer reading list. Only 5 of the 15 books existed. The other ten were invented titles credited to real authors — Isabel Allende, Andy Weir, Min Jin Lee. The section came from an outside vendor using an AI tool, and went in without review by editors. It also ran in the Philadelphia Inquirer. The paper later said the author “could not guarantee he fact-checked those completely either”.',
    source: { label: 'Ars Technica', url: 'https://arstechnica.com/ai/2025/05/chicago-sun-times-prints-summer-reading-list-full-of-fake-books/' },
  },
  {
    title: 'Willy’s Chocolate Experience',
    body: 'In February 2024 a Glasgow company called House of Illuminati sold £35 tickets to a Wonka-inspired “chocolate experience”. The website promised “a journey filled with wondrous creations and enchanting surprises at every turn”, illustrated with five AI-generated images. Families found a sparsely decorated warehouse, a tiny bouncy castle and two jelly babies each. Police were called, the event was cancelled the same evening, and refunds were offered. The AI art had not been corrected: one image even misspelled “Imagnation Lab”.',
    source: { label: 'Ars Technica', url: 'https://arstechnica.com/information-technology/2024/02/cops-called-after-parents-get-tricked-by-ai-generated-images-of-wonka-like-event/' },
  },
]

export function Timeline() {
  return (
    <section className="slop-section timeline">
      <h2>The slop timeline</h2>
      <p className="section-sub">Four years of the same trick, from the outside in.</p>
      <ol className="timeline-list">
        {TIMELINE.map((t) => (
          <li key={`${t.year}-${t.title}`}>
            <span className="timeline-year">{t.year}</span>
            <div>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
              <a href={t.source.url} target="_blank" rel="noreferrer">
                Source: {t.source.label} ↗
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Anatomy() {
  return (
    <section className="slop-section anatomy">
      <h2>Anatomy of a slop post</h2>
      <p className="section-sub">Take one apart. It’s the same machine every time.</p>
      <div className="anatomy-wrap">
        <div className="anatomy-post">
          <p className="tag-parody">Parody · made for this site</p>
          <header>
            <span className="avatar" aria-hidden="true">
              💖
            </span>
            <span>
              <strong>Heartwarming Daily</strong>
              <small>Sponsored · 2h</small>
            </span>
          </header>
          <p className="post-text">She turned 107 today and NOBODY wished her happy birthday 😭😭 Type AMEN if you love grandmas 🙏🙏🙏</p>
          <img src={img('slop-grandma')} alt="AI-generated grandmother with floating candles and a cake reading “Happy Birtday Granmom Luve You Fovever”" />
          <p className="reactions">👍 48K · 💬 12K · ↗ 9K</p>
        </div>
        <ol className="anatomy-list">
          {ANATOMY.map((a) => (
            <li key={a.n}>
              <span className="tell-num">{a.n}</span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Economy() {
  return (
    <section className="slop-section economy">
      <h2>The slop economy</h2>
      <p className="section-sub">It isn’t an accident. It’s an industry with payroll.</p>
      <div className="economy-grid">
        {ECONOMY.map((e) => (
          <div key={e.title} className="economy-card">
            <h3>{e.title}</h3>
            <p>{e.body}</p>
            <a href={e.source.url} target="_blank" rel="noreferrer">
              Source: {e.source.label} ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export function CaseStudies() {
  return (
    <section className="slop-section cases">
      <h2>Three case studies</h2>
      <p className="section-sub">The same pattern, at three different scales.</p>
      <div className="cases-list">
        {CASES.map((c) => (
          <article key={c.title} className="case-card">
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <a href={c.source.url} target="_blank" rel="noreferrer">
              Source: {c.source.label} ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

const BINGO_KEY = 'ai-slop:bingo'
const CENTER = 12
const PHRASES = [
  '“Made it with my own hands”',
  'Type AMEN',
  'Whose hand is that?',
  'SUCCESSS',
  'Floating candles',
  '“It’s giving wisdom”',
  'Disruptive',
  'Synergy',
  'Lettuce',
  '4.9 stars from 2,300 reviews',
  '“This resonates”',
  'Fused fingers',
  'FREE SLOP',
  '“Delusions of competence”',
  '“Big ocean energy”',
  '“Lessons it taught me”',
  '“In today’s fast-paced digital landscape”',
  'A stock headshot',
  'No source link',
  'Ten identical posts in a day',
  'A misspelled sign',
  '“Believe achieve conquer”',
  'An influencer who doesn’t exist',
  'A cake with bad spelling',
  '“Share if you refuse to FAIL”',
]
const LINES = [
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24],
  [0, 5, 10, 15, 20],
  [1, 6, 11, 16, 21],
  [2, 7, 12, 17, 22],
  [3, 8, 13, 18, 23],
  [4, 9, 14, 19, 24],
  [0, 6, 12, 18, 24],
  [4, 8, 12, 16, 20],
]

export function Bingo() {
  const [marks, setMarks] = useState<boolean[]>(() => {
    const saved = load(BINGO_KEY)
    if (Array.isArray(saved) && saved.length === PHRASES.length) {
      const next = saved.map((v) => v === true)
      next[CENTER] = true
      return next
    }
    return PHRASES.map((_, i) => i === CENTER)
  })

  function toggle(i: number) {
    if (i === CENTER) return
    const next = marks.map((m, j) => (j === i ? !m : m))
    setMarks(next)
    save(BINGO_KEY, next)
  }

  function clear() {
    const next = PHRASES.map((_, i) => i === CENTER)
    setMarks(next)
    save(BINGO_KEY, next)
  }

  const bingo = LINES.some((line) => line.every((i) => marks[i]))

  return (
    <section className="slop-section bingo">
      <h2>Slop bingo</h2>
      <p className="section-sub">One card. Every square is something you’ve already seen today. Tap to mark.</p>
      <div className="bingo-card" role="group" aria-label="Slop bingo card">
        {PHRASES.map((p, i) => (
          <button
            key={p}
            type="button"
            className={`bingo-cell${marks[i] ? ' on' : ''}${i === CENTER ? ' free' : ''}`}
            onClick={() => toggle(i)}
            aria-pressed={marks[i]}
          >
            {p}
          </button>
        ))}
      </div>
      <p className="bingo-status" role="status">
        {bingo ? 'BINGO. You win nothing. That’s the point.' : `${marks.filter(Boolean).length} marked`}
      </p>
      <button type="button" className="btn btn-small bingo-clear" onClick={clear}>
        Clear card
      </button>
    </section>
  )
}
