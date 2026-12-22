export interface Swatch {
  hex: string
  share: number
}

type RGB = [number, number, number]

const distance = (a: RGB, b: RGB) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2
const hex = (c: RGB) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`

/** k-means over RGBA pixel data. Deterministic: seeds are chosen farthest-first. */
export function palette(data: Uint8ClampedArray, k = 5): Swatch[] {
  const pixels: RGB[] = []
  for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 127) pixels.push([data[i], data[i + 1], data[i + 2]])
  if (!pixels.length) return []

  const mean: RGB = [0, 0, 0]
  for (const p of pixels) for (let c = 0; c < 3; c++) mean[c] += p[c] / pixels.length
  const centres: RGB[] = [pixels.reduce((best, p) => (distance(p, mean) < distance(best, mean) ? p : best))]
  const nearest = pixels.map((p) => distance(p, centres[0]))
  while (centres.length < k) {
    let far = 0
    for (let i = 1; i < pixels.length; i++) if (nearest[i] > nearest[far]) far = i
    if (nearest[far] === 0) break // fewer than k distinct colours
    centres.push(pixels[far])
    pixels.forEach((p, i) => (nearest[i] = Math.min(nearest[i], distance(p, pixels[far]))))
  }

  let counts: number[] = []
  for (let round = 0; round < 12; round++) {
    const sums = centres.map(() => [0, 0, 0])
    counts = centres.map(() => 0)
    for (const p of pixels) {
      let best = 0
      for (let i = 1; i < centres.length; i++) if (distance(p, centres[i]) < distance(p, centres[best])) best = i
      counts[best]++
      for (let c = 0; c < 3; c++) sums[best][c] += p[c]
    }
    centres.forEach((_, i) => {
      if (counts[i]) centres[i] = sums[i].map((s) => s / counts[i]) as RGB
    })
  }

  return centres
    .map((c, i) => ({ hex: hex(c), share: counts[i] / pixels.length }))
    .filter((s) => s.share > 0)
    .sort((a, b) => b.share - a.share)
}

/** Black or white, whichever reads better on the given colour. */
export function inkFor(colour: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16))
  return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? '#14102a' : '#ffffff'
}
