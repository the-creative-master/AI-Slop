import { useState } from 'react'
import { copyText } from '../../lib/util'
import { picturePrompt, specificity, writingPrompt, type PictureBrief, type WritingBrief } from './prompt'

const STYLES = ['oil portrait', 'watercolor', 'claymation', 'linocut print', 'retro travel poster', 'macro photograph', 'pencil sketch']
const LIGHT = ['golden hour light', 'soft lamplight', 'stormy sky', 'misty morning', 'neon night', 'bright noon']
const FRAMING = ['close-up', 'wide view', 'seen from above', 'square composition']
const TONES = ['warm', 'direct', 'formal', 'funny']
const LENGTHS = ['three sentences', 'under 150 words', 'one page']

const PICTURE: PictureBrief = { subject: '', detail: '', action: '', style: '', light: '', framing: '', noText: true }
const WRITING: WritingBrief = { task: '', reader: '', facts: '', tone: '', length: '', noInventing: true, askFirst: true }

export default function PromptBuilder() {
  const [mode, setMode] = useState<'picture' | 'writing'>('picture')
  const [picture, setPicture] = useState(PICTURE)
  const [writing, setWriting] = useState(WRITING)
  const [copied, setCopied] = useState(false)

  const p = (patch: Partial<PictureBrief>) => {
    setPicture({ ...picture, ...patch })
    setCopied(false)
  }
  const w = (patch: Partial<WritingBrief>) => {
    setWriting({ ...writing, ...patch })
    setCopied(false)
  }

  const prompt = mode === 'picture' ? picturePrompt(picture) : writingPrompt(writing)
  const filled =
    mode === 'picture'
      ? specificity([picture.subject, picture.detail, picture.action, picture.style, picture.light, picture.framing])
      : specificity([writing.task, writing.reader, writing.facts, writing.tone, writing.length])

  return (
    <section className="tool">
      <h2>Better Ask</h2>
      <p className="tool-help">Good output starts with a good request. Fill in what you can, then paste it into any AI.</p>
      <div className="mode" role="group" aria-label="What are you making?">
        <button type="button" className="btn btn-small" aria-pressed={mode === 'picture'} onClick={() => setMode('picture')}>
          A picture
        </button>
        <button type="button" className="btn btn-small" aria-pressed={mode === 'writing'} onClick={() => setMode('writing')}>
          Some writing
        </button>
      </div>

      {mode === 'picture' ? (
        <div className="fields">
          <Field label="What is it?" placeholder="an old lighthouse cat" value={picture.subject} onChange={(subject) => p({ subject })} />
          <Field label="One detail only you would think of" placeholder="with one notched ear" value={picture.detail} onChange={(detail) => p({ detail })} />
          <Field label="What’s happening?" placeholder="asleep on a coil of rope beside a lantern" value={picture.action} onChange={(action) => p({ action })} />
          <Chips label="Style" options={STYLES} value={picture.style} onChange={(style) => p({ style })} />
          <Chips label="Light" options={LIGHT} value={picture.light} onChange={(light) => p({ light })} />
          <Chips label="Framing" options={FRAMING} value={picture.framing} onChange={(framing) => p({ framing })} />
          <Check label="No text in the picture" checked={picture.noText} onChange={(noText) => p({ noText })} />
        </div>
      ) : (
        <div className="fields">
          <Field label="What do you need written?" placeholder="an email asking for two more days" value={writing.task} onChange={(task) => w({ task })} />
          <Field label="Who will read it?" placeholder="my professor, who is strict but fair" value={writing.reader} onChange={(reader) => w({ reader })} />
          <Field label="Facts it must include" placeholder="the lab was closed Monday; I can submit Friday" value={writing.facts} onChange={(facts) => w({ facts })} />
          <Chips label="Tone" options={TONES} value={writing.tone} onChange={(tone) => w({ tone })} />
          <Chips label="Length" options={LENGTHS} value={writing.length} onChange={(length) => w({ length })} />
          <Check label="Don’t let it make things up" checked={writing.noInventing} onChange={(noInventing) => w({ noInventing })} />
          <Check label="Have it ask me questions first" checked={writing.askFirst} onChange={(askFirst) => w({ askFirst })} />
        </div>
      )}

      <div className="gauge good">
        <div className="gauge-fill" style={{ width: `${filled * 100}%` }} />
      </div>
      <p className="gauge-label">
        <b>{filled < 0.35 ? 'Still vague' : filled < 0.75 ? 'Getting specific' : 'Very clear'}</b>
      </p>

      <div className="ticket">
        <span>Your prompt</span>
        <p>{prompt || (mode === 'picture' ? 'Start with “What is it?”' : 'Start with what you need written.')}</p>
        <button type="button" className="btn btn-small" disabled={!prompt} onClick={async () => setCopied(await copyText(prompt))}>
          {copied ? 'Copied ✓' : 'Copy prompt'}
        </button>
      </div>
    </section>
  )
}

function Field({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type="text" value={value} placeholder={`e.g. ${placeholder}`} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

function Chips({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="field" role="group" aria-label={label}>
      <span>{label}</span>
      <div className="chips">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(value === o ? '' : o)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}
