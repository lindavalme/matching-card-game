import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { getCustomColorsEnabled } from '../utils/flags.js'

function SectionHeader({ title }) {
  return (
    <h2
      className="text-xs font-semibold uppercase tracking-widest mb-3 px-4"
      style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-secondary)' }}
    >
      {title}
    </h2>
  )
}

function ToggleRow({ label, description, checked, onChange }) {
  const id = label.toLowerCase().replace(/\s+/g, '-')
  return (
    <label
      htmlFor={id}
      className="flex items-center justify-between py-4 px-5 cursor-pointer select-none"
    >
      <div>
        <p className="text-body-md" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-primary)' }}>
          {label}
        </p>
        {description && (
          <p className="text-xs mt-0.5" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-secondary)' }}>
            {description}
          </p>
        )}
      </div>
      <div className="relative ml-4 shrink-0">
        <input
          id={id}
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
        />
        <div
          className={`w-12 h-7 rounded-full transition-colors duration-200 ${
            checked ? 'bg-secondary' : 'bg-charcoal-200'
          }`}
        >
          <div
            className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-soft transition-transform duration-200 ${
              checked ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </div>
      </div>
    </label>
  )
}

function DifficultySelector({ value, onChange }) {
  return (
    <div className="flex gap-2 py-2">
      {[
        { id: 'easy',    label: 'Baby 🐻' },
        { id: 'hard',    label: 'Mama 🐻' },
        { id: 'hardest', label: 'Papa 🐻' },
      ].map(opt => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          aria-pressed={value === opt.id}
          className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
            value === opt.id
              ? 'bg-secondary text-white shadow-btn-secondary'
              : 'bg-white text-charcoal-500 border-2 border-border hover:border-charcoal-300'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

export default function SettingsScreen() {
  const { goBack, navigate } = useNavigationStore()
  const { settings, updateSettings, resetLeaderboard } = useGameStore()
  const prevVolume = useRef(settings.volume > 0 ? settings.volume : 80)
  const [customColorsEnabled, setCustomColorsEnabled] = useState(false)

  useEffect(() => {
    getCustomColorsEnabled().then(setCustomColorsEnabled)
  }, [])

  function handleResetLeaderboard() {
    if (window.confirm('Reset all leaderboard scores? This cannot be undone.')) {
      resetLeaderboard()
    }
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg-page)' }}>
      {/* Header */}
      <header className="flex items-center gap-3 px-6 py-4 border-b" style={{ borderColor: 'var(--color-border-default)' }}>
        <button
          onClick={goBack}
          className="w-11 h-11 flex items-center justify-center rounded-xl text-charcoal-400 hover:bg-charcoal-100 transition-colors text-xl"
          aria-label="Go back"
        >
          ←
        </button>
        <h1
          className="text-heading-md"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}
        >
          ⚙️ Settings
        </h1>
      </header>

      <main className="flex-1 px-6 py-6 space-y-8 overflow-y-auto pb-12">
        {/* Gameplay */}
        <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <SectionHeader title="Gameplay" />
          <div className="rounded-xl px-4 shadow-soft" style={{ backgroundColor: 'var(--color-bg-surface)' }}>
            <p className="text-body-sm pt-3 pb-1 px-5" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-secondary)' }}>
              Default difficulty
            </p>
            <DifficultySelector
              value={settings.defaultDifficulty}
              onChange={v => updateSettings({ defaultDifficulty: v })}
            />
            <div className="pb-1" />
          </div>
        </motion.section>

        {/* Audio */}
        <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <SectionHeader title="Audio" />
          <div className="rounded-xl px-4 shadow-soft" style={{ backgroundColor: 'var(--color-bg-surface)' }}>
            <div className="py-4 px-5 flex items-center gap-4">
              <button
                onClick={() => {
                  if (settings.volume > 0) {
                    prevVolume.current = settings.volume
                    updateSettings({ volume: 0 })
                  } else {
                    updateSettings({ volume: prevVolume.current })
                  }
                }}
                className="text-xl leading-none w-8 h-8 flex items-center justify-center rounded-lg hover:bg-charcoal-100 transition-colors"
                aria-label={settings.volume === 0 ? 'Unmute' : 'Mute'}
              >
                {settings.volume === 0 ? '🔇' : '🔊'}
              </button>
              <input
                type="range"
                min="0" max="100"
                value={settings.volume}
                onChange={e => {
                  const v = Number(e.target.value)
                  if (v > 0) prevVolume.current = v
                  updateSettings({ volume: v })
                }}
                className="flex-1 accent-indigo-500"
                aria-label={`Volume: ${settings.volume}%`}
              />
              <span
                className="text-sm w-10 text-right"
                style={{ fontFamily: 'var(--font-numeric)', color: 'var(--color-text-secondary)' }}
              >
                {settings.volume}%
              </span>
            </div>
          </div>
        </motion.section>

        {/* Display */}
        <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <SectionHeader title="Display" />
          <div className="rounded-xl px-4 shadow-soft divide-y" style={{ backgroundColor: 'var(--color-bg-surface)', borderColor: 'var(--color-border-default)' }}>
            <ToggleRow
              label="Dark Mode"
              checked={settings.darkMode}
              onChange={v => updateSettings({ darkMode: v })}
            />
            <ToggleRow
              label="Animations"
              description="Turn off for a simpler experience"
              checked={settings.animations}
              onChange={v => updateSettings({ animations: v })}
            />

            {customColorsEnabled && (
              <div className="py-4 px-5">
                <button
                  onClick={() => navigate('color-picker')}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="text-body-md" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-primary)' }}>
                    Custom Colors
                  </span>
                  <span className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>›</span>
                </button>
              </div>
            )}
          </div>
        </motion.section>

        {/* Danger zone */}
        <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="border-t-2 pt-8" style={{ borderColor: 'var(--color-border-default)' }}>
            <SectionHeader title="Danger Zone" />
            <div className="rounded-xl px-4 py-6 flex flex-col items-center gap-3" style={{ backgroundColor: 'var(--color-primary-bg)' }}>
              <p
                className="text-sm text-center"
                style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-secondary)' }}
              >
                This will permanently delete all saved scores.
              </p>
              <button
                onClick={handleResetLeaderboard}
                className="px-6 py-3 border-2 rounded-xl font-semibold text-sm hover:bg-coral-100 transition-colors"
                style={{ fontFamily: 'var(--font-display)', borderColor: 'var(--color-primary-hover)', color: 'var(--color-primary-emphasis)' }}
              >
                Reset Leaderboard
              </button>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  )
}
