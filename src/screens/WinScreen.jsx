import { useState } from 'react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { selectActiveTheme } from '../config/themes.js'
import { formatTime } from '../utils/scoreUtils.js'
import ParticleCanvas from '../components/ParticleCanvas.jsx'
import { getSuggestion } from '../utils/adaptiveDifficulty.js'

function StatCard({ label, value }) {
  return (
    <div className="flex flex-col items-center gap-1 py-3 px-4 bg-white rounded-2xl shadow-soft flex-1">
      <span
        className="text-xs text-charcoal-500"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {label}
      </span>
      <span
        className="text-numeric text-charcoal-900"
        style={{ fontFamily: 'var(--font-numeric)' }}
      >
        {value}
      </span>
    </div>
  )
}

export default function WinScreen() {
  const { navigate, navigateFresh } = useNavigationStore()
  const { lastResult, difficulty, performanceHistory, startGame } = useGameStore()
  const theme = useGameStore(selectActiveTheme)
  const [suggestionDismissed, setSuggestionDismissed] = useState(false)

  // Fallback if navigated directly without a result
  const result     = lastResult ?? { moves: 0, time: 0, isHighScore: false }
  const suggestion = getSuggestion(performanceHistory, difficulty)

  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--color-bg-page)' }}
    >
      {/* Particle burst — sits behind everything */}
      <ParticleCanvas colors={theme.particles.colors} />

      {/* Twinzy header */}
      <header className="relative z-10 px-6 py-4 border-b border-charcoal-100">
        <h2
          className="text-2xl font-bold text-indigo-500"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Twinzy
        </h2>
      </header>

      {/* Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center gap-6 px-6 pb-10">

        {/* Theme emoji row */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="text-3xl text-center select-none flex gap-3"
          aria-hidden="true"
        >
          {theme.cards.slice(0, 4).map((e, i) =>
            e.startsWith('http')
              ? <img key={i} src={e} alt="" className="w-8 h-8 object-contain" draggable={false} />
              : <span key={i}>{e}</span>
          )}
        </motion.div>

        {/* Hero emoji cluster */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14 }}
          className="text-8xl text-center select-none"
          aria-hidden="true"
        >
          🎉🐶✨
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="text-display-lg text-coral-700 text-center"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          You Win!
        </motion.h1>

        {/* High score badge */}
        {result.isHighScore && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.35, type: 'spring', stiffness: 300 }}
            className="px-4 py-1.5 bg-lemon-400 dark:bg-lemon-300 text-charcoal-900 rounded-full text-sm font-bold shadow-soft"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            New High Score! ⭐
          </motion.div>
        )}

        {/* Stat cards */}
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.4 }}
          className="flex gap-3 w-full"
        >
          <StatCard label="⏰ Time"  value={formatTime(result.time)} />
          <StatCard label="🔄 Moves" value={result.moves} />
        </motion.div>

        {/* Play Again (primary) */}
        <motion.button
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.4 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => { startGame(difficulty, theme.cards); navigateFresh('game') }}
          className="w-full py-5 bg-coral-500 text-white rounded-2xl text-2xl font-extrabold shadow-btn-primary active:translate-y-0.5"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Play Again 🎉
        </motion.button>

        {/* Adaptive difficulty suggestion */}
        {suggestion && !suggestionDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.4 }}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-indigo-50 border-2 border-indigo-200 rounded-2xl"
          >
            <span className="text-sm text-indigo-700 font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
              {suggestion === 'harder'
                ? difficulty === 'hard' ? 'Ready for Papa Bear? 🐻' : 'Ready for Mama Bear? 🐻'
                : difficulty === 'hardest' ? 'Want to try Mama Bear? 🐻' : 'Want to try Baby Bear? 🐻'}
            </span>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => {
                  const d = suggestion === 'harder'
                    ? (difficulty === 'easy' ? 'hard' : 'hardest')
                    : (difficulty === 'hardest' ? 'hard' : 'easy')
                  startGame(d, theme.cards)
                  navigateFresh('game')
                }}
                className="px-4 py-2 bg-indigo-500 text-white rounded-xl text-xs font-bold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Try it!
              </button>
              <button
                onClick={() => setSuggestionDismissed(true)}
                className="px-3 py-1.5 text-indigo-400 rounded-xl text-xs"
                aria-label="Dismiss suggestion"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}

        {/* Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.4 }}
          className="flex gap-3 w-full"
        >
          <button
            onClick={() => navigate('leaderboard')}
            className="flex-1 py-4 border-2 border-charcoal-200 rounded-xl text-sm font-semibold text-charcoal-600 dark:text-charcoal-200 hover:border-indigo-300 transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            View Scores
          </button>
          <button
            onClick={() => navigate('theme-selector')}
            className="flex-1 py-4 border-2 border-charcoal-200 rounded-xl text-sm font-semibold text-charcoal-600 dark:text-charcoal-200 hover:border-indigo-300 transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Change Theme
          </button>
          <button
            onClick={() => navigate('home')}
            className="flex-1 py-4 border-2 border-charcoal-200 rounded-xl text-sm font-semibold text-charcoal-600 dark:text-charcoal-200 hover:border-indigo-300 transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            🏠 Home
          </button>
        </motion.div>
      </main>
    </div>
  )
}
