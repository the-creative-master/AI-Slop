import { useState } from 'react'
import ChestPage from '../../components/ChestPage'
import { img } from '../../lib/util'
import KeepTheLight from './KeepTheLight'
import PoemTest from './PoemTest'
import { STORIES, type Story } from './stories'
import './stories.css'

type Tab = 'read' | 'choose' | 'guess'

const TABS: { id: Tab; label: string }[] = [
  { id: 'read', label: 'Short stories' },
  { id: 'choose', label: 'You choose' },
  { id: 'guess', label: 'Human or AI?' },
]

export default function Stories() {
  const [tab, setTab] = useState<Tab>('read')

  return (
    <ChestPage id="stories" lede="Written by AI, with care. Read one, steer one, then see if you can tell the difference.">
      <div className="tabs" role="tablist" aria-label="Kinds of story">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className="tab" onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      {tab === 'read' && <Library />}
      {tab === 'choose' && <KeepTheLight />}
      {tab === 'guess' && <PoemTest />}
    </ChestPage>
  )
}

function Library() {
  const [openId, setOpenId] = useState<string | null>(null)
  const index = STORIES.findIndex((s) => s.id === openId)

  if (index >= 0) {
    const story = STORIES[index]
    const next = STORIES[(index + 1) % STORIES.length]
    return (
      <Reader
        story={story}
        nextTitle={next.title}
        onBack={() => setOpenId(null)}
        onNext={() => {
          setOpenId(next.id)
          window.scrollTo({ top: 0 })
        }}
      />
    )
  }

  return (
    <ul className="shelf">
      {STORIES.map((s) => (
        <li key={s.id}>
          <button type="button" onClick={() => setOpenId(s.id)}>
            <img src={img(s.image === 'capybara' ? 'capybara-sm' : s.image)} alt="" loading="lazy" />
            <span className="shelf-kind">{s.kind}</span>
            <span className="shelf-title">{s.title}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function Reader({ story, nextTitle, onBack, onNext }: { story: Story; nextTitle: string; onBack: () => void; onNext: () => void }) {
  return (
    <article className="reader">
      <button type="button" className="btn btn-small" onClick={onBack}>
        ← All stories
      </button>
      <img src={img(story.image)} alt={story.alt} />
      <p className="shelf-kind">{story.kind}</p>
      <h2>{story.title}</h2>
      <div className="prose">
        {story.body.map((line, i) =>
          line.startsWith('## ') ? <h3 key={i}>{line.slice(3)}</h3> : <p key={i}>{emphasise(line)}</p>,
        )}
      </div>
      <p className="the-end">❧</p>
      <button type="button" className="btn" onClick={onNext}>
        Next: {nextTitle} →
      </button>
    </article>
  )
}

function emphasise(text: string) {
  return text.split(/(\*[^*]+\*)/).map((part, i) => (part.startsWith('*') && part.endsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part))
}
