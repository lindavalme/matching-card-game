import { StarIcon } from '@phosphor-icons/react'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import CardFan from '../components/ui/CardFan.jsx'

const SPLASH_MS = 1100

export default function SplashScreen({ onComplete }) {
  useEffect(() => {
    const t = setTimeout(onComplete, SPLASH_MS)
    return () => clearTimeout(t)
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full flex flex-col items-center justify-center gap-5"
      style={{ backgroundColor: 'var(--bg-hero)' }}
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
      >
        <CardFan face={<StarIcon weight="fill" color="var(--color-amber-500)" />} width={84} />
      </motion.div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 56, color: 'var(--text-on-dark)', lineHeight: 1 }}>
        Twinzy
      </h1>
    </motion.div>
  )
}
