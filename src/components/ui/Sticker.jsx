import CardFace from './CardFace.jsx'

/** A die-cut sticker showing one card picture. Gold ones have a glow and a sparkle. */
export default function Sticker({ face, gold = false, size = 72, lifted = false, style }) {
  const edge = Math.max(2, size * 0.035)
  return (
    <span
      aria-hidden="true"
      className="relative flex items-center justify-center shrink-0 select-none"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        backgroundColor: '#ffffff',
        border: `${edge}px solid ${gold ? 'var(--color-amber-500)' : '#E8DFD2'}`,
        boxShadow: lifted
          ? '0 12px 20px rgba(0,0,0,0.28)'
          : gold
            ? '0 0 0 3px rgba(245,216,64,0.6), 0 3px 0 rgba(0,0,0,0.16)'
            : '0 3px 0 rgba(0,0,0,0.16)',
        ...style,
      }}
    >
      <CardFace id={face} size={size * 0.78} />
      {gold && (
        <svg
          viewBox="0 0 24 24"
          width={size * 0.34}
          height={size * 0.34}
          style={{ position: 'absolute', top: -size * 0.1, right: -size * 0.1 }}
        >
          <path
            d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
            fill="var(--color-amber-300)"
            stroke="var(--color-amber-500)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  )
}
