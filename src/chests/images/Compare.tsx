import { useState } from 'react'
import { img } from '../../lib/util'
import { COMPARE } from './gallery'

export default function Compare() {
  const [split, setSplit] = useState(30)

  return (
    <section className="compare" aria-labelledby="compare-title">
      <h2 id="compare-title">Same AI. Different care.</h2>
      <p>Drag the slider. On one side, two words. On the other, somebody who knew what they wanted.</p>
      <div className="compare-stage" style={{ ['--split' as string]: `${split}%` }}>
        <img src={img(COMPARE.careful.name)} alt="An AI painting of an old cat asleep beside a lantern" />
        <img className="over" src={img(COMPARE.lazy.name)} alt="A quick AI image of a cat" />
        <span className="handle" aria-hidden="true" />
        <input type="range" min={0} max={100} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-label="Compare the two cats" />
      </div>
      <div className="compare-prompts">
        <div className="ticket">
          <span>Left · the lazy order</span>
          <p>{COMPARE.lazy.prompt}</p>
        </div>
        <div className="ticket">
          <span>Right · the careful one</span>
          <p>{COMPARE.careful.prompt}</p>
        </div>
      </div>
      <p className="compare-note">The careful order asked for a notched ear, a coil of rope, a brass lantern and dusk light. See how
        many turned up.</p>
    </section>
  )
}
