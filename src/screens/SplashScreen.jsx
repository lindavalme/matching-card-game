import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import useGameStore from '../store/gameStore.js'
import { selectActiveTheme } from '../config/themes.js'
import useImagePreloader from '../hooks/useImagePreloader.js'
import useDynamicThemeCards from '../hooks/useDynamicThemeCards.js'

export default function SplashScreen({ onComplete }) {
  const theme = useGameStore(selectActiveTheme)
  useDynamicThemeCards(theme)
  const { isReady } = useImagePreloader(theme.cards)
  const [minTimerDone, setMinTimerDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMinTimerDone(true), 1400)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (isReady && minTimerDone) onComplete()
  }, [isReady, minTimerDone, onComplete])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center gap-4"
      style={{ backgroundColor: 'var(--bg-hero)', position: 'fixed', inset: 0 }}
    >
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 280, damping: 18 }}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-title)',
          color: 'var(--text-on-dark)',
        }}
      >
        Twinzy
      </motion.h1>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.6, 1] }}
        transition={{ delay: 0.5, duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ fontSize: 28, color: 'var(--color-green-200)' }}
        aria-hidden="true"
      >
        ✦
      </motion.span>
    </motion.div>
  )
}
