// Original pieces written by AI for this site. Notation: "F#5:1.5" is a note and its length in beats,
// "-:1" is a rest, and "D4+F#4+A4:3" is a chord. Each string is one bar.

export type Instrument = 'bell' | 'harp' | 'pad' | 'reed' | 'tuba' | 'horn' | 'bass' | 'pluck' | 'goose' | 'kick' | 'snare'

export interface Track {
  instrument: Instrument
  bars: string[]
}

export interface Piece {
  id: string
  title: string
  mood: string
  about: string
  bpm: number
  beatsPerBar: number
  tracks: Track[]
  endless?: boolean
}

export interface Note {
  beat: number
  length: number
  midi: number
  instrument: Instrument
}

const STEPS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

export function toMidi(name: string): number {
  const match = /^([A-G])([#b]?)(-?\d)$/.exec(name)
  if (!match) throw new Error(`Not a note: "${name}"`)
  const [, letter, accidental, octave] = match
  return 12 * (Number(octave) + 1) + STEPS[letter] + (accidental === '#' ? 1 : accidental === 'b' ? -1 : 0)
}

export function parseBar(bar: string) {
  let beat = 0
  const notes: { beat: number; length: number; midi: number }[] = []
  for (const token of bar.trim().split(/\s+/)) {
    const [pitch, size] = token.split(':')
    const length = Number(size)
    if (!(length > 0)) throw new Error(`Bad length in "${token}"`)
    if (pitch !== '-') for (const name of pitch.split('+')) notes.push({ beat, length, midi: toMidi(name) })
    beat += length
  }
  return { notes, beats: beat }
}

export const totalBeats = (piece: Piece) => Math.max(...piece.tracks.map((t) => t.bars.length)) * piece.beatsPerBar

export const seconds = (piece: Piece) => (totalBeats(piece) * 60) / piece.bpm

export function notesOf(piece: Piece): Note[] {
  const notes: Note[] = []
  for (const track of piece.tracks) {
    track.bars.forEach((bar, i) => {
      for (const n of parseBar(bar).notes) notes.push({ ...n, beat: i * piece.beatsPerBar + n.beat, instrument: track.instrument })
    })
  }
  return notes.sort((a, b) => a.beat - b.beat)
}

const follow = (chords: string, patterns: Record<string, string>) =>
  chords
    .trim()
    .split(/\s+/)
    .map((c) => {
      if (!(c in patterns)) throw new Error(`No pattern for chord "${c}"`)
      return patterns[c]
    })

const rest = (bars: number, beats: number) => Array<string>(bars).fill(`-:${beats}`)

/* ---------- Lighthouse Nocturne ---------- */

const N_A = ['F#5:2 A5:1', 'F#5:1.5 E5:0.5 D5:1', 'B4:1 D5:1 G5:1', 'E5:2 -:1', 'F#5:2 A5:1', 'C#6:1.5 B5:0.5 A5:1', 'B5:1 A5:1 G5:1', 'A5:2 -:1']
const N_A2 = ['F#5:2 A5:1', 'F#5:1.5 E5:0.5 D5:1', 'B4:1 D5:1 G5:1', 'E5:2 A4:1', 'D5:1 F#5:1 A5:1', 'B5:2 G5:1', 'F#5:1 E5:1 C#5:1', 'D5:3']
const N_B = ['B5:1 A5:1 F#5:1', 'A5:2 C#5:1', 'D5:1 G5:1 B5:1', 'A5:3', 'G5:1.5 F#5:0.5 E5:1', 'F#5:2 D5:1', 'E5:1 G5:1 B5:1', 'A5:1 G5:1 E5:1']
const N_CHORDS = 'D Bm G A D Fsm G A7  D Bm G A D G A7 D  Bm Fsm G D Em Bm Em A7  D Bm G A D G A7 End'

const nocturne: Piece = {
  id: 'nocturne',
  title: 'Lighthouse Nocturne',
  mood: 'Slow and warm, for the night shift',
  about: 'A waltz for music box and soft strings, written for the octopus who keeps the light.',
  bpm: 76,
  beatsPerBar: 3,
  tracks: [
    { instrument: 'bell', bars: [...N_A, ...N_A2, ...N_B, ...N_A2.slice(0, 7), 'D5+F#5+A5:3'] },
    {
      instrument: 'harp',
      bars: follow(N_CHORDS, {
        D: 'D3:0.5 A3:0.5 D4:0.5 F#4:0.5 D4:0.5 A3:0.5',
        Bm: 'B2:0.5 F#3:0.5 B3:0.5 D4:0.5 B3:0.5 F#3:0.5',
        G: 'G2:0.5 D3:0.5 G3:0.5 B3:0.5 G3:0.5 D3:0.5',
        A: 'A2:0.5 E3:0.5 A3:0.5 C#4:0.5 A3:0.5 E3:0.5',
        Fsm: 'F#2:0.5 C#3:0.5 F#3:0.5 A3:0.5 F#3:0.5 C#3:0.5',
        A7: 'A2:0.5 E3:0.5 G3:0.5 C#4:0.5 G3:0.5 E3:0.5',
        Em: 'E2:0.5 B2:0.5 E3:0.5 G3:0.5 E3:0.5 B2:0.5',
        End: 'D3:0.5 A3:0.5 D4:0.5 F#4:1.5',
      }),
    },
    {
      instrument: 'pad',
      bars: [
        ...rest(8, 3),
        ...follow(N_CHORDS.trim().split(/\s+/).slice(8).join(' '), {
          D: 'D4+F#4+A4:3',
          Bm: 'B3+D4+F#4:3',
          G: 'B3+D4+G4:3',
          A: 'A3+C#4+E4:3',
          Fsm: 'A3+C#4+F#4:3',
          A7: 'G3+C#4+E4:3',
          Em: 'G3+B3+E4:3',
          End: 'D4+F#4+A4:3',
        }),
      ],
    },
  ],
}

/* ---------- March of the Capybara Senate ---------- */

const M_A = ['G4:0.75 G4:0.25 C5:1 E5:1 C5:1', 'D5:0.75 C5:0.25 B4:1 C5:1 G4:1', 'B4:0.75 C5:0.25 D5:1 F5:1 D5:1', 'E5:2 C5:1 -:1', 'A4:0.75 A4:0.25 C5:1 F5:1 A5:1', 'G5:1 E5:1 C5:1 E5:1', 'D5:0.75 E5:0.25 F#5:1 A5:1 F#5:1', 'G5:2 D5:1 -:1']
const M_A2 = [...M_A.slice(0, 5), 'G5:1 E5:1 C5:1 G4:1', 'B4:0.75 C5:0.25 D5:1 G4:1 B4:1', 'C5:2 -:2']
const M_GOOSE = ['A4:1 C5:1 E5:1 C5:1', 'B4:0.5 C5:0.5 B4:1 G#4:1 -:1', 'A4:1 C5:1 E5:1 A5:1', 'G#5:1.5 F5:0.5 E5:1 -:1', 'F5:0.75 E5:0.25 F5:1 A5:1 F5:1', 'E5:0.75 D5:0.25 E5:1 G5:1 E5:1', 'D5:1 F#5:1 A5:1 C6:1', 'B5:2 G5:1 -:1']
const M_CHORDS = 'C C G7 C F C D7 G7  C C G7 C F C G7 C  Am E7 Am E7 F C D7 G7  C C G7 C F C G7 End'

const march: Piece = {
  id: 'march',
  title: 'March of the Capybara Senate',
  mood: 'Pompous, then interrupted by a goose',
  about: 'Tuba, reeds and a snare for a very serious legislature. Listen for the Goose in the middle section.',
  bpm: 112,
  beatsPerBar: 4,
  tracks: [
    { instrument: 'reed', bars: [...M_A, ...M_A2, ...M_GOOSE, ...M_A2.slice(0, 7), 'C5:1 -:1 C6:1 -:1'] },
    {
      instrument: 'tuba',
      bars: follow(M_CHORDS, {
        C: 'C3:0.5 -:1.5 G2:0.5 -:1.5',
        G7: 'G2:0.5 -:1.5 D3:0.5 -:1.5',
        F: 'F2:0.5 -:1.5 C3:0.5 -:1.5',
        D7: 'D3:0.5 -:1.5 A2:0.5 -:1.5',
        Am: 'A2:0.5 -:1.5 E3:0.5 -:1.5',
        E7: 'E2:0.5 -:1.5 B2:0.5 -:1.5',
        End: 'C3:0.5 -:1.5 C2:0.5 -:1.5',
      }),
    },
    {
      instrument: 'horn',
      bars: follow(M_CHORDS, {
        C: '-:1 E4+G4:0.5 -:1.5 E4+G4:0.5 -:0.5',
        G7: '-:1 D4+F4:0.5 -:1.5 D4+F4:0.5 -:0.5',
        F: '-:1 F4+A4:0.5 -:1.5 F4+A4:0.5 -:0.5',
        D7: '-:1 C4+F#4:0.5 -:1.5 C4+F#4:0.5 -:0.5',
        Am: '-:1 C4+E4:0.5 -:1.5 C4+E4:0.5 -:0.5',
        E7: '-:1 D4+G#4:0.5 -:1.5 D4+G#4:0.5 -:0.5',
        End: '-:1 E4+G4+C5:0.5 -:2.5',
      }),
    },
    { instrument: 'kick', bars: [...Array<string>(31).fill('C2:1 -:1 C2:1 -:1'), 'C2:1 -:1 C2:1 -:1'] },
    {
      instrument: 'snare',
      bars: Array.from({ length: 32 }, (_, i) => (i % 8 === 7 && i < 31 ? '-:1 C4:1 -:1 C4:0.25 C4:0.25 C4:0.25 C4:0.25' : '-:1 C4:1 -:1 C4:1')),
    },
    {
      instrument: 'goose',
      bars: Array.from({ length: 32 }, (_, i) => ([17, 19, 31].includes(i) ? '-:3 A#4:0.5 -:0.5' : i === 23 ? '-:3 A#4:0.25 A#4:0.25 -:0.5' : '-:4')),
    },
  ],
}

/* ---------- Orbit ---------- */

const O_CHORDS = `${'Am F C G '.repeat(6)}End`
const O_TUNE = [
  'E5:2 C5:1 D5:1', 'E5:3 -:1', 'G5:2 E5:1 D5:1', 'D5:3 -:1', 'E5:2 A5:1 G5:1', 'A5:2 E5:2', 'G5:1.5 E5:0.5 C5:2', 'D5:4',
  'C6:2 B5:1 A5:1', 'A5:3 -:1', 'B5:2 G5:1 E5:1', 'D5:2 G5:2', 'A5:2 E5:2', 'F5:2 C5:2', 'E5:4', 'D5:2 B4:2',
]

const orbit: Piece = {
  id: 'orbit',
  title: 'Orbit',
  mood: 'Drifting, for thinking or working',
  about: 'Four chords going round like a planet, with a melody that arrives late and leaves quietly.',
  bpm: 92,
  beatsPerBar: 4,
  tracks: [
    { instrument: 'bell', bars: [...rest(8, 4), ...O_TUNE, 'A5:4'] },
    {
      instrument: 'pluck',
      bars: follow(O_CHORDS, {
        Am: 'A3:0.5 E4:0.5 A4:0.5 C5:0.5 B4:0.5 C5:0.5 A4:0.5 E4:0.5',
        F: 'F3:0.5 C4:0.5 F4:0.5 A4:0.5 E4:0.5 A4:0.5 F4:0.5 C4:0.5',
        C: 'C3:0.5 G3:0.5 E4:0.5 G4:0.5 B3:0.5 G4:0.5 E4:0.5 G3:0.5',
        G: 'G3:0.5 D4:0.5 G4:0.5 B4:0.5 A4:0.5 B4:0.5 G4:0.5 D4:0.5',
        End: 'A3:0.5 E4:0.5 A4:0.5 C5:0.5 E5:2',
      }),
    },
    { instrument: 'pad', bars: follow(O_CHORDS, { Am: 'A3+C4+E4:4', F: 'F3+A3+C4+E4:4', C: 'C4+E4+G4+B4:4', G: 'G3+B3+D4:4', End: 'A3+C4+E4:4' }) },
    { instrument: 'bass', bars: [...rest(4, 4), ...follow(O_CHORDS, { Am: 'A2:4', F: 'F2:4', C: 'C3:4', G: 'G2:4', End: 'A2:4' }).slice(4)] },
  ],
}

/* ---------- Endless Rain: composed by rule, so it never repeats ---------- */

export function endlessRain(seed: number, bars = 160): Piece {
  let s = seed | 0
  const random = () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const pick = <T>(items: T[]) => items[Math.floor(random() * items.length)]

  // A pentatonic scale has no sour intervals, so any walk along it sounds kind.
  const scale = ['F4', 'G4', 'A4', 'C5', 'D5', 'F5', 'G5', 'A5', 'C6']
  const chords = [
    { pad: 'F3+A3+C4+E4', bass: 'F2' },
    { pad: 'D3+F3+A3+C4', bass: 'D2' },
    { pad: 'A#2+D3+F3+A3', bass: 'A#1' },
    { pad: 'C3+F3+G3+C4', bass: 'C2' },
  ]

  let at = 4
  const melody: string[] = []
  const drops: string[] = []
  const pads: string[] = []
  const basses: string[] = []
  for (let bar = 0; bar < bars; bar++) {
    const chord = chords[Math.floor(bar / 2) % chords.length]
    pads.push(`${chord.pad}:4`)
    basses.push(`${chord.bass}:4`)

    const tune: string[] = []
    for (let beat = 0; beat < 4; ) {
      const length = Math.min(4 - beat, pick([0.5, 1, 1, 1.5, 2]))
      if (random() < 0.3) tune.push(`-:${length}`)
      else {
        at = Math.min(scale.length - 1, Math.max(0, at + pick([-2, -1, -1, 1, 1, 2])))
        tune.push(`${scale[at]}:${length}`)
      }
      beat += length
    }
    melody.push(tune.join(' '))
    drops.push(Array.from({ length: 8 }, () => (random() < 0.14 ? `${pick(['C6', 'D6', 'F6', 'G6', 'A6'])}:0.5` : '-:0.5')).join(' '))
  }

  return {
    id: 'rain',
    title: 'Endless Rain',
    mood: 'Never the same twice',
    about: 'Not a recording: a few lines of code compose it as you listen, so every play is new.',
    bpm: 66,
    beatsPerBar: 4,
    endless: true,
    tracks: [
      { instrument: 'bell', bars: melody },
      { instrument: 'harp', bars: drops },
      { instrument: 'pad', bars: pads },
      { instrument: 'bass', bars: basses },
    ],
  }
}

export const PIECES: Piece[] = [nocturne, march, orbit, endlessRain(1)]
