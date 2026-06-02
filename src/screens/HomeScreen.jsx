import { useState } from 'react'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { selectActiveTheme } from '../config/themes.js'
import useDynamicThemeCards from '../hooks/useDynamicThemeCards.js'
import CTAButton from '../components/ui/CTAButton.jsx'
import IconButton from '../components/ui/IconButton.jsx'
import SegmentedControl from '../components/ui/SegmentedControl.jsx'

function GridDots({ cols, rows }) {
  const total = Math.min(cols * rows, 24)
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: '3px',
      }}
      aria-hidden="true"
    >
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            backgroundColor: 'currentColor',
            opacity: 0.6,
          }}
        />
      ))}
    </div>
  )
}

const DIFFICULTY_OPTIONS = [
  { value: 'easy',    label: 'Baby 🐻',  preview: <GridDots cols={3} rows={4} /> },
  { value: 'hard',    label: 'Mama 🐻',  preview: <GridDots cols={4} rows={4} /> },
  { value: 'hardest', label: 'Papa 🐻',  preview: <GridDots cols={4} rows={6} /> },
]

export default function HomeScreen() {
  const { navigate } = useNavigationStore()
  const { settings, startGame } = useGameStore()
  const theme = useGameStore(selectActiveTheme)
  const { cards: resolvedCards } = useDynamicThemeCards(theme)
  const [selectedDifficulty, setSelectedDifficulty] = useState(settings.defaultDifficulty ?? 'easy')

  function handlePlay() {
    startGame(selectedDifficulty, resolvedCards)
    navigate('game')
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: 'var(--bg-app)',
        padding: 'var(--screen-padding-top) var(--screen-padding-x) var(--screen-padding-bottom)',
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <IconButton icon="🏆" onClick={() => navigate('leaderboard')} aria-label="Leaderboard" />
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-title)',
            color: 'var(--text-primary)',
            lineHeight: 1,
          }}
        >
          My Twinzy
        </h1>
        <IconButton icon="⚙️" onClick={() => navigate('settings')} aria-label="Settings" />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center gap-6 mt-8">

        {/* Difficulty selector */}
        <div>
          <p
            className="text-label mb-3"
            style={{ color: 'var(--text-secondary)' }}
          >
            CHOOSE YOUR LEVEL
          </p>
          <SegmentedControl
            options={DIFFICULTY_OPTIONS}
            value={selectedDifficulty}
            onChange={setSelectedDifficulty}
          />
        </div>

        {/* Theme selector */}
        <div>
          <p className="text-label mb-3" style={{ color: 'var(--text-secondary)' }}>
            THEME
          </p>
          <button
            onClick={() => navigate('theme-selector')}
            className="flex items-center gap-3 w-full transition-opacity active:opacity-70"
            style={{
              padding: '14px 16px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--btn-secondary-bg)',
              color: 'var(--btn-secondary-text)',
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-md)',
            }}
          >
            <span style={{ fontSize: 28, lineHeight: 1 }} aria-hidden="true">
              {theme.emoji}
            </span>
            <span className="flex-1 text-left">{theme.name}</span>
            <span style={{ opacity: 0.5, fontSize: '1.2em' }} aria-hidden="true">›</span>
          </button>
        </div>

        {/* CTA */}
        <CTAButton onClick={handlePlay} pulse>
          Play! 🐾
        </CTAButton>

        
      </div>
    </div>
  )
}
