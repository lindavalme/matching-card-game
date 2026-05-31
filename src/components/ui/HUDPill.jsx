export default function HUDPill({ label, value }) {
  return (
    <div
      className="flex flex-col items-center"
      style={{
        backgroundColor: 'var(--hud-pill-bg)',
        borderRadius: 'var(--hud-pill-radius)',
        padding: 'var(--hud-pill-padding)',
        minWidth: 'var(--hud-pill-min-width)',
      }}
    >
      <span
        className="text-xxs uppercase tracking-widest"
        style={{ color: 'var(--hud-pill-label)', fontFamily: 'var(--font-label)', letterSpacing: 'var(--text-label-tracking)' }}
      >
        {label}
      </span>
      <span
        className="text-lg font-bold leading-tight"
        style={{ color: 'var(--hud-pill-value)', fontFamily: 'var(--font-display)' }}
      >
        {value}
      </span>
    </div>
  )
}
