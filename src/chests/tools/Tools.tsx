import { useState } from 'react'
import ChestPage from '../../components/ChestPage'
import PalettePicker from './PalettePicker'
import PromptBuilder from './PromptBuilder'
import SlopDetector from './SlopDetector'
import './tools.css'

const TOOLS = [
  { id: 'detector', label: 'Slop Detector', Component: SlopDetector },
  { id: 'ask', label: 'Better Ask', Component: PromptBuilder },
  { id: 'palette', label: 'Palette Picker', Component: PalettePicker },
] as const

export default function Tools() {
  const [current, setCurrent] = useState<(typeof TOOLS)[number]['id']>('detector')

  return (
    <ChestPage id="tools" lede="Three small tools, coded by AI. No sign-up, no uploads: they run right here in your browser.">
      <div className="tabs" role="tablist" aria-label="Choose a tool">
        {TOOLS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={current === t.id} className="tab" onClick={() => setCurrent(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      {/* All three stay mounted so switching tabs keeps what you typed. */}
      {TOOLS.map(({ id, Component }) => (
        <div key={id} role="tabpanel" hidden={current !== id}>
          <Component />
        </div>
      ))}
    </ChestPage>
  )
}
