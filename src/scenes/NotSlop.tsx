import { useEffect, useState } from 'react'
import ChestIcon from '../components/ChestIcon'
import { CHESTS } from '../lib/chests'
import { img } from '../lib/util'
import './notslop.css'

type Claim = {
  id: string
  kicker: string
  title: string
  body: string
  detail: string
  claim: string
  source: { label: string; url: string }
}

const CLAIMS: Claim[] = [
  {
    id: 'proteins',
    kicker: 'Biology',
    title: 'The protein folding problem',
    body: 'For fifty years, predicting a protein’s 3D shape from its sequence was one of biology’s grand challenges. AlphaFold2 essentially solved it at CASP14 in 2020, and has since predicted the structures of nearly 200 million proteins — roughly every protein known to science.',
    detail: 'In October 2024 the Nobel Prize in Chemistry went to David Baker for computational protein design, and to Demis Hassabis and John Jumper for protein structure prediction. The structures are published free in a public database at the EMBL-EBI. None of this hands anyone a finished drug — but a task that used to take a lab years now takes minutes, and that has changed what biologists dare to attempt.',
    claim: 'Two hundred million protein structures, free to everyone.',
    source: { label: 'Nobel Prize press release', url: 'https://www.nobelprize.org/prizes/chemistry/2024/press-release/' },
  },
  {
    id: 'nazca',
    kicker: 'Archaeology',
    title: 'New Nazca lines, found from the sky',
    body: 'A model trained on low-resolution aerial imagery flagged candidate geoglyphs in the Nazca desert. Archaeologists walked the sites and confirmed 303 new figurative geoglyphs — a discovery published in PNAS in 2024.',
    detail: 'The survey did in months what traditional work would have stretched over decades: the team logged about 1,440 labour hours across six months. A later round asked the model to predict where more geoglyphs were; those predictions were “all over the place” and three candidates were verified in the field. The tool is a highlighter, not an oracle — but it pointed human eyes at ground nobody had time to check.',
    claim: 'Three hundred and three new figures in the sand.',
    source: { label: 'PNAS (2024)', url: 'https://www.pnas.org/doi/10.1073/pnas.2407652121' },
  },
  {
    id: 'melissa',
    kicker: 'Weather',
    title: 'Hurricane Melissa, forecast days ahead',
    body: 'In October 2025 Hurricane Melissa struck Jamaica as a Category 5. Model guidance — including Google DeepMind’s AI ensemble and US regional hurricane models — gave forecasters roughly three days of notice that Melissa would reach that strength before landfall.',
    detail: 'The US National Hurricane Center’s report credits the model guidance with helping produce warnings that saved lives on a coastline with little experience of Category 5 landfalls. And the honest footnote: ECMWF’s AI forecast model missed Melissa’s rapid intensification. The forecasts come from an armada of models, and the human forecasters who read them.',
    claim: 'Three days of warning before a Category 5 made landfall.',
    source: { label: 'NOAA NHC report', url: 'https://www.nhc.noaa.gov/data/tcr/AL132025_Melissa.pdf' },
  },
  {
    id: 'mammograms',
    kicker: 'Medicine',
    title: 'The mammogram trial',
    body: 'A Swedish randomised trial — 105,934 women, published in The Lancet in January 2026 — found that AI-supported screening detected breast cancer at least as well as standard double reading by radiologists.',
    detail: 'Cancer detection held up (interval cancers 1.55 vs 1.76 per 1,000), sensitivity was higher (80.5% vs 73.8%), and specificity matched at 98.5%. The honest part is in the paper too: the AI scored worse for women from minority groups, and the result doesn’t automatically carry into every other screening setting. That is what real evidence looks like — a number, and its asterisks.',
    claim: 'A trial of 105,934 women, peer-reviewed and published.',
    source: { label: 'The Lancet (31 Jan 2026)', url: 'https://pubmed.ncbi.nlm.nih.gov/41620232/' },
  },
  {
    id: 'scroll',
    kicker: 'History',
    title: 'The scroll they read without opening',
    body: 'The Villa of the Papyri in Herculaneum held carbonised scrolls that would crumble if unrolled. Using X-ray scans and AI to trace the ink, researchers have been reading them sealed. On 25 June 2026 a 2,000-year-old scroll, PHerc. 1667, was read in full — the first complete book from the collection.',
    detail: 'The method was proved in 2023, when the Vesuvius Challenge awarded its grand prize to a team that read the first characters from a still-rolled fragment. The 2026 read recovered about 22 columns of text, gaps and all, from a scroll roughly 1.4 metres long. It is now one of the best-attested works of ancient Epicureanism — out of a library nobody could open.',
    claim: 'A two-thousand-year-old book, read through the ash.',
    source: { label: 'Vesuvius Challenge', url: 'https://scrollprize.org/firstscroll' },
  },
  {
    id: 'maths',
    kicker: 'Mathematics',
    title: 'The Riemann hypothesis',
    body: 'In December 2026 researchers Alpöge and collaborators, working with an AI system, posted a claimed proof of the Riemann hypothesis — one of the deepest open problems in mathematics, checked step by step in the Lean proof assistant.',
    detail: 'Science called it the 2026 Breakthrough of the Year. The important word is “claimed”: the preprint is out, the formal verification is out, and the mathematicians of the world are still reading. If it holds up, it reshapes number theory. If it doesn’t, we will have watched the review process happen in public — which is how this is supposed to work.',
    claim: 'A claimed proof, formalised and opened to the world.',
    source: { label: 'Science', url: 'https://www.science.org/content/article/breakthrough-2026' },
  },
  {
    id: 'scribes',
    kicker: 'Medicine',
    title: 'The doctors who got their evenings back',
    body: 'Ambient AI scribes listen to the clinic conversation and draft the notes. In a six-health-system study of 263 clinicians, published in JAMA Network Open in October 2025, burnout fell from 51.9% to 38.8% — and severe burnout from 18.4% to 12.2%.',
    detail: 'Clinicians spent about 15% less time composing notes and logged 11 fewer minutes of after-hours charting per day. The caveats are real: the study was funded by Abridge, a scribe vendor, and it had no control group. But the outcome measured was the one that matters — did doctors want to quit less. They did.',
    claim: 'Burnout down by a third, evenings back to the family.',
    source: { label: 'UChicago Medicine', url: 'https://www.uchicagomedicine.org/forefront/research-and-discoveries-articles/ambient-ai-saves-time-reduces-burnout-fosters-patient-connection' },
  },
  {
    id: 'weather',
    kicker: 'Weather',
    title: 'The forecast that runs on a laptop',
    body: 'ECMWF — the European weather agency — put an AI forecast model into daily operation on 25 February 2025, and its 51-member AI ensemble on 1 July 2025. It runs in seconds on a single GPU, using about a thousand times less energy than the physics model it now shadows.',
    detail: 'The AI model resolves the atmosphere at 28 km rather than 9 km — a coarser grid — yet beats the physics model on key scores, with gains of up to 20% on tropical cyclone tracks and surface temperature in some regimes. It does not replace the physics model; it runs beside it, and forecasters read both. This is not a demo. It is in the operational forecast chain, every day.',
    claim: 'A thousand times less energy, every single day.',
    source: { label: 'ECMWF', url: 'https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational' },
  },
  {
    id: 'batteries',
    kicker: 'Materials',
    title: 'Batteries that don’t need lithium',
    body: 'Researchers at NJIT used generative AI models to propose new porous transition-metal oxides for multivalent-ion batteries — the kind that could run on magnesium, calcium, aluminium or zinc instead of lithium and cobalt.',
    detail: 'The workflow paired a crystal-generation model with a language model that proposed and refined candidate structures, then checked every candidate with quantum-mechanical calculations. Five new materials came through, reported in Cell Reports Physical Science in June 2025. They have not been synthesised yet — that is the next step, and the honest limit of the claim. But five good guesses from a space of millions, each one physically validated, is a very good start.',
    claim: 'Five new materials, each checked by physics before anyone touched a lab.',
    source: { label: 'Cell Reports Physical Science', url: 'https://www.eurekalert.org/news-releases/1093417' },
  },
]

