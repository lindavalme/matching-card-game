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
    const t = setTimeout(() => setMinTimerDone(true), 1500)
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
      className="min-h-screen flex flex-col items-center justify-center gap-6"
      style={{ backgroundColor: 'var(--color-bg-page)' }}
    >
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, type: 'spring' }}
        className="text-display-lg text-secondary"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Twinzy
      </motion.h1>
      {/* <motion.span
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        className="text-6xl"
        aria-hidden="true"
      >
        {theme.emoji}
      </motion.span> */}
    </motion.div>
  )
}
