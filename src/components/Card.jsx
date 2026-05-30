import { motion } from 'framer-motion'

export default function Card({ emoji, isFlipped, isMatched, isMismatched, index, onClick, onFocus }) {
  const showFront = isFlipped || isMatched
  const isImageUrl = typeof emoji === 'string' && emoji.startsWith('http')

  return (
    <motion.div
      className="w-full h-full relative"
      style={{ perspective: '800px' }}
      whileHover={!showFront ? { scale: 1.06 } : {}}
      animate={isMismatched
        ? { x: [-14, 14, -10, 10, -6, 6, 0], backgroundColor: ['var(--color-coral-100)', 'var(--color-coral-100)', 'transparent'] }
        : { x: 0, backgroundColor: 'transparent' }
      }
      transition={isMismatched
        ? { duration: 0.45, ease: 'easeInOut' }
        : { type: 'spring', stiffness: 300, damping: 20 }
      }
    >
      {/* Card inner — rotates on Y axis for the 3D flip */}
      <motion.div
        animate={{ rotateY: showFront ? 180 : 0 }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d' }}
      >
        {/* Back face */}
        <button
          className="absolute inset-0 text-white text-4xl font-bold flex items-center justify-center rounded-2xl shadow-card cursor-pointer"
          style={{ backgroundColor: 'var(--color-card-back)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          data-card-index={index}
          onClick={() => onClick(index)}
          onFocus={onFocus}
          disabled={showFront}
          tabIndex={showFront ? -1 : 0}
          aria-label={`Card ${index + 1}: face down`}
          aria-hidden={showFront || undefined}
        >
          ?
        </button>

        {/* Front face — pre-rotated 180° so it faces forward after the flip */}
        <motion.div
          initial={{ rotateY: 180, scale: 1 }}
          animate={{
            rotateY: 180,
            scale: isMatched ? [1, 1.22, 0.94, 1.04, 1] : 1,
          }}
          transition={{
            scale: { duration: 0.4, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] },
          }}
          className={`absolute inset-0 flex items-center justify-center rounded-2xl select-none border-4 ${
            isMatched
              ? 'text-5xl shadow-card-matched card-matched-shimmer overflow-hidden'
              : 'text-4xl bg-white shadow-coral-tinted'
          }`}
          style={{
            ...(isMatched
              ? { backgroundColor: 'var(--color-card-matched)', borderColor: 'var(--color-card-matched-border)' }
              : { borderColor: 'var(--color-card-active-border)' }
            ),
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          role="img"
          aria-label={`Card ${index + 1}: ${emoji}${isMatched ? ', matched' : ''}`}
          aria-hidden={!showFront || undefined}
        >
          {isImageUrl
            ? <img src={emoji} alt="" className="w-4/5 h-4/5 object-contain" draggable={false} />
            : emoji
          }
          {isMatched && (
            <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-success flex items-center justify-center text-white text-xs leading-none select-none" aria-hidden="true">
              ✓
            </span>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