const STATS = [
  { big: '200M', label: 'protein structures predicted and published free' },
  { big: '105,934', label: 'women in one randomised screening trial' },
  { big: '303', label: 'new Nazca geoglyphs confirmed in the field' },
  { big: '~1,000×', label: 'less energy per operational weather forecast' },
  { big: '22', label: 'columns of text read from a sealed scroll' },
  { big: '5', label: 'new battery materials, quantum-checked' },
]

const TIMELINE = [
  { year: '2020', title: 'AlphaFold2 wins CASP14', body: 'At a blind prediction contest, DeepMind’s model performs like a lab — the fifty-year-old folding problem falls.', source: { label: 'Nobel Prize', url: 'https://www.nobelprize.org/prizes/chemistry/2024/press-release/' } },
  { year: '2023', title: 'The Vesuvius Challenge', body: 'A $1 million prize for reading a carbonised scroll without opening it. Seven weeks later, the first letters.', source: { label: 'Vesuvius Challenge', url: 'https://scrollprize.org/firstscroll' } },
  { year: '2023', title: 'MASAI goes into hospitals', body: 'An AI mammogram reader trained on 2,228 exams is deployed across Swedish screening sites — and its results become a trial.', source: { label: 'The Lancet', url: 'https://pubmed.ncbi.nlm.nih.gov/41620232/' } },
  { year: '2024', title: '303 new Nazca figures', body: 'AI-assisted aerial survey and fieldwork report hundreds of previously unknown geoglyphs in PNAS.', source: { label: 'PNAS', url: 'https://www.pnas.org/doi/10.1073/pnas.2407652121' } },
  { year: '2024', title: 'The Chemistry Nobel', body: 'Protein design and protein structure prediction — David Baker, Demis Hassabis, John Jumper.', source: { label: 'Nobel Prize', url: 'https://www.nobelprize.org/prizes/chemistry/2024/press-release/' } },
  { year: '2025', title: 'AI weather goes operational', body: 'ECMWF runs its AI forecast model in the daily chain — 25 February. The 51-member ensemble joins it on 1 July.', source: { label: 'ECMWF', url: 'https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational' } },
  { year: '2025', title: 'Hurricane Melissa', body: 'Model guidance gives roughly three days of notice that Melissa will hit Jamaica as a Category 5. It does.', source: { label: 'NOAA NHC', url: 'https://www.nhc.noaa.gov/data/tcr/AL132025_Melissa.pdf' } },
  { year: '2025', title: 'The scribe study', body: 'JAMA Network Open: 263 clinicians, burnout down from 51.9% to 38.8% with ambient AI note-taking.', source: { label: 'UChicago Medicine', url: 'https://www.uchicagomedicine.org/forefront/research-and-discoveries-articles/ambient-ai-saves-time-reduces-burnout-fosters-patient-connection' } },
  { year: '2025', title: 'Five battery materials', body: 'Generative AI proposes porous oxides for lithium-free batteries; quantum calculations validate every one.', source: { label: 'Cell Reports Physical Science', url: 'https://www.eurekalert.org/news-releases/1093417' } },
  { year: '2026', title: 'The Lancet trial', body: '105,934 women randomised: AI-supported mammogram screening holds up against double reading.', source: { label: 'The Lancet', url: 'https://pubmed.ncbi.nlm.nih.gov/41620232/' } },
  { year: '2026', title: 'A scroll, read in full', body: 'PHerc. 1667, carbonised and unopened for 2,000 years, is read end to end on 25 June.', source: { label: 'Vesuvius Challenge', url: 'https://scrollprize.org/firstscroll' } },
  { year: '2026', title: 'The Riemann claim', body: 'A claimed proof of the Riemann hypothesis, formalised in Lean, is posted and goes under review.', source: { label: 'Science', url: 'https://www.science.org/content/article/breakthrough-2026' } },
]

