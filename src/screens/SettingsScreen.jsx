import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import ScreenShell from '../components/ui/ScreenShell.jsx'
import Toggle from '../components/ui/Toggle.jsx'
import { DARK_MODE_ENABLED } from '../utils/flags.js'

function SectionLabel({ children }) {
  return (
    <p
      className="text-label mb-2 mt-6 first:mt-0"
      style={{ color: 'var(--text-secondary)' }}
    >
      {children}
    </p>
  )
}

function SettingsGroup({ children }) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ backgroundColor: 'var(--bg-surface)', border: '1.5px solid var(--border-surface)' }}
    >
      {children}
    </div>
  )
}

function ToggleRow({ icon, label, sublabel, checked, onChange, id, divider = true }) {
  return (
    <label
      htmlFor={id}
      className="flex items-center gap-3 py-4 px-4 cursor-pointer select-none"
      style={{ borderBottom: divider ? '1px solid var(--border-surface)' : 'none' }}
    >
      <div
        className="flex items-center justify-center text-lg shrink-0"
        style={{
          width: 36,
          height: 36,
          borderRadius: 'var(--radius-xs)',
          backgroundColor: 'var(--bg-surface-selected)',
        }}
        aria-hidden="true"
      >
        {icon}
      </div>
      <div className="flex-1">
        <p
          className="text-md"
          style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}
        >
          {label}
        </p>
        {sublabel && (
          <p
            className="text-xs mt-0.5"
            style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-label)' }}
          >
            {sublabel}
          </p>
        )}
      </div>
      <Toggle id={id} checked={checked} onChange={onChange} />
    </label>
  )
}

function DestructiveRow({ icon, label, sublabel, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 py-4 px-4 w-full text-left transition-opacity active:opacity-70"
    >
      <div
        className="flex items-center justify-center text-lg shrink-0"
        style={{
          width: 36,
          height: 36,
          borderRadius: 'var(--radius-xs)',
          backgroundColor: 'var(--color-coral-050)',
        }}
        aria-hidden="true"
      >
        {icon}
      </div>
      <div className="flex-1">
        <p
          className="text-md"
          style={{ color: 'var(--text-destructive)', fontFamily: 'var(--font-display)' }}
        >
          {label}
        </p>
        {sublabel && (
          <p
            className="text-xs mt-0.5"
            style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-label)' }}
          >
            {sublabel}
          </p>
        )}
      </div>
      <span style={{ color: 'var(--text-destructive)', fontSize: 18 }}>›</span>
    </button>
  )
}

export default function SettingsScreen() {
  const { goBack } = useNavigationStore()
  const { settings, updateSettings, resetLeaderboard } = useGameStore()

  function handleReset() {
    if (window.confirm('Reset all scores? This cannot be undone.')) {
      resetLeaderboard()
    }
  }

  return (
    <ScreenShell title="Settings" onBack={goBack}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col pt-4 pb-12"
      >
        {/* GAMEPLAY */}
        <SectionLabel>GAMEPLAY</SectionLabel>
        <SettingsGroup>
          <ToggleRow
            id="sound-effects"
            icon="🔊"
            label="Sound effects"
            checked={!!settings.soundEnabled}
            onChange={v => updateSettings({ soundEnabled: v })}
            divider
          />
          <ToggleRow
            id="vibration"
            icon="📳"
            label="Vibration"
            checked={!!settings.vibration}
            onChange={v => updateSettings({ vibration: v })}
            divider={false}
          />
        </SettingsGroup>

        {/* APPEARANCE */}
        <SectionLabel>APPEARANCE</SectionLabel>
        <SettingsGroup>
          {DARK_MODE_ENABLED && (
            <ToggleRow
              id="dark-mode"
              icon="🌙"
              label="Dark mode"
              checked={settings.darkMode}
              onChange={v => updateSettings({ darkMode: v })}
              divider
            />
          )}
          <ToggleRow
            id="animations"
            icon="✨"
            label="Animations"
            sublabel="Turn off for a simpler experience"
            checked={settings.animations}
            onChange={v => updateSettings({ animations: v })}
            divider={false}
          />
        </SettingsGroup>

        {/* DATA */}
        <SectionLabel>DATA</SectionLabel>
        <SettingsGroup>
          <DestructiveRow
            icon="🗑️"
            label="Reset scores"
            sublabel="Clears every saved score on this device"
            onClick={handleReset}
          />
        </SettingsGroup>

        {/* Version footer */}
        <p
          className="text-center mt-8 text-xxs"
          style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-label)' }}
        >
          Scores and settings are saved only on this device.
        </p>
      </motion.div>
    </ScreenShell>
  )
}
