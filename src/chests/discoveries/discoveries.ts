export interface Discovery {
  id: string
  year: string
  field: string
  question: string
  options: string[]
  /** Index into `options`. */
  answer: number
  title: string
  story: string
  finePrint: string
  source: { label: string; url: string }
}

// Every claim here comes from the linked source, or from a source named in the text. Checked in December 2026.
export const DISCOVERIES: Discovery[] = [
  {
    id: 'proteins',
    year: '2024',
    field: 'Biology',
    question: 'AlphaFold2 predicts the 3D shapes of proteins, the tiny machines of life. Roughly how many has it predicted?',
    options: ['200 thousand', '2 million', '200 million'],
    answer: 2,
    title: 'Protein shapes, by the hundred million',
    story:
      'A protein’s shape decides what it does, and working one out in a lab could take years. AlphaFold2 has predicted the structure of virtually all the 200 million proteins researchers have identified. Its creators, Demis Hassabis and John Jumper, shared the 2024 Nobel Prize in Chemistry with David Baker, who designs new proteins.',
    finePrint: 'A prediction isn’t a measurement. The structures that matter still get checked in the lab.',
    source: { label: 'NobelPrize.org', url: 'https://www.nobelprize.org/prizes/chemistry/2024/press-release/' },
  },
  {
    id: 'nazca',
    year: '2024',
    field: 'Archaeology',
    question: 'Archaeologists used AI to search Peru’s Nazca desert for giant drawings on the ground. How many new figures did they confirm in six months of fieldwork?',
    options: ['30', '303', '3,030'],
    answer: 1,
    title: '303 new drawings in the desert',
    story:
      'A team from Yamagata University and IBM had AI scan aerial photos of the whole region and flag likely spots. Archaeologists walked out to check, and confirmed 303 new figures, nearly doubling the number known.',
    finePrint: 'The AI only suggested where to look. People did 1,440 hours of work on the ground to confirm the finds.',
    source: { label: 'PNAS', url: 'https://www.pnas.org/doi/10.1073/pnas.2407652121' },
  },
  {
    id: 'melissa',
    year: '2025',
    field: 'Weather',
    question: 'In October 2025, Hurricane Melissa was still a Category 1. What did forecasters warn it would be when it hit Jamaica?',
    options: ['Category 2', 'Category 3', 'Category 5'],
    answer: 2,
    title: 'A Category 5, called days early',
    story:
      'The US National Hurricane Center warned of a Category 5 landfall nearly three days ahead, the first time it had ever forecast that from so weak a start. Its own storm report says Google DeepMind’s AI model, together with specialist hurricane models, raised forecasters’ confidence to make the call.',
    finePrint: 'People made the forecast, using many sources. And not every AI saw it: Europe’s own AI ensemble, run by ECMWF, missed the sudden strengthening.',
    source: { label: 'National Hurricane Center (PDF)', url: 'https://www.nhc.noaa.gov/data/tcr/AL132025_Melissa.pdf' },
  },
  {
    id: 'mammograms',
    year: '2026',
    field: 'Medicine',
    question: 'A trial of about 106,000 women in Sweden had AI help radiologists read mammograms. What happened?',
    options: ['It missed more cancers', 'It caught more cancers, with no extra false alarms', 'It replaced the radiologists'],
    answer: 1,
    title: 'More cancers caught, less reading',
    story:
      'With AI support, screening picked up 80.5% of cancers, against 73.8% with the usual two radiologists, and false alarms were the same. Slightly fewer cancers turned up between screenings, and radiologists had less reading to do.',
    finePrint: 'One country, one AI system, radiologists still deciding. On between-screening cancers the trial showed AI support was no worse, not proven better.',
    source: { label: 'The Lancet, via PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41620232/' },
  },
  {
    id: 'scroll',
    year: '2026',
    field: 'History',
    question: 'In 79 AD, Vesuvius turned a library’s scrolls to charcoal. This year one was read from start to finish. How was it opened?',
    options: ['Very carefully, with tweezers', 'In a chemical bath', 'It was never opened'],
    answer: 2,
    title: 'A sealed scroll, read in full',
    story:
      'Unrolling the scroll called PHerc. 1667 would destroy it. So it was scanned with powerful X-rays from a particle accelerator, and machine learning picked out traces of ink inside its layers. Scholars could then read about 1.4 metres of Greek, around 22 columns of what looks like a Stoic work on ethics.',
    finePrint: 'There are gaps. The team calls its models “visibility amplifiers” for experts, not readers in their own right.',
    source: { label: 'Vesuvius Challenge', url: 'https://scrollprize.org/firstscroll' },
  },
  {
    id: 'maths',
    year: '2026',
    field: 'Mathematics',
    question: 'What did the journal Science name as its 2026 Breakthrough of the Year?',
    options: ['A new planet', 'AI’s revolution in mathematics', 'A battery that charges in seconds'],
    answer: 1,
    title: 'Maths that was out of reach',
    story:
      'In 2024 an AI managed a silver-medal score at the Maths Olympiad. This year AI systems produced landmark proofs, including a claimed solution to the Riemann hypothesis, a puzzle about prime numbers that had stood for 167 years, written in a language that software can check line by line.',
    finePrint:
      'These proofs haven’t been peer reviewed, a few others were withdrawn, and a software check isn’t a guarantee. Mathematicians are still working to understand them, and not all are happy.',
    source: { label: 'Science', url: 'https://www.science.org/content/article/breakthrough-2026' },
  },
]