const ANATOMY = [
  { n: 1, title: 'The question', body: 'Can AI-supported mammogram reading match standard double reading by radiologists — without more false alarms?' },
  { n: 2, title: 'The design', body: '105,934 women, randomly assigned, with the success threshold set before the trial started. Published in full.' },
  { n: 3, title: 'The comparison', body: 'One arm read with AI support; the other read the old way. Same women, same machines, same cancer registry.' },
  { n: 4, title: 'The numbers', body: 'Interval cancers 1.55 vs 1.76 per 1,000. Sensitivity 80.5% vs 73.8%. Specificity 98.5% in both arms.' },
  { n: 5, title: 'The asterisks', body: 'Worse AI scores for minority women. One screening round only. Breast screening is not all of medicine.' },
  { n: 6, title: 'The receipt', body: 'Peer-reviewed in The Lancet, 31 January 2026. The protocol and the data trail are open to challenge.' },
]

const DEEPDIVES = [
  {
    title: 'The book that was always there',
    body: 'The scrolls of Herculaneum were buried by Vesuvius in AD 79 and carbonised into brittle logs that disintegrate if you try to open them. For 250 years, that was that. Then X-ray phase-contrast tomography let researchers see the layers inside a sealed scroll, and machine-learning models — trained first on a tiny papyrus fragment, then on cracks and textures found by volunteers — began tracing the faint carbon ink. In 2023 the first word was read. In June 2026, scroll PHerc. 1667 came out whole: about 1.4 metres of text, 22 columns, gaps and all. Epicurus has a new best-attested work, and the library under the villa has barely been touched.',
    source: { label: 'Vesuvius Challenge', url: 'https://scrollprize.org/firstscroll' },
  },
  {
    title: 'The storm they saw coming',
    body: 'Hurricane Melissa exploded into a Category 5 and drove into Jamaica on 28 October 2025 — a coastline with no living memory of a storm like it. The National Hurricane Center’s report describes how model guidance, including Google DeepMind’s AI ensemble and the US regional hurricane models, put a Category-5 landfall on the table about three days out. That is time to move people, to stage helicopters, to warn a country. And the same report — read it yourself — notes that ECMWF’s AI model missed the rapid intensification. Forecasts are an armada of models plus humans. Melissa killed dozens despite the warnings. The warning made the death toll smaller, not zero.',
    source: { label: 'NOAA NHC report', url: 'https://www.nhc.noaa.gov/data/tcr/AL132025_Melissa.pdf' },
  },
  {
    title: 'The fifty-year problem',
    body: 'A protein is a chain of amino acids that folds itself into a shape, and the shape is the function. Predicting that shape from the sequence took a PhD student years of lab work per protein. CASP — a blind biennial contest — had inched along since 1994. At CASP14 in 2020 AlphaFold2 scored like a laboratory experiment, not a computer program. Within two years, DeepMind published nearly 200 million predicted structures, free, in a database that any biologist can query. In October 2024 the Nobel committee gave half the Chemistry prize to Hassabis and Jumper for it. Ask a biologist what changed: they stopped guessing shapes and started doing experiments.',
    source: { label: 'Nobel Prize press release', url: 'https://www.nobelprize.org/prizes/chemistry/2024/press-release/' },
  },
]

