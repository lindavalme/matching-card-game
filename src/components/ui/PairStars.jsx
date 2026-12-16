/** One star per pair. Progress a child can read without numbers. */
export default function PairStars({ total, found, size = 22 }) {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-1"
      role="img"
      aria-label={`${found} of ${total} pairs found`}
    >
      {Array.from({ length: total }, (_, i) => {
        const filled = i < found
        return (
          <svg
            key={i}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden="true"
            style={{ transform: filled ? 'scale(1)' : 'scale(0.82)', transition: 'transform var(--motion-transition-slow) cubic-bezier(0.34, 1.56, 0.64, 1)' }}
          >
            <path
              d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"
              fill={filled ? 'var(--color-amber-300)' : 'var(--star-empty)'}
              stroke={filled ? 'var(--color-amber-500)' : 'var(--star-empty)'}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        )
      })}
    </div>
  )
}
