import { StarIcon } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

export default function HighScoreBadge({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="flex items-center gap-1.5 px-4 py-1.5"
          style={{
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'var(--badge-bg)',
            border: '2px solid var(--badge-border)',
            color: 'var(--badge-text)',
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-sm)',
          }}
        >
          <span className="flex" aria-hidden="true"><StarIcon weight="fill" /></span>
          New High Score!
        </motion.div>
      )}
    </AnimatePresence>
  )
}
