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
    kind: 'real',
    year: '2025',
    headline: 'A $440,000 government report cited books that don’t exist.',
    visual: (
      <div className="mock mock-report">
        <p className="mock-doc">Targeted Compliance Framework Assurance Review</p>
        <ul>
          <li>
            <span>
              Crawford, L. B. — <em>The Rule of Law and Administrative Justice in the Welfare State</em>
            </span>
            <b>doesn’t exist</b>
          </li>
          <li>
            <span>“Deanna Amato v Commonwealth” — a four-line quote</span>
            <b>invented</b>
          </li>
          <li>
            <span>Azure OpenAI GPT-4o, used to write it</span>
            <b>disclosed later</b>
          </li>
        </ul>
        <small>Deloitte repaid the final instalment of the contract.</small>
      </div>
    ),
    source: {
      label: 'Ars Technica',
      url: 'https://arstechnica.com/ai/2025/10/deloitte-will-refund-australian-government-for-ai-hallucination-filled-report/',
    },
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
    kind: 'real',
    year: '2023',
    headline: 'Foraging guides sold advice that could kill: taste a mushroom to identify it.',
    visual: (
      <div className="mock mock-shop">
        <div className="thumb">📖</div>
        <div>
          <p className="name">The Supreme Mushrooms Books Field Guide of the South-West</p>
          <p className="stars">★★★★★ · 4,102 ratings</p>
          <p className="warn">“Identify by smell and taste.”</p>
          <span className="cart">Add to cart</span>
        </div>
      </div>
    ),
    source: {
      label: 'The Guardian',
      url: 'https://www.theguardian.com/technology/2023/sep/01/mushroom-pickers-urged-to-avoid-foraging-books-on-amazon-that-appear-to-be-written-by-ai',
    },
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
    kind: 'real',
    year: '2024',
    headline: 'A news app with 50 million users published a shooting that never happened.',
    visual: (
      <div className="mock mock-news">
        <p className="mock-kicker">New Jersey Insight</p>
        <h4>Christmas Day Tragedy Strikes Bridgeton, New Jersey</h4>
        <p className="mock-body">A “local resident” was found dead on West Broad Street, the article said.</p>
        <p className="mock-false">Bridgeton police: “entirely false.”</p>
        <small>At least 40 misleading or erroneous stories since 2021, Reuters found.</small>
      </div>
    ),
    source: {
      label: 'Ars Technica',
      url: 'https://arstechnica.com/tech-policy/2024/06/top-news-app-caught-sharing-fake-ai-news-based-on-ai-summaries/',
    },
  },
  {
    kind: 'real',
    year: '2024',
    headline: 'One AI image post reached 40 million people. Almost none of them followed the page.',
    visual: (
      <div className="mock mock-feed">
        <p className="mock-kicker">Cafehailee · AI-generated kitchen</p>
        <div className="mock-img" aria-hidden="true">
          🏝️
        </div>
        <p className="mock-big">40,000,000 views</p>
        <small>125 pages studied, median 81,000 followers each.</small>
      </div>
    ),
    source: {
      label: 'HKS Misinformation Review',
      url: 'https://misinforeview.hks.harvard.edu/article/how-spammers-and-scammers-leverage-ai-generated-images-on-facebook-for-audience-growth/',
    },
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
    kind: 'parody',
    author: 'History Daily',
    avatar: '🏛️',
    text: 'George Washington, but make him sparkle ✨ This is what he would have wanted. Share if you love history 🇺🇸',
    reactions: '👍 88K · 💬 4,100',
    comments: ['He would have wanted this', 'Founding father of sparkle', 'the teeth though'],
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
  {
    kind: 'parody',
    author: 'Mindset Legacy',
    avatar: '🌊',
    text: 'The ocean doesn’t try. It just arrives. 🌊\n\nA millionaire told me this once.\n\nHere are 9 lessons the ocean taught me about closing deals. 🧵',
    reactions: '👏 12,004 · 901 comments',
    comments: ['This resonates', 'Big ocean energy', 'lesson 4 changed my life'],
  },
  {
    kind: 'parody',
    author: 'Ayla ✨ Lifestyle',
    avatar: '🤖',
    text: 'Meet Ayla, 24 ✨ a lifestyle influencer who doesn’t eat, sleep, or technically exist. Link in bio for her new skincare line 💕',
    reactions: '👍 210K · 💬 8,900',
    comments: ['She’s so real', 'Just bought the serum', 'whose hand is that'],
  },
  {
    kind: 'parody',
    author: 'GlobalCorp Solutions',
    avatar: '🥬',
    text: 'We asked AI to write our company values. Day one and we already feel seen.\n\n🥬 Synergy\n🥬 Disruption\n🥬 Family\n🥬 Lettuce\n\n#Values #Synergy',
    reactions: '👏 3,102 · 412 comments',
    comments: ['Lettuce is a value', 'This resonates', 'whose hand is that'],
  },
  {
    kind: 'parody',
    author: 'Healing With Ayla',
    avatar: '🌙',
    text: 'My AI therapist told me to text my ex at 3am and honestly? It’s giving wisdom. 🌙\n\nIt also said I have “delusions of competence” but we’re working on it.',
    reactions: '❤️ 44K · 💬 1,200',
    comments: ['It said that to me too', 'This is so real', 'block the therapist'],
  },
  {
    kind: 'parody',
    author: 'History Daily',
    avatar: '⚔️',
    text: 'POV: you’re a medieval blacksmith and a time traveller just handed you a fidget spinner ⚔️🌀\n\nHe said it’s “disruptive”. We don’t know what that means.',
    reactions: '👍 61K · ↗ 30K',
    comments: ['Disruptive', 'the spinner has 14 fingers', 'SUCCESSS'],
  },
  {
    kind: 'parody',
    author: 'Dream Venues',
    avatar: '💍',
    text: 'This AI-generated wedding venue has 4.9 stars from 2,300 reviews 😍 The walls are a little wrong but the vibes are immaculate. Book now 💍',
    reactions: '👍 9,800 · 💬 640',
    comments: ['The stairs go nowhere', 'booked it', 'whose hand is that'],
  },
]
