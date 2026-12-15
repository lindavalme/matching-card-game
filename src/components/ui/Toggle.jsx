export default function Toggle({ checked, onChange, id, label }) {
  return (
    <label
      htmlFor={id}
      className="relative inline-flex items-center cursor-pointer select-none"
      style={{ width: '52px', height: '30px' }}
    >
      <input
        id={id}
        type="checkbox"
        className="sr-only"
        aria-label={label}
        checked={checked}
        onChange={e => onChange(e.target.checked)}
      />
      {/* Track */}
      <div
        className="w-full h-full transition-colors"
        style={{
          borderRadius: 'var(--radius-full)',
          backgroundColor: checked ? 'var(--toggle-on)' : 'var(--toggle-off)',
          border: `2px solid ${checked ? 'var(--toggle-on-border)' : 'var(--toggle-off-border)'}`,
          transition: 'background-color var(--motion-transition-std), border-color var(--motion-transition-std)',
        }}
      />
      {/* Thumb */}
      <div
        className="absolute top-1"
        style={{
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          backgroundColor: 'var(--toggle-thumb)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
          transform: checked ? 'translateX(24px)' : 'translateX(3px)',
          transition: 'transform var(--motion-transition-std)',
        }}
      />
    </label>
  )
}
