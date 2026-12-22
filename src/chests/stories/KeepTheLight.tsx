import { useState } from 'react'
import { load, save } from '../../lib/storage'
import { img } from '../../lib/util'
import { ENDINGS, SCENES, START } from './adventure'

const KEY = 'ai-slop:endings'

const loadEndings = () => {
  const raw = load(KEY)
  return Array.isArray(raw) ? ENDINGS.filter((e) => raw.includes(e)) : []
}

export default function KeepTheLight() {
  const [sceneId, setSceneId] = useState(START)
  const [found, setFound] = useState<string[]>(loadEndings)
  const scene = SCENES[sceneId]

  function go(to: string) {
    const ending = SCENES[to].ending
    if (ending && !found.includes(ending)) {
      const next = [...found, ending]
      setFound(next)
      save(KEY, next)
    }
    setSceneId(to)
  }

  return (
    <div className="adventure">
      <h2>Keep the Light</h2>
      <img src={img('octopus-sm')} alt="An orange octopus knits a striped scarf beside a lighthouse lamp during a storm" />
      <div className="adventure-scene" aria-live="polite" key={sceneId}>
        {scene.ending && <p className="ending-badge">Ending: {scene.ending}</p>}
        <p>{scene.text}</p>
        <div className="choices">
          {scene.choices?.map((c) => (
            <button key={c.to} type="button" className="btn" onClick={() => go(c.to)}>
              {c.label}
            </button>
          ))}
          {!scene.choices && (
            <button type="button" className="btn btn-gold" onClick={() => setSceneId(START)}>
              Weather another storm
            </button>
          )}
        </div>
      </div>
      <p className="endings-count">
        Endings found: {found.length} of {ENDINGS.length}
      </p>
    </div>
  )
}
