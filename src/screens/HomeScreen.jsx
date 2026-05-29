import { useState } from 'react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { selectActiveTheme } from '../config/themes.js'
import useImagePreloader from '../hooks/useImagePreloader.js'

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
            selected ? 'bg-indigo-400' : 'bg-charcoal-200'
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
          ? 'border-coral-500 bg-coral-50'
          : 'border-charcoal-100 hover:border-charcoal-300 dark:border-charcoal-700'
      }`}
      style={selected ? {} : { backgroundColor: 'var(--color-bg-surface)' }}
      aria-pressed={selected}
    >
      <div className="flex items-end justify-center h-24">
        <GridPreview cols={cols} rows={rows} selected={selected} />
      </div>
      <span
        className={`text-sm font-semibold ${selected ? 'text-coral-700' : 'text-charcoal-500 dark:text-charcoal-100'}`}
        style={{ fontFamily: 'var(--font-display)' }}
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
  const [selectedDifficulty, setSelectedDifficulty] = useState(settings.defaultDifficulty ?? 'easy')
  const { isLoading, loaded, total } = useImagePreloader(theme.cards)

  function handlePlay() {
    startGame(selectedDifficulty, theme.cards)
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
          className="text-display-lg text-indigo-500 text-center"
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
          disabled={isLoading}
          className={`w-full py-6 text-white rounded-3xl text-4xl font-extrabold shadow-btn-primary active:translate-y-1 transition-colors ${
            isLoading ? 'bg-coral-300 cursor-wait' : 'bg-coral-500'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
          aria-label={isLoading ? `Loading images, ${loaded} of ${total}` : 'Play'}
        >
          {isLoading ? `Loading... ${loaded}/${total}` : 'Play! 🐾'}
        </motion.button>

        {/* Theme selector CTA */}
        <button
          onClick={() => navigate('theme-selector')}
          className="text-sm text-charcoal-500 dark:text-charcoal-300 hover:text-indigo-500 transition-colors underline underline-offset-2"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Change theme
        </button>
      </div>

      {/* Parent bar — muted, bottom of screen */}
      <div className="flex justify-center gap-8 py-3">
        <button
          onClick={() => navigate('leaderboard')}
          className="w-11 h-11 flex items-center justify-center text-charcoal-400 hover:text-charcoal-500 dark:text-charcoal-300 transition-colors text-xl"
          aria-label="Leaderboard"
        >
          🏆
        </button>
        <button
          onClick={() => navigate('settings')}
          className="w-11 h-11 flex items-center justify-center text-charcoal-400 hover:text-charcoal-500 dark:text-charcoal-300 transition-colors text-xl"
          aria-label="Settings"
        >
          ⚙️
        </button>
      </div>
    </div>
  )
}
