const SCALE = [
  { cls: 'text-hero',    label: 'hero — 72px',    sample: 'Twinzy' },
  { cls: 'text-title',   label: 'title — 42px',   sample: 'Twinzy' },
  { cls: 'text-heading', label: 'heading — 28px',  sample: 'Choose a theme' },
  { cls: 'text-cta',     label: 'cta — 38px',      sample: 'Play! 🐾' },
  { cls: 'text-card-q',  label: 'card-q — 26px',   sample: '?' },
  { cls: 'text-xl',      label: 'xl — 22px',        sample: 'Amazing job!' },
  { cls: 'text-lg',      label: 'lg — 20px',        sample: 'Sound effects' },
  { cls: 'text-md',      label: 'md — 18px',        sample: 'Change theme' },
  { cls: 'text-base',    label: 'base — 16px',      sample: '★ New High Score!' },
  { cls: 'text-sm',      label: 'sm — 14px',        sample: 'Baby 🐻  Mama 🐻  Papa 🐻' },
  { cls: 'text-xs',      label: 'xs — 12px',        sample: 'Furry friends to match' },
  { cls: 'text-xxs',     label: 'xxs — 11px',       sample: 'CHOOSE YOUR LEVEL' },
]

export default {
  title: 'Foundations/Typography',
}

export const FredokaScale = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 20, padding: 8 }}>
    {SCALE.map(({ cls, label, sample }) => (
      <div key={cls} style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
        <span
          style={{
            fontFamily: 'var(--font-label)',
            fontSize: 11,
            color: 'var(--text-tertiary)',
            minWidth: 120,
            flexShrink: 0,
          }}
        >
          {label}
        </span>
        <span className={cls} style={{ color: 'var(--text-primary)' }}>
          {sample}
        </span>
      </div>
    ))}
  </div>
)

export const LabelStyle = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 8 }}>
    <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 4 }}>
      Label — system-ui, uppercase, tracked
    </p>
    {['CHOOSE YOUR LEVEL', 'AVAILABLE', 'COMING SOON', 'GAMEPLAY', 'APPEARANCE', 'DATA'].map(t => (
      <span key={t} className="text-label" style={{ color: 'var(--text-secondary)' }}>
        {t}
      </span>
    ))}
  </div>
)