const QUIZ = [
  { text: 'AI read a 2,000-year-old scroll that was never unrolled.', real: true, note: 'PHerc. 1667, read in full in June 2026 via X-ray scans and AI ink-detection.' },
  { text: 'A newspaper printed a summer reading list full of books that don’t exist.', real: false, note: 'The Chicago Sun-Times, May 2025. Ten of fifteen books were invented.' },
  { text: 'Doctors’ burnout fell from 52% to 39% in a study of ambient AI scribes.', real: true, note: '263 clinicians, six health systems, JAMA Network Open, October 2025.' },
  { text: 'Geologists recommend eating one rock per day.', real: false, note: 'Google’s AI Overviews, May 2024. The advice came from a satirical forum post.' },
  { text: 'AI proposed five new battery materials, each checked by quantum mechanics.', real: true, note: 'NJIT, Cell Reports Physical Science, June 2025. Synthesis is still to come.' },
  { text: 'A £35 “chocolate experience” turned out to be a bare warehouse.', real: false, note: 'Glasgow, February 2024. The advertising images were AI-generated.' },
  { text: 'Model guidance warned about three days ahead that Melissa would hit Jamaica as a Category 5.', real: true, note: 'The NOAA NHC report on Hurricane Melissa credits the model guidance.' },
  { text: 'A $440,000 government report cited books that don’t exist.', real: false, note: 'Deloitte for the Australian government, 2025. It cited “The Art of the Deal” — with the wrong author.' },
]

