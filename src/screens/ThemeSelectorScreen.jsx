import { CheckIcon } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { THEMES } from '../config/themes.js'
import ScreenShell from '../components/ui/ScreenShell.jsx'
import MiniCard from '../components/ui/MiniCard.jsx'

function ThemeTile({ theme, selected, onSelect }) {
  return (
    <button
      onClick={onSelect}
      aria-pressed={selected}
      className="relative w-full flex flex-col items-center gap-3 p-4"
      style={{
        borderRadius: 'var(--radius-xl)',
        backgroundColor: selected ? 'var(--bg-surface-selected)' : 'var(--bg-surface)',
        border: `3px solid ${selected ? 'var(--border-selected)' : 'var(--border-surface)'}`,
      }}
    >
      <span className="grid grid-cols-6 gap-2" aria-hidden="true">
        {theme.cards.slice(0, 6).map(face => <MiniCard key={face} face={face} width={40} />)}
      </span>
      <span className="text-xl" style={{ color: 'var(--text-primary)' }}>{theme.name}</span>
      {selected && (
        <span
          className="absolute flex items-center justify-center text-sm"
          style={{
            top: -10,
            right: 14,
            width: 28,
            height: 28,
            borderRadius: '50%',
            backgroundColor: 'var(--pip-selected-bg)',
            color: '#ffffff',
          }}
          aria-hidden="true"
        >
          <CheckIcon weight="bold" />
        </span>
      )}
    </button>
  )
}

export default function ThemeSelectorScreen() {
  const { goBack } = useNavigationStore()
  const { currentThemeId, setTheme } = useGameStore()

  function selectAndReturn(id) {
    setTheme(id)
    setTimeout(goBack, 350)
  }

  return (
    <ScreenShell title="Choose a theme" onBack={goBack}>
      <div className="flex-1 flex flex-col justify-center gap-4">
        {Object.values(THEMES).map((theme, i) => (
          <motion.div
            key={theme.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <ThemeTile
              theme={theme}
              selected={currentThemeId === theme.id}
              onSelect={() => selectAndReturn(theme.id)}
            />
          </motion.div>
        ))}
      </div>
    </ScreenShell>
  )
}
