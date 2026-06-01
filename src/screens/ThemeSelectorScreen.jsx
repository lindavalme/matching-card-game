import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { nanaboobooTheme, ourFamilyTheme, ourFamily2Theme } from '../config/themes.js'
import useImagePreloader from '../hooks/useImagePreloader.js'
import useDynamicThemeCards from '../hooks/useDynamicThemeCards.js'
import ScreenShell from '../components/ui/ScreenShell.jsx'

const AVAILABLE_THEMES = [
  { id: 'animals',    name: 'Animals',    description: '🐶🐱🐰🐻🦊🐼', emoji: '🐾', preview: '' },
  { id: 'food',       name: 'Food',       description: '🍕🍔🍟🍦🍩🍪',   emoji: '🍕', preview: '' },
  { id: 'ourfamily',  name: 'Our Family', description: '🥰👩🏻👨🏾‍🦲👧🏾👩🏻‍🦱👨🏻👦🏻👩🏾🐶', emoji: '🥰', preview: '' },
  { id: 'ourfamily2', name: 'Our Family #2', description: '🥰', emoji: '🥰', preview: '' },
    { id: 'nanabooboo', name: 'NaNaBooBoo', description: '🧒🏾 ➡️ 👧🏾 🫶 💕', emoji: '👧🏾', preview: '' },

]

const COMING_SOON = [
  { id: 'space', name: 'Space', description: 'Blast off — coming soon', emoji: '🚀', preview: '🚀🌙⭐🌟' },
]

function ThemeRow({ id, name, description, emoji, preview, selected, onSelect, locked = false }) {
  /* Mini card grid preview */
  const dots = preview.split('').filter(Boolean).slice(0, 4)

  return (
    <button
      onClick={!locked ? onSelect : undefined}
      disabled={locked}
      className="w-full flex items-center gap-4 text-left transition-opacity"
      style={{
        padding: '14px 16px',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: selected ? 'var(--bg-surface-selected)' : 'var(--bg-surface)',
        border: `2px solid ${selected ? 'var(--border-selected)' : 'var(--border-surface)'}`,
        opacity: locked ? 0.5 : 1,
        cursor: locked ? 'default' : 'pointer',
        position: 'relative',
      }}
      aria-pressed={selected && !locked}
    >
      {/* Mini card grid
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 4,
          width: 56,
          height: 56,
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        {[0, 1, 2, 3].map(i => (
          <div
            key={i}
            className="flex items-center justify-center text-sm"
            style={{
              borderRadius: 6,
              backgroundColor: i % 2 === 0 ? 'var(--card-back-face)' : 'var(--bg-surface-alt)',
              border: `1.5px solid var(--card-back-stroke)`,
            }}
          >
            {i % 2 === 0 ? <span style={{ color: '#fff', fontSize: 11, fontFamily: 'var(--font-display)' }}>?</span> : dots[i >> 1] ?? ''}
          </div>
        ))}
      </div> */}

      {/* Name + description */}
      <div className="flex-1 min-w-0">
        <p
          className="text-md"
          style={{
            color: locked ? 'var(--text-tertiary)' : selected ? 'var(--text-primary)' : 'var(--text-primary)',
            fontFamily: 'var(--font-display)',
          }}
        >
          {name}
        </p>
        <p
          className="text-xs mt-0.5"
          style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-label)' }}
        >
          {description}
        </p>
        {!locked && (
          <p
            className="text-xs mt-1"
            style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-label)' }}
          >
            {preview}
          </p>
        )}
      </div>

      {/* Check pip or lock */}
      {selected && !locked && (
        <span
          className="flex items-center justify-center text-xs font-bold shrink-0"
          style={{
            width: 22,
            height: 22,
            borderRadius: '50%',
            backgroundColor: 'var(--pip-selected-bg)',
            color: '#ffffff',
          }}
          aria-hidden="true"
        >
          ✓
        </span>
      )}
      {locked && (
        <span className="text-xl shrink-0" aria-label="Coming soon">🔒</span>
      )}
    </button>
  )
}

export default function ThemeSelectorScreen() {
  const { goBack } = useNavigationStore()
  const { currentThemeId, setTheme } = useGameStore()
  const { cards: nanaCards } = useDynamicThemeCards(nanaboobooTheme)
  const { cards: familyCards } = useDynamicThemeCards(ourFamilyTheme)
  const { cards: family2Cards } = useDynamicThemeCards(ourFamily2Theme)
  useImagePreloader([...nanaCards, ...familyCards, ...family2Cards])

  function selectAndReturn(id) {
    setTheme(id)
    setTimeout(goBack, 350)
  }

  return (
    <ScreenShell title="Choose a theme" onBack={goBack}>
      <div className="flex flex-col gap-3 pt-4">

        <p className="text-label mb-1" style={{ color: 'var(--text-secondary)' }}>AVAILABLE</p>

        {AVAILABLE_THEMES.map((theme, i) => (
          <motion.div
            key={theme.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <ThemeRow
              {...theme}
              selected={currentThemeId === theme.id}
              onSelect={() => selectAndReturn(theme.id)}
            />
          </motion.div>
        ))}

        <p className="text-label mt-4 mb-1" style={{ color: 'var(--text-secondary)' }}>COMING SOON</p>

        {COMING_SOON.map((theme, i) => (
          <motion.div
            key={theme.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (AVAILABLE_THEMES.length + i) * 0.05 }}
          >
            <ThemeRow {...theme} selected={false} locked />
          </motion.div>
        ))}
      </div>
    </ScreenShell>
  )
}
