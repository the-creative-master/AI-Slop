import { useEffect, useRef, useState } from 'react'
import ChestArt from '../components/ChestArt'
import { markSeenIntro, useProgress } from '../lib/progress'
import { img } from '../lib/util'
import { POSTS, type Post } from './posts'
import './intro.css'

export default function Intro() {
  const { seenIntro } = useProgress()
  const [seen, setSeen] = useState(0)
  const feedRef = useRef<HTMLOListElement>(null)
  const verdictRef = useRef<HTMLElement>(null)

  useEffect(() => {
    document.title = 'AI Slop'
    const posts = Array.from(feedRef.current?.children ?? [])
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          if (entry.target === verdictRef.current) {
            markSeenIntro()
            setSeen(POSTS.length)
            entry.target.classList.add('in')
          } else {
            entry.target.classList.add('in')
            setSeen((s) => Math.max(s, posts.indexOf(entry.target) + 1))
          }
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3 },
    )
    posts.forEach((p) => observer.observe(p))
    if (verdictRef.current) observer.observe(verdictRef.current)
    return () => observer.disconnect()
  }, [])

  const level = Math.round((seen / POSTS.length) * 100)

  return (
    <div className="intro">
      <div className="intro-top">
        <a className="intro-back" href="#/">
          ← Two sides
        </a>
        {seenIntro && (
          <a className="intro-skip" href="#/vault">
            Skip to the chests →
          </a>
        )}
      </div>

      <section className="intro-hero">
        <p className="slop-logo" aria-label="AI Slop">
          <span aria-hidden="true">AI SLOP</span>
        </p>
        <p className="intro-badge">
          Merriam-Webster’s{' '}
          <a href="https://www.merriam-webster.com/wordplay/word-of-the-year-2025" target="_blank" rel="noreferrer">
            2025 Word of the Year
          </a>
        </p>
        <h1>
          AI makes a <em>lot</em> of sloppy things.
        </h1>
        <p className="intro-def">
          <strong>slop</strong> (n.) “digital content of low quality that is produced usually in quantity by means of artificial
          intelligence.”
        </p>
        <p className="scroll-cue">Don’t take our word for it. Scroll ↓</p>
      </section>

      <ol className="feed" ref={feedRef}>
        {POSTS.map((post, i) => (
          <li key={i} className={`post post-${post.kind}`}>
            <FeedPost post={post} />
          </li>
        ))}
      </ol>

      <section className="verdict" ref={verdictRef}>
        <p className="stamp">Verdict: slop</p>
        <h2>Yep. AI makes sloppy things.</h2>
        <p>Some of it is lazy. Some of it is fake. Some of it fools people. No argument here.</p>
        <div className="buried">
          <p>…but something is glowing under the pile.</p>
          <div className="buried-chest">
            <ChestArt id="discoveries" color="#f6d04d" open={false} slimed />
          </div>
          <a className="btn btn-gold" href="#/vault">
            Dig it up →
          </a>
        </div>
      </section>

      <div className="slop-meter" role="progressbar" aria-label="Slop-o-meter" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100}>
        <span>Slop-o-meter</span>
        <div className="track">
          <div className="fill" style={{ width: `${level}%` }} />
        </div>
        <b>{level === 100 ? 'MAX' : `${level}%`}</b>
      </div>
    </div>
  )
}

function FeedPost({ post }: { post: Post }) {
  if (post.kind === 'real') {
    return (
      <article>
        <p className="tag tag-real">This really happened · {post.year}</p>
        <h3>{post.headline}</h3>
        {post.visual}
        <a className="source" href={post.source.url} target="_blank" rel="noreferrer">
          Source: {post.source.label} ↗
        </a>
      </article>
    )
  }
  return (
    <article>
      <p className="tag tag-parody">Parody · made for this site</p>
      <header>
        <span className="avatar" aria-hidden="true">
          {post.avatar}
        </span>
        <span>
          <strong>{post.author}</strong>
          <small>Sponsored · 2h</small>
        </span>
      </header>
      <p className="post-text">{post.text}</p>
      {post.image && <img src={img(post.image.name)} alt={post.image.alt} loading="lazy" width={760} height={760} />}
      <p className="reactions">{post.reactions}</p>
      <ul className="comments">
        {post.comments.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </article>
  )
}
