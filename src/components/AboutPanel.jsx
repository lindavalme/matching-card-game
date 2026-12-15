const REPO = 'https://github.com/lindavalme/matching-card-game'

const HOW_TO_PLAY = [
  'Pick a board size and a theme.',
  'Flip two cards to find a pair.',
  'Fill every star to win.',
]

/** Shown beside the game on wide screens only (see .about-panel in globals.css). */
export default function AboutPanel() {
  return (
    <aside className="about-panel flex-col gap-5" style={{ maxWidth: 320 }}>
      <h2 className="text-title" style={{ color: 'var(--text-primary)' }}>Twinzy</h2>
      <p className="text-lg" style={{ color: 'var(--text-primary)' }}>
        A memory game designed for a 3-year-old: big cards, no reading needed to play.
      </p>
      <ol className="flex flex-col gap-2 text-base" style={{ color: 'var(--text-secondary)' }}>
        {HOW_TO_PLAY.map((step, i) => <li key={step}>{i + 1}. {step}</li>)}
      </ol>
      <p className="flex gap-5 text-base">
        <a className="underline" style={{ color: 'var(--text-primary)' }} href={`${REPO}/blob/main/docs/CASE_STUDY.md`} target="_blank" rel="noreferrer">
          Case study
        </a>
        <a className="underline" style={{ color: 'var(--text-primary)' }} href={REPO} target="_blank" rel="noreferrer">
          Code
        </a>
      </p>
    </aside>
  )
}
