import { motion } from 'framer-motion'


export default function Card({ emoji, isFlipped, isMatched, isMismatched, index, onClick, onFocus }) {
  const showFront = isFlipped || isMatched
  const isImageUrl = typeof emoji === 'string' && emoji.startsWith('http')

  // Derive front-face token set based on state
  const faceTokens = isMismatched
    ? {
        base:        'var(--card-miss-base)',
        face:        'var(--card-miss-face)',
        highlight:   'var(--card-miss-stroke)',
        stroke:      'var(--card-miss-stroke)',
        // shadow:      `0 var(--elevation-card) 0 0 var(--card-miss-base), 0 0 0 var(--elevation-card-stroke) var(--card-miss-stroke)`,
        pip:         'var(--card-miss-pip)',
        pipSymbol:   '✕',
      }
    : isMatched
    ? {
        base:        'var(--card-matched-border)',
        face:        'var(--card-matched-bg)',
        highlight:   'var(--card-matched-border)',
        stroke:      'var(--card-matched-border)',
        // shadow:      `0 var(--elevation-card) 0 0 var(--card-matched-border)`,
        pip:         'var(--card-matched-pip)',
        pipSymbol:   '✓',
      }
    : {
        base:        'var(--card-faceup-base)',
        face:        'var(--card-faceup-face)',
        highlight:   'var(--card-faceup-stroke)',
        stroke:      'var(--card-faceup-stroke)',
        pip:         null,
        pipSymbol:   null,
      }

  return (
    <motion.div
      className="w-full h-full relative"
      style={{ perspective: '800px' }}
      whileHover={!showFront ? { scale: 1.05 } : {}}
      animate={isMismatched
        ? { x: [-12, 12, -8, 8, -4, 4, 0] }
        : { x: 0 }
      }
      transition={isMismatched
        ? { duration: Number('var(--motion-shake-duration)'.replace('var(--motion-shake-duration)', '0.35')), ease: [0.36, 0.07, 0.19, 0.97] }
        : { type: 'spring', stiffness: 300, damping: 20 }
      }
    >
      {/* Inner container — rotates for the 3D flip */}
      <motion.div
        animate={{ rotateY: showFront ? 180 : 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d' }}
      >

        {/* ── BACK FACE (face-down) ──────────────────────────────────── */}
        <button
          className="absolute inset-0 flex items-center justify-center overflow-hidden cursor-pointer"
          style={{
            borderRadius: 'var(--radius-card)',
            backgroundColor: 'var(--card-back-face)',
            border: 'var(--elevation-card-stroke) solid var(--card-back-stroke)',
            boxShadow: `inset 0 3px rgba(255,255,255,0.50), inset 0 -5.5px rgba(0,0,0,0.45)`,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          data-card-index={index}
          onClick={() => onClick(index)}
          onFocus={onFocus}
          disabled={showFront}
          tabIndex={showFront ? -1 : 0}
          aria-label={`Card ${index + 1}: face down`}
          aria-hidden={showFront || undefined}
        >
          {/* Center dot grid — 3×3, behind the ? */}
          <div
            className="absolute inset-0 pointer-events-none flex items-center justify-center"
            style={{ zIndex: 'var(--z-card-dots)' }}
            aria-hidden="true"
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5px' }}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(d => (
                <span
                  key={d}
                  style={{
                    display: 'block',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.3)',
                  }}
                />
              ))}
            </div>
          </div>
          {/* Shine strip */}
          <div
            className="absolute left-0 right-0 top-0 pointer-events-none"
            style={{
              height: '36%',
              background: `linear-gradient(to bottom, rgba(255,255,255,0.16) 100%, transparent 100%)`,
              borderRadius: 'var(--radius-card) var(--radius-card) 60% 60% / 30% 30% 60% 60%',
              zIndex: 'var(--z-card-shine)',
            }}
            aria-hidden="true"
          />
          {/* ? mark */}
          <span
            className="relative text-card-q select-none"
            style={{ color: '#ffffff', zIndex: 'var(--z-card-content)' }}
            aria-hidden="true"
          >
            ?
          </span>
        </button>

        {/* ── FRONT FACE (face-up / matched / mismatch) ─────────────── */}
        <motion.div
          initial={{ rotateY: 180, scale: 1 }}
          animate={{
            rotateY: 180,
            scale: isMatched ? [1, Number('1.18'), 0.91, 1.04, 1] : 1,
          }}
          transition={{
            scale: { duration: 0.7, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] },
          }}
          className="absolute inset-0 flex items-center justify-center overflow-hidden select-none"
          style={{
            borderRadius: 'var(--radius-card)',
            backgroundColor: faceTokens.face,
            borderTop:    `2px solid ${faceTokens.highlight}`,
            borderLeft:   `var(--elevation-card-stroke) solid ${faceTokens.stroke}`,
            borderRight:  `var(--elevation-card-stroke) solid ${faceTokens.stroke}`,
            borderBottom: `var(--elevation-card-stroke) solid ${faceTokens.stroke}`,
            boxShadow: faceTokens.shadow,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          role="img"
          aria-label={`Card ${index + 1}: ${emoji}${isMatched ? ', matched' : ''}`}
          aria-hidden={!showFront || undefined}
        >
          {/* Emoji or image */}
          {isImageUrl
            ? <img src={emoji} alt="" className="w-4/5 h-4/5 object-contain" draggable={false} />
            : <span className="text-3xl" style={{ zIndex: 'var(--z-card-content)' }}>{emoji}</span>
          }

          {/* Pip badge — ✓ or ✕ in corner */}
          {faceTokens.pipSymbol && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              className="absolute flex items-center justify-center font-bold select-none"
              style={{
                top: '2px',
                right: '2px',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                backgroundColor: faceTokens.pip,
                border: `2px solid var(--pip-selected-border)`,
                color: '#ffffff',
                fontSize: '10px',
                zIndex: 'var(--z-card-pip)',
              }}
              aria-hidden="true"
            >
              {faceTokens.pipSymbol}
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
