const PALETTE = {
  Green: ['900','800','700','600','500','400','300','200','100','050'],
  Warm:  ['900','700','600','400','300','200','100'],
  Coral: ['700','500','200','050'],
  Amber: ['700','500','300'],
  Silver:['500','300','100','050'],
  Bronze:['500','300','050'],
}

const SEMANTIC = [
  ['--bg-app',              'bg.app'],
  ['--bg-surface',          'bg.surface'],
  ['--bg-surface-alt',      'bg.surface-alt'],
  ['--bg-surface-selected', 'bg.surface-selected'],
  ['--bg-hero',             'bg.hero'],
  ['--text-primary',        'text.primary'],
  ['--text-secondary',      'text.secondary'],
  ['--text-destructive',    'text.destructive'],
  ['--text-accent',         'text.accent'],
  ['--btn-cta-face',        'btn.cta-face'],
  ['--btn-secondary-bg',    'btn.secondary-bg'],
  ['--card-back-face',      'card.back-face'],
  ['--card-matched-bg',     'card.matched-bg'],
  ['--card-miss-face',      'card.miss-face'],
  ['--badge-bg',            'badge.bg'],
  ['--hud-pill-bg',         'hud.pill-bg'],
]

function Swatch({ varName, label, size = 56 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 10,
          backgroundColor: varName.startsWith('--') ? `var(${varName})` : varName,
          border: '1.5px solid rgba(0,0,0,0.08)',
        }}
      />
      <span style={{ fontSize: 10, fontFamily: 'monospace', color: 'var(--text-secondary)', textAlign: 'center', maxWidth: size + 16 }}>
        {label}
      </span>
    </div>
  )
}

export default {
  title: 'Foundations/Colors',
}

export const Palette = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 32, padding: 8 }}>
    {Object.entries(PALETTE).map(([family, shades]) => (
      <div key={family}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 10 }}>
          {family}
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {shades.map(shade => (
            <Swatch
              key={shade}
              varName={`--color-${family.toLowerCase()}-${shade}`}
              label={`${shade}`}
            />
          ))}
        </div>
      </div>
    ))}
  </div>
)

export const SemanticAliases = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 32, padding: 8 }}>
    <div>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 10 }}>
        Semantic tokens (change with dark mode)
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {SEMANTIC.map(([varName, label]) => (
          <Swatch key={varName} varName={varName} label={label} size={48} />
        ))}
      </div>
    </div>
  </div>
)
