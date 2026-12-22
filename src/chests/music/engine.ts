// A tiny Web Audio synthesiser. Every sound is made here, live; there are no audio files.
import { notesOf, seconds, type Instrument, type Note, type Piece } from './score'

export interface Player {
  /** Seconds since the music started. */
  position: () => number
  stop: () => void
}

const LOOKAHEAD = 1.5 // generous, so background-tab timer throttling doesn't drop notes

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

export function play(piece: Piece, onEnd: () => void): Player {
  const ctx = new AudioContext()
  void ctx.resume()

  const output = ctx.createDynamicsCompressor()
  output.connect(ctx.destination)
  const dry = ctx.createGain()
  dry.gain.value = 0.8
  dry.connect(output)
  const reverb = ctx.createConvolver()
  reverb.buffer = impulse(ctx, 2.4)
  const wet = ctx.createGain()
  wet.gain.value = 0.3
  reverb.connect(wet).connect(output)

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  noise.getChannelData(0).forEach((_, i, data) => (data[i] = Math.random() * 2 - 1))

  const notes = notesOf(piece)
  const beat = 60 / piece.bpm
  const start = ctx.currentTime + 0.15
  const end = start + seconds(piece) + 2.5
  let next = 0

  const schedule = () => {
    while (next < notes.length && start + notes[next].beat * beat < ctx.currentTime + LOOKAHEAD) {
      const n = notes[next++]
      voice(ctx, n, start + n.beat * beat, n.length * beat, dry, reverb, noise)
    }
    if (ctx.currentTime > end) {
      stop()
      onEnd()
    }
  }

  let stopped = false
  const timer = window.setInterval(schedule, 100)
  function stop() {
    if (stopped) return
    stopped = true
    window.clearInterval(timer)
    void ctx.close()
  }
  schedule()

  return { position: () => Math.max(0, ctx.currentTime - start), stop }
}

function impulse(ctx: AudioContext, length: number) {
  const buffer = ctx.createBuffer(2, Math.floor(ctx.sampleRate * length), ctx.sampleRate)
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3
  }
  return buffer
}

interface Shape {
  type: OscillatorType
  ratio?: number
  level: number
  attack?: number
  /** Seconds to die away. Set for struck or plucked sounds. */
  decay?: number
  /** Seconds to fade after the note ends. Set for held sounds. */
  release?: number
  detune?: number
}

const VOICES: Record<Exclude<Instrument, 'kick' | 'snare' | 'goose'>, { parts: Shape[]; cutoff?: number; echo: number }> = {
  bell: { parts: [{ type: 'sine', level: 0.2, decay: 1.8 }, { type: 'sine', ratio: 2, level: 0.05, decay: 0.9 }, { type: 'sine', ratio: 4.2, level: 0.012, decay: 0.25 }], echo: 0.8 },
  harp: { parts: [{ type: 'triangle', level: 0.11, decay: 1.1 }, { type: 'sine', ratio: 2, level: 0.02, decay: 0.5 }], echo: 0.5 },
  pluck: { parts: [{ type: 'triangle', level: 0.12, decay: 0.7 }], cutoff: 2600, echo: 0.7 },
  pad: { parts: [{ type: 'sawtooth', level: 0.022, attack: 0.5, release: 0.9, detune: -7 }, { type: 'sawtooth', level: 0.022, attack: 0.5, release: 0.9, detune: 7 }], cutoff: 900, echo: 0.6 },
  bass: { parts: [{ type: 'sine', level: 0.16, attack: 0.03, release: 0.3 }, { type: 'triangle', ratio: 2, level: 0.035, attack: 0.03, release: 0.3 }], echo: 0.1 },
  reed: { parts: [{ type: 'square', level: 0.085, attack: 0.02, release: 0.07 }, { type: 'triangle', level: 0.07, attack: 0.02, release: 0.07 }], cutoff: 1900, echo: 0.3 },
  tuba: { parts: [{ type: 'sawtooth', level: 0.2, attack: 0.03, release: 0.12 }, { type: 'sine', level: 0.12, attack: 0.03, release: 0.12 }], cutoff: 430, echo: 0.2 },
  horn: { parts: [{ type: 'sawtooth', level: 0.04, attack: 0.02, release: 0.1 }], cutoff: 1200, echo: 0.4 },
}

function voice(ctx: AudioContext, note: Note, at: number, length: number, dry: AudioNode, reverb: AudioNode, noise: AudioBuffer) {
  const freq = hz(note.midi)
  const out = ctx.createGain()
  out.connect(dry)
  const send = ctx.createGain()
  send.gain.value = 0.25
  out.connect(send).connect(reverb)

  if (note.instrument === 'kick') {
    const osc = ctx.createOscillator()
    osc.frequency.setValueAtTime(150, at)
    osc.frequency.exponentialRampToValueAtTime(48, at + 0.14)
    out.gain.setValueAtTime(0.32, at)
    out.gain.exponentialRampToValueAtTime(0.001, at + 0.22)
    osc.connect(out)
    osc.start(at)
    osc.stop(at + 0.25)
    return
  }
  if (note.instrument === 'snare') {
    const source = ctx.createBufferSource()
    source.buffer = noise
    const filter = ctx.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.value = 1800
    out.gain.setValueAtTime(0.07, at)
    out.gain.exponentialRampToValueAtTime(0.001, at + 0.12)
    source.connect(filter).connect(out)
    source.start(at)
    source.stop(at + 0.15)
    return
  }
  if (note.instrument === 'goose') {
    const osc = ctx.createOscillator()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(freq * 1.1, at)
    osc.frequency.exponentialRampToValueAtTime(freq * 0.86, at + Math.min(length, 0.28))
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 1100
    filter.Q.value = 3.5
    out.gain.setValueAtTime(0.001, at)
    out.gain.exponentialRampToValueAtTime(0.4, at + 0.02)
    out.gain.exponentialRampToValueAtTime(0.001, at + Math.max(0.14, length))
    osc.connect(filter).connect(out)
    osc.start(at)
    osc.stop(at + length + 0.2)
    return
  }

  const { parts, cutoff, echo } = VOICES[note.instrument]
  send.gain.value = echo * 0.6
  let input: AudioNode = out
  if (cutoff) {
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = cutoff
    filter.connect(out)
    input = filter
  }
  for (const part of parts) {
    const osc = ctx.createOscillator()
    osc.type = part.type
    osc.frequency.value = freq * (part.ratio ?? 1)
    if (part.detune) osc.detune.value = part.detune
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, at)
    let stopAt: number
    if (part.decay) {
      env.gain.linearRampToValueAtTime(part.level, at + 0.005)
      env.gain.exponentialRampToValueAtTime(0.0001, at + part.decay)
      stopAt = at + part.decay + 0.05
    } else {
      const attack = Math.min(part.attack ?? 0.02, length * 0.5)
      const release = part.release ?? 0.1
      const hold = at + Math.max(attack, length * 0.92)
      env.gain.linearRampToValueAtTime(part.level, at + attack)
      env.gain.setValueAtTime(part.level, hold)
      env.gain.linearRampToValueAtTime(0, hold + release)
      stopAt = hold + release + 0.05
    }
    osc.connect(env).connect(input)
    osc.start(at)
    osc.stop(stopAt)
  }
}
