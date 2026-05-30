import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import useGameStore from '../store/gameStore.js'
import useNavigationStore from '../store/navigationStore.js'

const HOLD_MS = 1500

function ForceWinButton({ onActivate }) {
  const [pressing, setPressing] = useState(false)
  const timerRef = useRef(null)

  function start() {
    setPressing(true)
    timerRef.current = setTimeout(() => {
      setPressing(false)
      onActivate()
    }, HOLD_MS)
  }

  function cancel() {
    clearTimeout(timerRef.current)
    setPressing(false)
  }

  return (
    <button
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      className="relative w-full py-3 overflow-hidden border-2 border-dashed border-charcoal-300 rounded-2xl text-sm font-semibold text-charcoal-400 select-none"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <motion.div
        className="absolute inset-0 bg-charcoal-100"
        style={{ transformOrigin: 'left' }}
        animate={{ scaleX: pressing ? 1 : 0 }}
        transition={pressing
          ? { duration: HOLD_MS / 1000, ease: 'linear' }
          : { duration: 0 }
        }
      />
      <span className="relative z-10">⚡ Force Win</span>
    </button>
  )
}

export default function PauseOverlay() {
  const { resume, resetGame, forceWin } = useGameStore()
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
      style={{ backgroundColor: 'color-mix(in srgb, var(--color-cream-100) 92%, transparent)', backdropFilter: 'blur(6px)' }}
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
          className="text-4xl font-extrabold"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}
        >
          Paused
        </h2>

        <button
          onClick={resume}
          className="w-full py-5 bg-primary text-white rounded-2xl text-2xl font-extrabold shadow-btn-primary active:translate-y-0.5"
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

        <ForceWinButton onActivate={forceWin} />
      </motion.div>
    </motion.div>
  )
}
