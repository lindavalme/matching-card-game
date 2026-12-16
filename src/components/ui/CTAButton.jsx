import { motion } from 'framer-motion'

/**
 * 3D-extruded primary action button.
 * Structure: outer-stroke > base-extrusion > face > shine-strip > content
 */
export default function CTAButton({ children, onClick, fullWidth = true, disabled = false, pulse = false, autoFocus = false }) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      autoFocus={autoFocus}
      animate={pulse ? { scale: [1, 1.03, 1] } : {}}
      transition={pulse ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      className={`relative select-none ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      style={{
        /* Outer stroke shell */
        borderRadius: 'var(--radius-lg)',
        border: 'var(--elevation-cta-stroke) solid var(--btn-cta-stroke)',
        /* Bottom padding creates the extrusion depth */
        paddingBottom: 'var(--elevation-cta)',
        backgroundColor: 'var(--btn-cta-shadow)',
      }}
    >
      {/* Face */}
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{
          borderRadius: 'calc(var(--radius-lg) - 4px)',
          backgroundColor: 'var(--btn-cta-face)',
          /* Top highlight border */
          borderTop: '2.5px solid var(--btn-cta-highlight)',
          minHeight: '60px',
          padding: '20px 24px',
        }}
      >
        {/* Shine strip */}
        <div
          className="absolute left-0 right-0"
          style={{
            top: 0,
            height: '38%',
            borderRadius: 'calc(var(--radius-lg) - 4px) calc(var(--radius-lg) - 4px) 60% 60% / calc(var(--radius-lg) - 4px) calc(var(--radius-lg) - 4px) 40% 40%',
            backgroundColor: 'var(--btn-cta-shine)',
            opacity: 0.45,
            pointerEvents: 'none',
          }}
        />
        {/* Content */}
        <span
          className="relative z-10 text-cta flex items-center justify-center gap-3"
          style={{
            color: 'var(--text-on-cta)',
            fontFamily: 'var(--font-display)',
          }}
        >
          {children}
        </span>
      </div>
    </motion.button>
  )
}
