import { useState } from 'react'
import { shuffle } from '../../lib/util'
import { POEMS, type Poem } from './poems'

const PER_SIDE = 3

interface Answer {
  poem: Poem
  liked: boolean
  guessedMachine: boolean
}

/** Three of each, mixed, preferring poems the reader hasn't met yet. */
export function dealRound(seen: ReadonlySet<string> = new Set(), random: () => number = Math.random): Poem[] {
  const side = (machine: boolean) =>
    shuffle(POEMS.filter((p) => p.machine === machine), random)
      .sort((a, b) => Number(seen.has(a.id)) - Number(seen.has(b.id)))
      .slice(0, PER_SIDE)
  return shuffle([...side(true), ...side(false)], random)
}

export default function PoemTest() {
  const [round, setRound] = useState(() => dealRound())
  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set())
  const [answers, setAnswers] = useState<Answer[]>([])
  const [liked, setLiked] = useState<boolean | null>(null)
  const [revealed, setRevealed] = useState(false)

  const index = revealed ? answers.length - 1 : answers.length
  const poem = round[index]

  function guess(guessedMachine: boolean) {
    setAnswers([...answers, { poem, liked: liked!, guessedMachine }])
    setRevealed(true)
  }

  function next() {
    setRevealed(false)
    setLiked(null)
  }

  function restart() {
    const nowSeen = new Set([...seen, ...round.map((p) => p.id)])
    setSeen(nowSeen)
    setRound(dealRound(nowSeen))
    setAnswers([])
    setLiked(null)
    setRevealed(false)
  }

  if (!revealed && answers.length === round.length) return <Results answers={answers} onRestart={restart} />

  const last = answers[answers.length - 1]
  const correct = revealed && last.guessedMachine === poem.machine

  return (
    <div className="poem-test">
      <p className="poem-progress">
        Poem {index + 1} of {round.length}
      </p>
      <blockquote className="poem" key={poem.id}>
        {poem.lines}
      </blockquote>

      {!revealed ? (
        <>
          <fieldset>
            <legend>1. Did it do anything for you?</legend>
            <button type="button" className="btn" aria-pressed={liked === true} onClick={() => setLiked(true)}>
              💛 Yes
            </button>
            <button type="button" className="btn" aria-pressed={liked === false} onClick={() => setLiked(false)}>
              Not really
            </button>
          </fieldset>
          <fieldset disabled={liked === null}>
            <legend>2. Who wrote it?</legend>
            <button type="button" className="btn" onClick={() => guess(false)}>
              🧑 A person
            </button>
            <button type="button" className="btn" onClick={() => guess(true)}>
              🤖 A machine
            </button>
          </fieldset>
        </>
      ) : (
        <div className={`reveal ${correct ? 'right' : 'wrong'}`} role="status">
          <p className="verdict-line">{correct ? 'You got it.' : 'Fooled you.'}</p>
          <p>
            <strong>“{poem.title}”</strong>: {poem.by}
          </p>
          <p className="reveal-note">{poem.note}</p>
          <button type="button" className="btn btn-gold" onClick={next}>
            {answers.length === round.length ? 'See my results' : 'Next poem →'}
          </button>
        </div>
      )}
    </div>
  )
}

function Results({ answers, onRestart }: { answers: Answer[]; onRestart: () => void }) {
  const correct = answers.filter((a) => a.guessedMachine === a.poem.machine).length
  const likedMachine = answers.filter((a) => a.poem.machine && a.liked).length
  const likedHuman = answers.filter((a) => !a.poem.machine && a.liked).length

  const verdict =
    likedMachine > likedHuman
      ? 'You liked the machine’s poems more than the classics.'
      : likedMachine === likedHuman
        ? 'Your heart couldn’t separate the machine from the classics.'
        : 'You favoured the classics. Fair: they’ve had a century of practice.'

  return (
    <div className="results">
      <h2>{verdict}</h2>
      <div className="score-row">
        <div>
          <b>
            {correct}/{answers.length}
          </b>
          <span>authors guessed right</span>
        </div>
        <div>
          <b>
            {likedMachine}/{PER_SIDE}
          </b>
          <span>machine poems moved you</span>
        </div>
        <div>
          <b>
            {likedHuman}/{PER_SIDE}
          </b>
          <span>human poems moved you</span>
        </div>
      </div>
      <p className="study">
        Six poems isn’t science, but this is: in a{' '}
        <a href="https://www.nature.com/articles/s41598-024-76900-1" target="_blank" rel="noreferrer">
          2024 study
        </a>
        , non-expert readers guessed whether a poem came from AI or a famous poet correctly only 46.6% of the time, which is
        worse than a coin flip. They also rated the AI poems higher for qualities like rhythm and beauty.
      </p>
      <button type="button" className="btn" onClick={onRestart}>
        Try six more
      </button>
    </div>
  )
}
