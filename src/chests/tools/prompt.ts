export interface PictureBrief {
  subject: string
  detail: string
  action: string
  style: string
  light: string
  framing: string
  noText: boolean
}

export interface WritingBrief {
  task: string
  reader: string
  facts: string
  tone: string
  length: string
  noInventing: boolean
  askFirst: boolean
}

const clean = (s: string) => s.trim().replace(/[.\s]+$/, '')
const capital = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s)
const sentences = (parts: string[]) =>
  parts
    .map(clean)
    .filter(Boolean)
    .map((p) => `${capital(p)}.`)
    .join(' ')

export function picturePrompt(b: PictureBrief): string {
  if (!clean(b.subject)) return ''
  const scene = [clean(b.subject), clean(b.detail), clean(b.action)].filter(Boolean).join(', ')
  const look = [b.style, b.light, b.framing].map(clean).filter(Boolean).join(', ')
  return sentences([scene, look, b.noText ? 'No text or lettering' : ''])
}

export function writingPrompt(b: WritingBrief): string {
  if (!clean(b.task)) return ''
  return sentences([
    `Write ${clean(b.task)}`,
    clean(b.reader) && `It is for ${clean(b.reader)}`,
    clean(b.facts) && `Include these facts: ${clean(b.facts).replace(/\s*\n\s*/g, '; ')}`,
    clean(b.tone) && `Tone: ${clean(b.tone)}`,
    clean(b.length) && `Length: ${clean(b.length)}`,
    'Use plain words and no filler',
    b.noInventing ? 'Do not invent any names, numbers or facts I did not give you' : '',
    b.askFirst ? 'If something important is missing, ask me before you write' : '',
  ])
}

/** How much of the brief has been filled in, from 0 to 1. */
export function specificity(values: string[]): number {
  return values.filter((v) => v.trim()).length / values.length
}
