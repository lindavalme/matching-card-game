export default function SecondaryButton({ children, onClick, fullWidth = true, icon, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 transition-opacity active:opacity-70 active:translate-y-px ${fullWidth ? 'w-full' : ''} ${className}`}
      style={{
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--btn-secondary-bg)',
        color: 'var(--btn-secondary-text)',
        fontFamily: 'var(--font-display)',
        fontSize: 'var(--text-md)',
        padding: '20px 20px',
        minHeight: '52px',
      }}
    >
      {icon && <span className="flex" aria-hidden="true">{icon}</span>}
      {children}
    </button>
  )
}
