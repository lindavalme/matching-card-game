import { motion } from 'framer-motion'
import useGameStore from '../store/gameStore.js'
import useNavigationStore from '../store/navigationStore.js'

export default function PauseOverlay() {
  const { resume, resetGame } = useGameStore()
  const { navigate } = useNavigationStore()

  function handleQuit() {
    resetGame()
    navigate('home')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 px-8"
      style={{ backgroundColor: 'rgba(255, 248, 238, 0.92)', backdropFilter: 'blur(6px)' }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="flex flex-col items-center gap-6 w-full max-w-xs"
      >
        <span className="text-6xl select-none" aria-hidden="true">⏸</span>

        <h2
          className="text-4xl font-extrabold text-charcoal-900"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Paused
        </h2>

        <button
          onClick={resume}
          className="w-full py-5 bg-coral-500 text-white rounded-2xl text-2xl font-extrabold shadow-btn-primary active:translate-y-0.5"
          style={{ fontFamily: 'var(--font-display)' }}
          autoFocus
        >
          Resume ▶
        </button>

        <button
          onClick={handleQuit}
          className="w-full py-4 border-2 border-charcoal-200 rounded-2xl text-lg font-semibold text-charcoal-600 hover:border-charcoal-400 transition-colors"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Quit to Home
        </button>
      </motion.div>
    </motion.div>
  )
}
