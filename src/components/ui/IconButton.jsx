export default function IconButton({ icon, onClick, 'aria-label': ariaLabel, className = '' }) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className={`flex items-center justify-center transition-opacity active:opacity-70 ${className}`}
      style={{
        width: 'var(--icon-btn-size)',
        height: 'var(--icon-btn-size)',
        borderRadius: 'var(--radius-icon-btn)',
        backgroundColor: 'var(--btn-icon-bg)',
        border: 'var(--icon-btn-border)',
        color: 'var(--btn-icon-color)',
        fontSize: 'var(--icon-btn-icon-size)',
        flexShrink: 0,
      }}
    >
      {icon}
    </button>
  )
}