const SOURCE_ITEMS = [
  ...CLAIMS.map((c) => c.source),
  ...TIMELINE.map((t) => t.source),
  ...DEEPDIVES.map((d) => d.source),
]
const SOURCES = Array.from(new Map(SOURCE_ITEMS.map((s) => [s.url, s])).values())

const LIMITS = [
  { title: 'It can’t check itself', body: 'The same confidence that writes a sonnet will cite a paper that doesn’t exist. You have to verify.' },
  { title: 'It doesn’t know what it’s saying', body: 'No understanding, no memory, no stake in being right.' },
  { title: 'It needs a human in the loop', body: 'Every good result here had somebody asking, checking and signing their name.' },
  { title: 'It can’t want anything', body: 'It has no Tuesday, no deadlines, no fear of looking stupid. That is both its charm and its limit.' },
]

function Quiz() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({})
  const answered = Object.keys(answers).length
  const right = QUIZ.filter((q, i) => answers[i] === q.real).length

  return (
    <section className="ns-section">
      <h2>Real or slop?</h2>
      <p className="ns-sub">
        Eight statements. Half of them happened. Tap your guess.{answered > 0 ? ` ${right} of ${answered} right.` : ''}
      </p>
      <div className="ns-quiz-list">
        {QUIZ.map((q, i) => {
          const picked = answers[i]
          const done = picked !== undefined
          return (
            <div key={q.text} className={`ns-quiz-card${done ? (picked === q.real ? ' correct' : ' wrong') : ''}`}>
              <p className="ns-quiz-text">{q.text}</p>
              <div className="ns-quiz-buttons">
                <button
                  type="button"
                  className={`btn${done && picked ? ' picked' : ''}`}
                  onClick={() => !done && setAnswers((a) => ({ ...a, [i]: true }))}
                  disabled={done}
                >
                  Real
                </button>
                <button
                  type="button"
                  className={`btn${done && !picked ? ' picked' : ''}`}
                  onClick={() => !done && setAnswers((a) => ({ ...a, [i]: false }))}
                  disabled={done}
                >
                  Slop
                </button>
              </div>
              {done && (
                <p className="ns-quiz-note">
                  {q.real ? '✓ Real. ' : '✗ Slop. '}
                  {q.note}
                </p>
              )}
            </div>
          )
        })}
      </div>
      {answered === QUIZ.length && (
        <p className="ns-quiz-final" role="status">
          {right === QUIZ.length
            ? 'Perfect. You can tell the difference. Most people can — after they learn the tells.'
            : `${right} of ${QUIZ.length}. The other side of this site teaches the tells. Go back and try again.`}
        </p>
      )}
    </section>
  )
}

