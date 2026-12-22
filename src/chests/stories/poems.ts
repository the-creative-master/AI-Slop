export interface Poem {
  id: string
  title: string
  by: string
  machine: boolean
  lines: string
  note: string
}

// The human poems are public domain. The machine poems were written by AI for this site.
export const POEMS: Poem[] = [
  {
    id: 'november',
    title: 'November Night',
    by: 'Adelaide Crapsey, 1915',
    machine: false,
    lines: 'Listen…\nWith faint dry sound,\nLike steps of passing ghosts,\nThe leaves, frost-crisp’d, break from the trees\nAnd fall.',
    note: 'Crapsey invented a five-line form, the cinquain. This is one of the best.',
  },
  {
    id: 'horizon',
    title: 'I saw a man pursuing the horizon',
    by: 'Stephen Crane, 1895',
    machine: false,
    lines: 'I saw a man pursuing the horizon;\nRound and round they sped.\nI was disturbed at this;\nI accosted the man.\n“It is futile,” I said,\n“You can never —”\n\n“You lie,” he cried,\nAnd ran on.',
    note: 'Crane also wrote The Red Badge of Courage.',
  },
  {
    id: 'presentiment',
    title: 'Presentiment',
    by: 'Emily Dickinson (1830–1886)',
    machine: false,
    lines: 'Presentiment is that long shadow on the lawn\nIndicative that suns go down;\nThe notice to the startled grass\nThat darkness is about to pass.',
    note: 'Dickinson wrote nearly 1,800 poems. Very few were published in her lifetime.',
  },
  {
    id: 'look',
    title: 'The Look',
    by: 'Sara Teasdale, 1915',
    machine: false,
    lines: 'Strephon kissed me in the spring,\n    Robin in the fall,\nBut Colin only looked at me\n    And never kissed at all.\n\nStrephon’s kiss was lost in jest,\n    Robin’s lost in play,\nBut the kiss in Colin’s eyes\n    Haunts me night and day.',
    note: 'In 1918 Teasdale won the award now counted as the first Pulitzer Prize for Poetry.',
  },
  {
    id: 'dust',
    title: 'Dust of Snow',
    by: 'Robert Frost, 1923',
    machine: false,
    lines: 'The way a crow\nShook down on me\nThe dust of snow\nFrom a hemlock tree\n\nHas given my heart\nA change of mood\nAnd saved some part\nOf a day I had rued.',
    note: 'One sentence, eight short lines, a whole mood turned around.',
  },
  {
    id: 'strove',
    title: 'I strove with none',
    by: 'Walter Savage Landor, 1849',
    machine: false,
    lines: 'I strove with none, for none was worth my strife:\nNature I loved, and, next to Nature, Art:\nI warm’d both hands before the fire of Life;\nIt sinks; and I am ready to depart.',
    note: 'Landor was famous for his quarrels, which makes the first line funnier.',
  },
  {
    id: 'kettle',
    title: 'Kettle',
    by: 'AI, written for this site',
    machine: true,
    lines: 'The kettle does not know it sings,\nit only knows the flame,\nand all the little rising things\nit cannot keep or name.',
    note: 'The “little rising things” are bubbles.',
  },
  {
    id: 'tin',
    title: 'The Sewing Tin',
    by: 'AI, written for this site',
    machine: true,
    lines: 'In my mother’s sewing tin:\nthree buttons from coats\nwe no longer own,\na thimble,\na key to nothing,\nand one grey hair\nwound round a needle,\nas though she only set it down\nto answer the door.',
    note: 'It never says she has died. The needle does that.',
  },
  {
    id: 'pears',
    title: 'Pears',
    by: 'AI, written for this site',
    machine: true,
    lines: 'I planted pears I shall not live to eat,\nand set the bench where later lovers meet.\nMay some young stranger, sticky to the chin,\nnot know my name, and bite the summer in.',
    note: 'An epitaph disguised as gardening.',
  },
  {
    id: 'moon',
    title: 'Where She Was Born',
    by: 'AI, written for this site',
    machine: true,
    lines: 'I asked the moon where she was born.\n“Right where you were,” she said.\n“We were one stone until the blow\nthat flung me overhead.”',
    note: 'Real science in a nursery rhyme: the Moon likely formed from debris of a giant collision with the early Earth.',
  },
  {
    id: 'frost',
    title: 'First Frost',
    by: 'AI, written for this site',
    machine: true,
    lines: 'First frost:\nthe garden hose\nlies stiff as a sleeping snake.\nI coil it softly, so it won’t\nawake.',
    note: 'A nod to Crapsey’s five-line form.',
  },
  {
    id: 'plums',
    title: 'Plums',
    by: 'AI, written for this site',
    machine: true,
    lines: 'I wrote to you in August when\nthe plums were at their best.\nI meant to send you some. I ate\na few. The wasps had the rest.',
    note: 'A cheerful apology.',
  },
]
