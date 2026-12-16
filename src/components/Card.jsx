import { CheckIcon } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import CardFace from './ui/CardFace.jsx'
import { cardName } from './ui/cardArt.jsx'

// Opacity-based face visibility: at the 90° midpoint of the flip (0.2s into 0.4s),
// back face fades out and front face fades in. This is the reliable cross-browser
// approach because Safari/WebKit does not honour backface-visibility:hidden when
// Framer Motion is involved (compositing layers break the 3D context).
const FLIP_DURATION = 0.4
const MIDPOINT_DELAY = FLIP_DURATION / 2

export default function Card({ face, isFlipped, isMatched, isMismatched, index, onClick }) {
  const showFront = isFlipped || isMatched

  // A wrong guess is not shown as an error: the card just wobbles and flips back.
  // A match settles into a calm tint and gets a ✓, so state never relies on colour alone.
  const faceTokens = isMatched
    ? {
        face:      'var(--card-matched-bg)',
        highlight: 'var(--card-matched-border)',
        stroke:    'var(--card-matched-border)',
        pip:       'var(--card-matched-pip)',
        pipSymbol: <CheckIcon weight="bold" />,
      }
    : {
        face:      'var(--card-faceup-face)',
        highlight: 'var(--card-faceup-stroke)',
        stroke:    'var(--card-faceup-stroke)',
        shadow:    'inset 0 -6px var(--card-faceup-shadow)',
        pip:       null,
        pipSymbol: null,
      }

  return (
    <motion.div
      className="w-full h-full relative"
      style={{ perspective: '800px', WebkitPerspective: '800px' }}
      whileHover={!showFront ? { scale: 1.05 } : {}}
      animate={isMismatched
        ? { rotate: [0, -4, 4, -3, 3, 0], scale: 1 }
        : isMatched
        ? { rotate: [0, -8, 8, -5, 5, 0], scale: 0.95 }
        : { rotate: 0, scale: 1 }
      }
      transition={isMismatched
        ? { duration: 0.6, ease: 'easeInOut' }
        : isMatched
        ? { rotate: { duration: 0.7, delay: 0.3 }, scale: { duration: 0.4, delay: 0.9 } }
        : { type: 'spring', stiffness: 300, damping: 20 }
      }
    >
      {/* Inner container — rotates for the 3D flip */}
      <motion.div
        animate={{ rotateY: showFront ? 180 : 0 }}
        transition={{ duration: FLIP_DURATION, ease: [0.4, 0, 0.2, 1] }}
        style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d', WebkitTransformStyle: 'preserve-3d' }}
      >

        {/* ── BACK FACE (face-down) ──────────────────────────────────── */}
        <motion.button
          className="absolute inset-0 cursor-pointer"
          animate={{ opacity: showFront ? 0 : 1 }}
          transition={{ duration: 0.01, delay: MIDPOINT_DELAY }}
          style={{
            borderRadius: 'var(--radius-card)',
            backgroundColor: 'var(--card-back-face)',
            border: 'var(--elevation-card-stroke) solid var(--card-back-stroke)',
            boxShadow: `inset 0 3px rgba(255,255,255,0.50), inset 0 -5.5px rgba(0,0,0,0.45)`,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            containerType: 'size',
          }}
          data-card-index={index}
          onClick={() => onClick(index)}
                    disabled={showFront}
          tabIndex={showFront ? -1 : 0}
          aria-label={`Card ${index + 1}: face down`}
          aria-hidden={showFront || undefined}
        >
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden" style={{ borderRadius: 'var(--radius-card)' }}>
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
              className="relative select-none"
              style={{ fontFamily: 'var(--font-display)', fontSize: '56cqmin', lineHeight: 1, color: '#ffffff', zIndex: 'var(--z-card-content)' }}
              aria-hidden="true"
            >
              ?
            </span>
          </div>
        </motion.button>

        {/* ── FRONT FACE (face-up / matched / mismatch) ─────────────── */}
        <motion.div
          initial={{ rotateY: 180, scale: 1, opacity: 0 }}
          animate={{
            rotateY: 180,
            scale: isMatched ? [1, Number('1.18'), 0.91, 1.04, 1] : 1,
            opacity: showFront ? 1 : 0,
          }}
          transition={{
            scale:   { duration: 0.7, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] },
            opacity: { duration: 0.01, delay: MIDPOINT_DELAY },
          }}
          className="absolute inset-0 select-none"
          style={{
            borderRadius: 'var(--radius-card)',
            backgroundColor: faceTokens.face,
            borderTop:    `4px solid ${faceTokens.highlight}`,
            borderLeft:   `var(--elevation-card-stroke) solid ${faceTokens.stroke}`,
            borderRight:  `var(--elevation-card-stroke) solid ${faceTokens.stroke}`,
            borderBottom: `var(--elevation-card-stroke) solid ${faceTokens.stroke}`,
            boxShadow: faceTokens.shadow,
            containerType: 'size',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          role="img"
          aria-label={`Card ${index + 1}: ${cardName(face)}${isMatched ? ', matched' : ''}`}
          aria-hidden={!showFront || undefined}
        >
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden" style={{ borderRadius: 'var(--radius-card)' }}>
            {/* The picture scales with the card so it stays big on every board */}
            <div style={{ width: '78cqmin', height: '78cqmin', zIndex: 'var(--z-card-content)' }}>
              <CardFace id={face} />
            </div>
          </div>

          {/* Pip badge — ✓ or ✕ in corner, outside clip wrapper so it's not cut off */}
          {faceTokens.pipSymbol && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              className="absolute flex items-center justify-center font-bold select-none"
              style={{
                top: '2px',
                right: '2px',
                width: 'clamp(18px, 20cqmin, 30px)',
                height: 'clamp(18px, 20cqmin, 30px)',
                borderRadius: '50%',
                backgroundColor: faceTokens.pip,
                border: `2px solid var(--pip-selected-border)`,
                color: '#ffffff',
                fontSize: 'clamp(10px, 11cqmin, 17px)',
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
