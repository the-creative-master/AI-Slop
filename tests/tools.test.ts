import { describe, expect, it } from 'vitest'
import { inkFor, palette } from '../src/chests/tools/palette'
import { picturePrompt, writingPrompt } from '../src/chests/tools/prompt'
import { EXAMPLE, findSlop, label, score, tidy } from '../src/chests/tools/slop'

describe('slop detector', () => {
  it('leaves plain writing alone', () => {
    const plain = 'The ferry leaves at nine. Bring a coat, because it gets cold on deck.'
    expect(findSlop(plain)).toEqual([])
    expect(tidy(plain)).toBe(plain)
    expect(score(plain)).toBe(0)
    expect(label(0)).toBe('Squeaky clean')
  })

  it('rewrites filler and keeps sentences capitalised', () => {
    expect(tidy('It’s important to note that cats sleep.')).toBe('Cats sleep.')
    expect(tidy('We delved into the data. Utilizing maps, we left.')).toBe('We looked at the data. Using maps, we left.')
    expect(tidy('In today’s fast-paced world, tea helps.')).toBe('Tea helps.')
  })

  it('flags without rewriting when there is no safe fix', () => {
    const found = findSlop('Type AMEN if you agree 🚀🚀🚀')
    expect(found).toHaveLength(2)
    expect(found.every((f) => f.replacement === null)).toBe(true)
  })

  it('rates the example as very sloppy, and tidying it helps a lot', () => {
    expect(score(EXAMPLE)).toBeGreaterThan(60)
    expect(score(tidy(EXAMPLE))).toBeLessThan(score(EXAMPLE) / 2)
    const found = findSlop(EXAMPLE)
    found.forEach((f, i) => expect(i === 0 || f.start >= found[i - 1].end).toBe(true))
  })
})

describe('prompt builder', () => {
  const blank = { subject: '', detail: '', action: '', style: '', light: '', framing: '', noText: true }

  it('needs a subject', () => {
    expect(picturePrompt(blank)).toBe('')
  })

  it('assembles a picture prompt', () => {
    expect(picturePrompt({ ...blank, subject: 'an old cat', detail: 'with one notched ear', style: 'oil portrait', light: 'soft lamplight' })).toBe(
      'An old cat, with one notched ear. Oil portrait, soft lamplight. No text or lettering.',
    )
  })

  it('assembles a writing prompt with guard rails', () => {
    const prompt = writingPrompt({ task: 'an email', reader: 'my boss.', facts: 'late\ntrain', tone: '', length: '', noInventing: true, askFirst: false })
    expect(prompt).toBe(
      'Write an email. It is for my boss. Include these facts: late; train. Use plain words and no filler. Do not invent any names, numbers or facts I did not give you.',
    )
  })
})

describe('palette', () => {
  it('finds the colours in order of how much they cover', () => {
    const pixels = [...Array(6).fill([200, 20, 20, 255]), ...Array(3).fill([20, 20, 200, 255]), [0, 0, 0, 0]].flat()
    expect(palette(new Uint8ClampedArray(pixels))).toEqual([
      { hex: '#c81414', share: 2 / 3 },
      { hex: '#1414c8', share: 1 / 3 },
    ])
  })

  it('copes with an empty picture and picks readable ink', () => {
    expect(palette(new Uint8ClampedArray())).toEqual([])
    expect(inkFor('#ffffff')).toBe('#14102a')
    expect(inkFor('#000000')).toBe('#ffffff')
  })
})
