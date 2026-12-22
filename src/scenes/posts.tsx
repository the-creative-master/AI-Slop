import type { ReactNode } from 'react'

export type Post =
  | {
      kind: 'parody'
      author: string
      avatar: string
      text: string
      image?: { name: string; alt: string }
      reactions: string
      comments: string[]
    }
  | {
      kind: 'real'
      year: string
      headline: string
      visual: ReactNode
      source: { label: string; url: string }
    }

// Parody posts are invented for this site. "Real" posts are documented incidents, each with a source.
export const POSTS: Post[] = [
  {
    kind: 'parody',
    author: 'Heartwarming Daily',
    avatar: '💖',
    text: 'She turned 107 today and NOBODY wished her happy birthday 😭😭 Type AMEN if you love grandmas 🙏🙏🙏',
    image: { name: 'slop-grandma', alt: 'AI-generated grandmother with floating candles and a cake reading "Happy Birtday Granmom Luve You Fovever"' },
    reactions: '👍 48K · 💬 12K · ↗ 9K',
    comments: ['Amen 🙏', 'AMEN', 'happy birtday granmom 🎂'],
  },
  {
    kind: 'real',
    year: '2024',
    headline: 'Google’s AI search told people to put glue on pizza.',
    visual: (
      <div className="mock mock-search">
        <div className="q">🔍 cheese not sticking to pizza</div>
        <div className="ans">
          <b>✦ AI Overview</b>
          <p>
            …add about ⅛ cup of <mark>non-toxic glue</mark> to the sauce to give it more tackiness.
          </p>
        </div>
      </div>
    ),
    source: { label: 'BBC', url: 'https://www.bbc.com/news/articles/cd11gzejgz4o' },
  },
  {
    kind: 'parody',
    author: 'Amazing Art World',
    avatar: '🎨',
    text: 'Why don’t pictures like this ever trend??? 😢 He spent 3 years carving this horse out of shrimp 🦐🐎',
    image: { name: 'slop-shrimp', alt: 'AI-generated horse made of shrimp, surrounded by amazed villagers with identical faces' },
    reactions: '👍 112K · 💬 30K',
    comments: ['Beautiful work 👏👏', 'God bless the artist', 'is this real'],
  },
  {
    kind: 'real',
    year: '2024',
    headline: 'Shops listed products named after an AI refusing to help.',
    visual: (
      <div className="mock mock-shop">
        <div className="thumb">📦</div>
        <div>
          <p className="name">I'm sorry but I cannot fulfill this request it goes against OpenAI use policy. My purpose is to provide helpful and respectful information to users-Brown</p>
          <p className="stars">★★★☆☆</p>
          <span className="cart">Add to cart</span>
        </div>
      </div>
    ),
    source: { label: 'Defector', url: 'https://defector.com/the-future-of-e-commerce-is-a-product-whose-name-is-a-boilerplate-ai-generated-apology' },
  },
  {
    kind: 'parody',
    author: 'Brayden K. · Synergy Architect',
    avatar: '🚀',
    text: 'In today’s fast-paced digital landscape, I delved deep into a sandwich. 🥪\n\nIt’s not just bread. It’s a paradigm. It’s a testament to the power of lettuce.\n\nHere are 7 lessons it taught me about leadership.\n1️⃣ Be the bread.\n\nAgree? 👇',
    reactions: '👏 2,413 · 188 comments',
    comments: ['Great insights!', 'So true. Thanks for sharing.', 'This resonates.'],
  },
  {
    kind: 'real',
    year: '2025',
    headline: 'Newspapers printed a summer reading list of books that don’t exist.',
    visual: (
      <div className="mock mock-paper">
        <h4>Summer reading list for 2025</h4>
        <ul>
          <li>
            <span>
              <em>Tidewater Dreams</em>, Isabel Allende
            </span>
            <b>not real</b>
          </li>
          <li>
            <span>
              <em>The Last Algorithm</em>, Andy Weir
            </span>
            <b>not real</b>
          </li>
          <li>
            <span>
              <em>Nightshade Market</em>, Min Jin Lee
            </span>
            <b>not real</b>
          </li>
        </ul>
        <small>10 of the 15 books were made up.</small>
      </div>
    ),
    source: { label: 'Ars Technica', url: 'https://arstechnica.com/ai/2025/05/chicago-sun-times-prints-summer-reading-list-full-of-fake-books/' },
  },
  {
    kind: 'parody',
    author: 'Grindset Mindset',
    avatar: '🦅',
    text: 'SHARE if you refuse to FAIL 🦅🔥🔥 99% will scroll past',
    image: { name: 'slop-poster', alt: 'AI-generated motivational poster reading "SUCCESSS" with misspelled slogans' },
    reactions: '👍 7.1K · ↗ 22K',
    comments: ['SUCCESSS 💪', 'greaterr 🔥'],
  },
  {
    kind: 'real',
    year: '2024',
    headline: 'A “chocolate experience” sold with dreamy AI art turned out to be a near-empty warehouse.',
    visual: (
      <div className="mock mock-wonka">
        <div className="ad">
          “a journey filled with wondrous creations and enchanting surprises at every turn”<small>the ad</small>
        </div>
        <div className="reality">
          <strong>What families found:</strong> a sparsely decorated warehouse. Police were called and refunds offered.
        </div>
      </div>
    ),
    source: {
      label: 'Ars Technica',
      url: 'https://arstechnica.com/information-technology/2024/02/cops-called-after-parents-get-tricked-by-ai-generated-images-of-wonka-like-event/',
    },
  },
  {
    kind: 'parody',
    author: 'GlobalCorp Solutions',
    avatar: '🤝',
    text: 'We’re thrilled to announce our new culture of TOGETHERNESS! #Synergy #Family #Hands #SoManyHands',
    image: { name: 'slop-synergy', alt: 'AI-generated stock photo of office workers in a handshake with far too many hands' },
    reactions: '👍 14 · 💬 1',
    comments: ['whose hand is that'],
  },
]
