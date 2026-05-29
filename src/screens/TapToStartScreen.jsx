import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { selectActiveTheme } from '../config/themes.js'

export default function TapToStartScreen() {
  const { navigate, goBack, screenParams } = useNavigationStore()
  const { startGame } = useGameStore()
  const theme = useGameStore(selectActiveTheme)
  const difficulty = screenParams.difficulty ?? 'easy'
  const label = difficulty === 'easy' ? 'Baby Bear 🐻' : difficulty === 'hard' ? 'Mama Bear 🐻' : 'Papa Bear 🐻'

  function handleTap() {
    startGame(difficulty, theme.cards)
    navigate('game')
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg-page)' }}>
      {/* Back button */}
      <div className="px-6 pt-6">
        <button
          onClick={goBack}
          className="w-11 h-11 flex items-center justify-center rounded-xl text-charcoal-400 hover:bg-charcoal-100 transition-colors text-xl"
          aria-label="Go back"
        >
          ←
        </button>
      </div>

      {/* Full-screen tap target */}
      <motion.button
        className="flex-1 flex flex-col items-center justify-center gap-4 w-full cursor-pointer"
        onClick={handleTap}
        whileTap={{ scale: 0.97 }}
        aria-label={`Start game — ${label}`}
      >
        <motion.span
          className="text-sm font-semibold text-charcoal-400 tracking-wide uppercase"
          style={{ fontFamily: 'var(--font-body)' }}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {label}
        </motion.span>

        <motion.h1
          className="text-display-lg text-coral-500 text-center leading-tight"
          style={{ fontFamily: 'var(--font-display)' }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 250, damping: 18 }}
        >
          Let's Go! 🐾
        </motion.h1>

        <motion.p
          className="text-sm text-charcoal-300 mt-4"
          style={{ fontFamily: 'var(--font-body)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Tap anywhere to start
        </motion.p>
      </motion.button>
    </div>
  )
}
