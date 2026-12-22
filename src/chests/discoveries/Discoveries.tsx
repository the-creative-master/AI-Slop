import { useState } from 'react'
import ChestPage from '../../components/ChestPage'
import { DISCOVERIES, type Discovery } from './discoveries'
import ScrollLens from './ScrollLens'
import './discoveries.css'

export default function Discoveries() {
  const [picks, setPicks] = useState<Record<string, number>>({})
  const answered = DISCOVERIES.filter((d) => d.id in picks)
  const right = answered.filter((d) => picks[d.id] === d.answer).length

  return (
    <ChestPage id="discoveries" lede="Real things AI helped people do. Guess first, then see what happened, including the fine print.">
      <ol className="finds">
        {DISCOVERIES.map((d) => (
          <li key={d.id}>
            <Find discovery={d} pick={picks[d.id]} onPick={(i) => setPicks({ ...picks, [d.id]: i })} />
          </li>
        ))}
      </ol>
      {answered.length === DISCOVERIES.length && (
        <p className="finds-score" role="status">
          You guessed {right} of {DISCOVERIES.length}. None of these came from typing “make something cool” and hoping.
        </p>
      )}
    </ChestPage>
  )
}

function Find({ discovery: d, pick, onPick }: { discovery: Discovery; pick: number | undefined; onPick: (i: number) => void }) {
  const open = pick !== undefined

  return (
    <article className={`find${open ? ' open' : ''}`}>
      <p className="find-meta">
        {d.field} · {d.year}
      </p>
      <h2>{d.question}</h2>
      <div className="options" role="group" aria-label="Your guess">
        {d.options.map((option, i) => (
          <button
            key={option}
            type="button"
            disabled={open}
            className={open ? (i === d.answer ? 'right' : i === pick ? 'wrong' : '') : ''}
            onClick={() => onPick(i)}
          >
            {open && i === d.answer && <span aria-label="Correct answer:">✓ </span>}
            {open && i === pick && i !== d.answer && <span aria-label="Your guess:">✗ </span>}
            {option}
          </button>
        ))}
      </div>

      {open && (
        <div className="find-reveal">
          <h3>{d.title}</h3>
          <p>{d.story}</p>
          {d.id === 'scroll' && <ScrollLens />}
          <p className="fine">
            <strong>The fine print:</strong> {d.finePrint}
          </p>
          <a href={d.source.url} target="_blank" rel="noreferrer">
            Source: {d.source.label} ↗
          </a>
        </div>
      )}
    </article>
  )
}