export default function NotSlop() {
  useEffect(() => {
    document.title = 'AI is not slop · AI Slop'
  }, [])

  return (
    <div className="notslop">
      <header className="ns-head">
        <p className="ns-eyebrow">The other side</p>
        <h1>AI is not slop.</h1>
        <p className="ns-lede">
          The same technology that writes your boss’s emails read a scroll that was never unrolled, forecast a
          Category 5 three days out, and put 200 million protein structures in every biologist’s pocket. Everything on
          this page has a source you can click.
        </p>
        <a className="ns-switch" href="#/slop">
          ← Read the other side
        </a>
      </header>

      <figure className="ns-hero">
        <img
          src={img('hero')}
          alt="A friendly robot chef ladles a glowing stew full of tiny whales, planets and flowers while a child watches"
        />
        <figcaption>It made this, too.</figcaption>
      </figure>

      <section className="ns-section">
        <h2>The case, in numbers</h2>
        <div className="ns-stats">
          {STATS.map((s) => (
            <div key={s.label} className="stat">
              <span className="stat-big">{s.big}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="ns-case ns-section">
        <h2>What it actually did</h2>
        <p className="ns-sub">Nine things that happened. With sources. Read slowly — there’s no rush here.</p>
        <ol className="ns-exhibits">
          {CLAIMS.map((c, i) => (
            <li key={c.id} className="ns-exhibit">
              <span className="ns-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="ns-meta">{c.kicker}</p>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <p className="ns-detail">{c.detail}</p>
                <p className="ns-fine">{c.claim}</p>
                <a href={c.source.url} target="_blank" rel="noreferrer">
                  Source: {c.source.label} ↗
                </a>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="ns-section">
        <h2>The other timeline</h2>
        <p className="ns-sub">The same four years, seen from the other side.</p>
        <ol className="ns-timeline-list">
          {TIMELINE.map((t) => (
            <li key={`${t.year}-${t.title}`}>
              <span className="ns-year">{t.year}</span>
              <div>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
                <a href={t.source.url} target="_blank" rel="noreferrer">
                  Source: {t.source.label} ↗
                </a>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="ns-section">
        <h2>Anatomy of a real result</h2>
        <p className="ns-sub">The same treatment we gave the slop post. Take one apart.</p>
        <div className="ns-anatomy-wrap">
          <div className="ns-anatomy-post">
            <p className="ns-meta">The Lancet · 31 Jan 2026</p>
            <h3>AI-supported mammogram screening vs standard double reading</h3>
            <p className="ns-anatomy-figure">
              <span>105,934</span> women randomised
            </p>
            <ul>
              <li>Interval cancers: 1.55 vs 1.76 per 1,000</li>
              <li>Sensitivity: 80.5% vs 73.8%</li>
              <li>Specificity: 98.5% in both arms</li>
            </ul>
            <a href="https://pubmed.ncbi.nlm.nih.gov/41620232/" target="_blank" rel="noreferrer">
              Read the abstract ↗
            </a>
          </div>
          <ol className="ns-anatomy-list">
            {ANATOMY.map((a) => (
              <li key={a.n}>
                <span className="ns-num" aria-hidden="true">
                  {String(a.n).padStart(2, '0')}
                </span>
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ns-section">
        <h2>Three long reads</h2>
        <p className="ns-sub">Settle in. These are the stories behind the headlines.</p>
        <div className="ns-deepdives">
          {DEEPDIVES.map((d) => (
            <article key={d.title} className="ns-deepdive">
              <h3>{d.title}</h3>
              <p>{d.body}</p>
              <a href={d.source.url} target="_blank" rel="noreferrer">
                Source: {d.source.label} ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      <Quiz />

      <section className="ns-section">
        <h2>The word of the year</h2>
        <p className="ns-sub">Merriam-Webster, two years running.</p>
        <div className="ns-deepdives">
          <article className="ns-deepdive">
            <h3>2025: Slop</h3>
            <p>
              “Digital content of low quality that is produced usually in quantity by means of artificial
              intelligence.” The dictionary’s editors noted that the word spread fast because people were already
              annoyed: “People found it annoying, and people ate it up.”
            </p>
            <a href="https://www.merriam-webster.com/wordplay/word-of-the-year-2025" target="_blank" rel="noreferrer">
              Source: Merriam-Webster ↗
            </a>
          </article>
          <article className="ns-deepdive">
            <h3>2026: Agency</h3>
            <p>
              The word for the year after slop is “Agency” — the capacity to act, to decide, to be the one asking.
              Which is, in the end, the whole argument of this site: the machine has none. You do.
            </p>
            <a href="https://www.merriam-webster.com/wordplay/word-of-the-year" target="_blank" rel="noreferrer">
              Source: Merriam-Webster ↗
            </a>
          </article>
        </div>
      </section>

      <section className="ns-section ns-limits">
        <h2>How to check anything</h2>
        <p className="ns-sub">The receipts habit, in six rules. Works on both sides of this site.</p>
        <div className="ns-limit-grid">
          <div className="ns-limit">
            <h3>Find the first source</h3>
            <p>Not the article about the study — the study. Every link on this page goes to the first source we could find.</p>
          </div>
          <div className="ns-limit">
            <h3>Count the numbers</h3>
            <p>“Improved by 20%” over what, in which regime, measured how? If a claim has no denominator, it has no meaning.</p>
          </div>
          <div className="ns-limit">
            <h3>Look for the asterisks</h3>
            <p>Real results come with limits attached — worse for minority women, no control group, synthesis still to come. Slop comes with none.</p>
          </div>
          <div className="ns-limit">
            <h3>Check who paid</h3>
            <p>The scribe study was funded by a scribe vendor; the page says so. That doesn’t kill the result — it changes how much weight it gets.</p>
          </div>
          <div className="ns-limit">
            <h3>Distrust certainty</h3>
            <p>“Claimed proof”, “roughly three days”, “in some regimes”. The hedging is the honesty. Confidence is the tell.</p>
          </div>
          <div className="ns-limit">
            <h3>Wait for the second paper</h3>
            <p>The Riemann proof is out and under review. Reality has a review process. Slop has a comment section.</p>
          </div>
        </div>
      </section>

      <section className="ns-section">
        <h2>Every source on this page</h2>
        <p className="ns-sub">The whole bibliography. Click anything; check us.</p>
        <ul className="ns-source-list">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="ns-made ns-section">
        <h2>And it made the things in the chests</h2>
        <p className="ns-lede">
          Stories, pictures, games, tools and music — all of it made by the same machine, with somebody asking for it.
        </p>
        <ul className="ns-chests">
          {CHESTS.map((c) => (
            <li key={c.id}>
              <a href={`#/chest/${c.id}`} style={{ ['--c' as string]: c.color }}>
                <ChestIcon id={c.id} size={22} />
                <strong>{c.name}</strong>
                <span>{c.tagline}</span>
                <em>Open →</em>
              </a>
            </li>
          ))}
        </ul>
        <p className="ns-fine">
          The stories chest has short fiction and poems — some written by a human long ago, some by a machine now, and
          you get to judge which is which. The music chest is small pieces generated in your browser; refresh for
          another set.
        </p>
      </section>

      <section className="ns-limits ns-section">
        <h2>What it still can’t do</h2>
        <div className="ns-limit-grid">
          {LIMITS.map((l) => (
            <div key={l.title} className="ns-limit">
              <h3>{l.title}</h3>
              <p>{l.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ns-honest">
        <h2>Being honest</h2>
        <p>
          Some of what’s on this page will be improved on or wrong. A proof of the Riemann hypothesis is claimed, not
          settled. ECMWF’s AI model — the one running in the daily forecast chain — missed Hurricane Melissa’s
          intensification. The mammogram AI scores worse for minority women. Predicting Nazca geoglyphs worked far
          worse than detecting them.
        </p>
        <p>
          The difference is that this side shows its receipts, invites the corrections, and keeps the asterisks. The
          same machine writes the slop — it also did every one of these.
        </p>
        <p>
          <a href="#/slop">See the other side →</a>
        </p>
      </section>

      <div className="ns-cta">
        <a className="btn btn-gold" href="#/vault">
          Open the six chests →
        </a>
        <p className="ns-cta-note">
          Or go back to <a href="#/slop">the slop side</a> — it’s longer now. Bring snacks.
        </p>
      </div>
    </div>
  )
}
