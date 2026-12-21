import { CaretRightIcon, MoonIcon, SparkleIcon, SpeakerHighIcon, TimerIcon, TrashIcon, UserSoundIcon, VibrateIcon } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import ScreenShell from '../components/ui/ScreenShell.jsx'
import Toggle from '../components/ui/Toggle.jsx'
import SegmentedControl from '../components/ui/SegmentedControl.jsx'
import { DARK_MODE_ENABLED } from '../utils/flags.js'

const BREAK_OPTIONS = [
  { value: 0,  label: 'Off' },
  { value: 3,  label: '3' },
  { value: 5,  label: '5' },
  { value: 10, label: '10' },
]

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
          color: 'var(--text-primary)',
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
          color: 'var(--text-destructive)',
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
      <CaretRightIcon weight="bold" size={18} color="var(--text-destructive)" aria-hidden="true" />
    </button>
  )
}

export default function SettingsScreen() {
  const { goBack } = useNavigationStore()
  const { settings, updateSettings, resetStickerBook, totalWins } = useGameStore()

  function handleReset() {
    if (window.confirm('Remove every sticker and lock the scenes again? This cannot be undone.')) {
      resetStickerBook()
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
        {/* SOUND */}
        <SectionLabel>SOUND</SectionLabel>
        <SettingsGroup>
          <ToggleRow
            id="sound-effects"
            icon={<SpeakerHighIcon weight="fill" />}
            label="Sound"
            sublabel="Turns off effects and voice"
            checked={!!settings.soundEnabled}
            onChange={v => updateSettings({ soundEnabled: v })}
          />
          <ToggleRow
            id="voice"
            icon={<UserSoundIcon weight="fill" />}
            label="Voice"
            sublabel="Says card names and cheers"
            checked={settings.voiceEnabled !== false}
            onChange={v => updateSettings({ voiceEnabled: v })}
          />
          <ToggleRow
            id="vibration"
            icon={<VibrateIcon weight="fill" />}
            label="Vibration"
            checked={!!settings.vibration}
            onChange={v => updateSettings({ vibration: v })}
            divider={false}
          />
        </SettingsGroup>

        {/* PLAYING */}
        <SectionLabel>PLAYING</SectionLabel>
        <SettingsGroup>
          <ToggleRow
            id="show-stats"
            icon={<TimerIcon weight="fill" />}
            label="Show moves and time"
            sublabel="Hidden by default while playing. Scores always count them."
            checked={!!settings.showStats}
            onChange={v => updateSettings({ showStats: v })}
          />
          <div className="py-4 px-4">
            <p className="text-md" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
              Suggest a break
            </p>
            <p className="text-xs mt-0.5 mb-3" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-label)' }}>
              After this many wins in one visit. The next game needs a press and hold.
            </p>
            <SegmentedControl
              options={BREAK_OPTIONS}
              value={settings.breakAfter ?? 0}
              onChange={v => updateSettings({ breakAfter: v })}
            />
          </div>
        </SettingsGroup>

        {/* APPEARANCE */}
        <SectionLabel>APPEARANCE</SectionLabel>
        <SettingsGroup>
          {DARK_MODE_ENABLED && (
            <ToggleRow
              id="dark-mode"
              icon={<MoonIcon weight="fill" />}
              label="Dark mode"
              checked={settings.darkMode}
              onChange={v => updateSettings({ darkMode: v })}
              divider
            />
          )}
          <ToggleRow
            id="animations"
            icon={<SparkleIcon weight="fill" />}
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
          <div className="flex items-center justify-between py-4 px-4" style={{ borderBottom: '1.5px solid var(--border-surface)' }}>
            <p className="text-md" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>Games won</p>
            <p className="text-md" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-display)' }}>{totalWins}</p>
          </div>
          <DestructiveRow
            icon={<TrashIcon weight="fill" />}
            label="Reset sticker book"
            sublabel="Removes every sticker and locks the scenes again"
            onClick={handleReset}
          />
        </SettingsGroup>

        {/* Version footer */}
        <p
          className="text-center mt-8 text-xxs"
          style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-label)' }}
        >
          Stickers and settings are saved only on this device.
        </p>
      </motion.div>
    </ScreenShell>
  )
}
