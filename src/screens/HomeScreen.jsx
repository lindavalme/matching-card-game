import { useState } from 'react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { selectActiveTheme } from '../config/themes.js'
import useDynamicThemeCards from '../hooks/useDynamicThemeCards.js'

function GridPreview({ cols, rows, selected }) {
  return (
    <div
      className="grid gap-1"
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
      aria-hidden="true"
    >
      {Array.from({ length: cols * rows }).map((_, i) => (
        <div
          key={i}
          className={`w-3 h-3 rounded-sm transition-colors ${
            selected ? 'bg-secondary' : 'bg-charcoal-200'
          }`}
        />
      ))}
    </div>
  )
}

function DifficultyTile({ cols, rows, label, selected, onSelect }) {
  return (
    <button
      onClick={onSelect}
      className={`flex-1 flex flex-col items-center gap-3 p-4 min-h-28 rounded-2xl border-4 transition-all duration-150 ${
        selected
          ? 'border-primary'
          : 'border-border hover:border-charcoal-300'
      }`}
      style={{ backgroundColor: selected ? 'var(--color-primary-bg)' : 'var(--color-bg-surface)' }}
      aria-pressed={selected}
    >
      <div className="flex items-end justify-center h-24">
        <GridPreview cols={cols} rows={rows} selected={selected} />
      </div>
      <span
        className="text-sm font-semibold"
        style={{
          fontFamily: 'var(--font-display)',
          color: selected ? 'var(--color-primary-emphasis)' : 'var(--color-text-secondary)',
        }}
      >
        {label}
      </span>
    </button>
  )
}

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
      className="min-h-screen flex flex-col px-6 py-6"
      style={{ backgroundColor: 'var(--color-bg-page)' }}
    >
      {/* Title + content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 p-6">
        <h1
          className="text-display-lg text-secondary text-center"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Twinzy
        </h1>

        {/* Difficulty selector */}
        <div className="flex gap-3 w-full">
          <DifficultyTile
            cols={3} rows={4}
            label="Baby 🐻"
            selected={selectedDifficulty === 'easy'}
            onSelect={() => setSelectedDifficulty('easy')}
          />
          <DifficultyTile
            cols={4} rows={4}
            label="Mama 🐻"
            selected={selectedDifficulty === 'hard'}
            onSelect={() => setSelectedDifficulty('hard')}
          />
          <DifficultyTile
            cols={4} rows={6}
            label="Papa 🐻"
            selected={selectedDifficulty === 'hardest'}
            onSelect={() => setSelectedDifficulty('hardest')}
          />
        </div>

        {/* Play button */}
        <motion.button
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          whileTap={{ scale: 0.96 }}
          onClick={handlePlay}
          className="w-full py-6 bg-primary text-white rounded-3xl text-4xl font-extrabold shadow-btn-primary active:translate-y-1"
          style={{ fontFamily: 'var(--font-display)' }}
          aria-label="Play"
        >
          Play! 🐾
        </motion.button>

        {/* Theme selector CTA — outlined secondary button */}
        <button
          onClick={() => navigate('theme-selector')}
          className="w-full py-4 rounded-2xl border-2 text-lg font-bold transition-colors active:translate-y-0.5"
          style={{
            fontFamily: 'var(--font-display)',
            borderColor: 'var(--color-secondary)',
            color: 'var(--color-secondary)',
          }}
        >
          Change theme 🎨
        </button>
      </div>

      {/* Parent bar — muted, bottom of screen */}
      <div className="flex justify-center gap-8 py-3">
        <button
          onClick={() => navigate('leaderboard')}
          className="w-11 h-11 flex items-center justify-center transition-colors text-xl"
          style={{ color: 'var(--color-text-secondary)' }}
          aria-label="Leaderboard"
        >
          🏆
        </button>
        <button
          onClick={() => navigate('settings')}
          className="w-11 h-11 flex items-center justify-center transition-colors text-xl"
          style={{ color: 'var(--color-text-secondary)' }}
          aria-label="Settings"
        >
          ⚙️
        </button>
      </div>
    </div>
  )
}
