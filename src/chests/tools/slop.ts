// A filler-phrase highlighter. It can't tell who wrote something (nothing reliably can);
// it only points at wording that says little.

interface Rule {
  pattern: RegExp
  /** Replacement for the matched text. Omit to flag without rewriting. */
  fix?: string | ((match: string) => string)
  tip: string
}

const forms = (table: Record<string, string>) => (match: string) => table[match.toLowerCase().replace(/\s+/g, ' ')] ?? match

const RULES: Rule[] = [
  { pattern: /\bin today[’']s(?: (?:fast-paced|ever-evolving|ever-changing|digital|modern))* (?:world|landscape|age|era)\b,? ?/gi, fix: '', tip: 'Cut it. We know when it is.' },
  { pattern: /\bit(?:[’']s| is) (?:important|worth) (?:to note|noting|mentioning) that ?/gi, fix: '', tip: 'Cut it and just say the thing.' },
  { pattern: /\bit(?:[’']s| is) not (?:just|only|merely) [^.,;!?\n]{1,60}?(?:[,;.]|\s[—–-])\s*it(?:[’']s| is)\b/gi, tip: 'Skip the drum roll: say what it is.' },
  { pattern: /\b(?:delve|delves|delved|delving)(?: deep)?(?: into)?\b/gi, fix: forms({
    delve: 'dig', delves: 'digs', delved: 'dug', delving: 'digging',
    'delve deep': 'dig deep', 'delves deep': 'digs deep', 'delved deep': 'dug deep', 'delving deep': 'digging deep',
    'delve into': 'look at', 'delves into': 'looks at', 'delved into': 'looked at', 'delving into': 'looking at',
    'delve deep into': 'look closely at', 'delves deep into': 'looks closely at', 'delved deep into': 'looked closely at', 'delving deep into': 'looking closely at',
  }), tip: 'People usually just “look at” things.' },
  { pattern: /\bdeep dive\b/gi, fix: 'close look', tip: 'A close look will do.' },
  { pattern: /\b(?:a )?testament to\b/gi, fix: 'proof of', tip: '“Shows” or “proof of” is plainer.' },
  { pattern: /\b(?:rich )?tapestry of\b/gi, fix: 'mix of', tip: 'It’s rarely a tapestry.' },
  { pattern: /\b(?:leverage|leverages|leveraged|leveraging|utili[sz]e|utili[sz]es|utili[sz]ed|utili[sz]ing)\b/gi, fix: (m) => (/ing$/i.test(m) ? 'using' : /ed$/i.test(m) ? 'used' : /s$/i.test(m) ? 'uses' : 'use'), tip: '“Use” means the same.' },
  { pattern: /\b(?:unlock|unlocks|unlocked|unlocking) the (?:full )?(?:potential|power) of\b/gi, fix: (m) => (/^unlocking/i.test(m) ? 'using' : /^unlocked/i.test(m) ? 'used' : /^unlocks/i.test(m) ? 'uses' : 'use'), tip: 'Nothing is locked. Say “use”.' },
  { pattern: /\b(?:elevate|elevates|elevated|elevating)\b/gi, fix: forms({ elevate: 'improve', elevates: 'improves', elevated: 'improved', elevating: 'improving' }), tip: 'Say what gets better.' },
  { pattern: /\b(?:embark|embarks|embarked|embarking) on (?:a|an|this|our|your|the) journey\b/gi, fix: (m) => (/^embarking/i.test(m) ? 'starting' : /^embarked/i.test(m) ? 'started' : /^embarks/i.test(m) ? 'starts' : 'start'), tip: 'You can just start.' },
  { pattern: /\bnavigat(?:e|es|ed|ing) the complexities of\b/gi, fix: (m) => (/^navigating/i.test(m) ? 'dealing with' : /^navigated/i.test(m) ? 'dealt with' : /^navigates/i.test(m) ? 'deals with' : 'deal with'), tip: '“Deal with” is enough.' },
  { pattern: /\b(?:a )?(?:plethora|myriad) of\b/gi, fix: 'many', tip: '“Many”.' },
  { pattern: /\bseamlessly\b/gi, fix: 'smoothly', tip: 'Is it really seamless?' },
  { pattern: /\bseamless\b/gi, fix: 'smooth', tip: 'Is it really seamless?' },
  { pattern: /\brobust\b/gi, fix: 'strong', tip: '“Strong”, or say what it survives.' },
  { pattern: /\bcutting-edge\b/gi, fix: 'new', tip: '“New”, or say what’s new about it.' },
  { pattern: /\bgame[- ]changer\b/gi, fix: 'big change', tip: 'Say what actually changed.' },
  { pattern: /\brevolutioni[sz](?:e|es|ed)\b/gi, fix: (m) => (/ed$/i.test(m) ? 'changed' : /s$/i.test(m) ? 'changes' : 'change'), tip: 'Probably just “changes”.' },
  { pattern: /\bparadigm shift\b/gi, fix: 'big change', tip: '“Big change”.' },
  { pattern: /\bparadigm\b/gi, fix: 'model', tip: '“Model” or “idea”.' },
  { pattern: /\bsynerg(?:y|ies)\b/gi, fix: 'teamwork', tip: 'You mean teamwork.' },
  { pattern: /\bpivotal\b/gi, fix: 'key', tip: '“Key” is shorter.' },
  { pattern: /\bmeticulously\b/gi, fix: 'carefully', tip: '“Carefully”.' },
  { pattern: /\bmeticulous\b/gi, fix: 'careful', tip: '“Careful”.' },
  { pattern: /\b(?:furthermore|moreover)\b/gi, fix: 'also', tip: '“Also”, or nothing.' },
  { pattern: /\b(?:at the end of the day|needless to say|in conclusion)\b,? ?/gi, fix: '', tip: 'Cut it.' },
  { pattern: /\bin order to\b/gi, fix: 'to', tip: '“To” is enough.' },
  { pattern: /\bdue to the fact that\b/gi, fix: 'because', tip: '“Because”.' },
  { pattern: /\bat this point in time\b/gi, fix: 'now', tip: '“Now”.' },
  { pattern: /\bgoing forward\b/gi, fix: 'from now on', tip: 'All time goes forward.' },
  { pattern: /\b(?:thrilled|excited|delighted|humbled|proud) to (?:announce|share)\b/gi, fix: 'announcing', tip: 'The news can carry the excitement.' },
  { pattern: /\btype [“"']?amen[”"']?|\bshare if\b|\b99% (?:of people )?(?:will|won[’']t)\b|\bagree\?\s*👇/gi, tip: 'Engagement bait.' },
  { pattern: /(?:\p{Extended_Pictographic}\uFE0F?){3,}/gu, tip: 'One emoji is plenty.' },
  { pattern: /[!?]{2,}/g, fix: (m) => (m.includes('?') ? '?' : '!'), tip: 'One mark does the job.' },
]

export interface Finding {
  start: number
  end: number
  phrase: string
  replacement: string | null
  tip: string
}

const matchCase = (original: string, replacement: string) =>
  replacement && /^\p{Lu}/u.test(original) ? replacement[0].toUpperCase() + replacement.slice(1) : replacement

/** Non-overlapping findings in reading order. Longer matches win. */
export function findSlop(text: string): Finding[] {
  const all: Finding[] = []
  for (const rule of RULES) {
    for (const match of text.matchAll(rule.pattern)) {
      const phrase = match[0]
      const replacement = rule.fix === undefined ? null : typeof rule.fix === 'string' ? rule.fix : rule.fix(phrase)
      all.push({ start: match.index, end: match.index + phrase.length, phrase, replacement: replacement === null ? null : matchCase(phrase, replacement), tip: rule.tip })
    }
  }
  all.sort((a, b) => b.end - b.start - (a.end - a.start) || a.start - b.start)
  const kept: Finding[] = []
  for (const f of all) if (kept.every((k) => f.end <= k.start || f.start >= k.end)) kept.push(f)
  return kept.sort((a, b) => a.start - b.start)
}

export function tidy(text: string): string {
  let out = ''
  let cursor = 0
  let capitaliseNext = false
  const add = (chunk: string) => {
    if (capitaliseNext && /\p{L}/u.test(chunk)) {
      chunk = chunk.replace(/\p{L}/u, (c) => c.toUpperCase())
      capitaliseNext = false
    }
    out += chunk
  }
  for (const f of findSlop(text)) {
    if (f.replacement === null) continue
    add(text.slice(cursor, f.start))
    // Cutting the opening of a sentence means the next word now starts it.
    if (f.replacement === '' && /(^|[.!?\n]\s*)$/.test(out)) capitaliseNext = true
    add(f.replacement)
    cursor = f.end
  }
  add(text.slice(cursor))
  return out.replace(/ {2,}/g, ' ').replace(/ +([.,!?])/g, '$1')
}

export function score(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length
  if (!words) return 0
  return Math.min(100, Math.round((findSlop(text).length / Math.max(words, 30)) * 600))
}

export const label = (n: number) => (n === 0 ? 'Squeaky clean' : n < 25 ? 'A little gooey' : n < 60 ? 'Pretty sloppy' : 'Pure slop')

export const EXAMPLE =
  'In today’s fast-paced digital landscape, I am thrilled to announce that we delved into the rich tapestry of sandwiches. It’s not just lunch, it’s a paradigm shift!!! Furthermore, we will leverage our robust bread synergy in order to unlock the full potential of lettuce 🚀🚀🚀'
