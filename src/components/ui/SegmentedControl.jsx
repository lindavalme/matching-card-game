export default function SegmentedControl({ options, value, onChange }) {
  return (
    <div
      className="flex"
      style={{
        backgroundColor: 'var(--bg-surface-alt)',
        borderRadius: 'var(--radius-sm)',
        padding: 'var(--gap-seg-pad)',
        gap: 'var(--gap-seg)',
      }}
      role="group"
    >
      {options.map(opt => {
        const selected = opt.value === value
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            aria-pressed={selected}
            className="relative flex-1 flex flex-col items-center justify-end py-2 px-1 transition-all"
            style={{
              borderRadius: 'var(--radius-seg)',
              backgroundColor: selected ? 'var(--bg-surface)' : 'transparent',
              border: selected ? '2px solid var(--border-selected)' : '2px solid transparent',
              color: selected ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-sm)',
            }}
          >
            {opt.preview && (
              <span className="text-base mb-0.5" aria-hidden="true">{opt.preview}</span>
            )}
            {selected && (
              <span
                className="absolute -top-1 -right-1 flex items-center justify-center text-xxs"
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--pip-selected-bg)',
                  border: '2px solid var(--pip-selected-border)',
                  color: '#ffffff',
                  fontWeight: 700,
                }}
                aria-hidden="true"
              >
                <CheckIcon weight="bold" />
              </span>
            )}
            <span className="relative">{opt.label}</span>
            {opt.hint && (
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{opt.hint}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}import { CheckIcon } from '@phosphor-icons/react'

