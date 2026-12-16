import { ArrowClockwiseIcon, HouseIcon, MoonIcon, PlayIcon, SparkleIcon, SpeakerHighIcon } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import useGameStore from '../store/gameStore.js'
import useNavigationStore from '../store/navigationStore.js'
import { selectActiveTheme } from '../config/themes.js'
import CTAButton from './ui/CTAButton.jsx'
import HoldButton from './ui/HoldButton.jsx'
import PairStars from './ui/PairStars.jsx'
import Toggle from './ui/Toggle.jsx'
import { DARK_MODE_ENABLED } from '../utils/flags.js'

const HOLD_STYLE = {
  borderRadius: 'var(--radius-md)',
  border: '2px solid var(--border-surface)',
  fontFamily: 'var(--font-display)',
  fontSize: 'var(--text-md)',
  color: 'var(--btn-secondary-text)',
  backgroundColor: 'var(--btn-secondary-bg)',
}

function MiniToggleRow({ icon, label, checked, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex justify-center" style={{ fontSize: 20, width: 24, color: 'var(--text-primary)' }} aria-hidden="true">{icon}</span>
      <span
        className="flex-1"
        style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', color: 'var(--text-primary)' }}
      >
        {label}
      </span>
      <Toggle checked={checked} onChange={onChange} label={label} />
    </div>
  )
}

export default function PauseOverlay() {
  const { grid, matched, difficulty, resume, resetGame, startGame, settings, updateSettings } = useGameStore()
  const theme = useGameStore(selectActiveTheme)
  const { navigateFresh } = useNavigationStore()

  const total = grid.length / 2
  const found = matched.length / 2

  function handleQuit() {
    resetGame()
    navigateFresh('home')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="absolute inset-0 flex overflow-y-auto p-5"
      style={{
        zIndex: 'var(--z-modal)',
        backgroundColor: 'color-mix(in srgb, var(--bg-app) 70%, transparent)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="m-auto flex flex-col items-center gap-4 w-full max-w-xs p-5"
        style={{
          borderRadius: 'var(--radius-xl)',
          backgroundColor: 'var(--bg-surface)',
          border: '2px solid var(--border-surface)',
        }}
        role="dialog"
        aria-label="Game paused"
      >
        <h2 className="text-heading" style={{ color: 'var(--text-primary)' }}>
          Paused
        </h2>

        <div className="flex flex-col items-center gap-1">
          <PairStars total={total} found={found} size={20} />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {found} of {total} pairs found
          </p>
        </div>

        <CTAButton onClick={resume} autoFocus>Resume <PlayIcon weight="fill" /></CTAButton>

        <div className="w-full flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-3">
            <HoldButton onActivate={() => startGame(difficulty, theme.cards)} className="py-4" style={HOLD_STYLE}>
              Restart <ArrowClockwiseIcon weight="bold" />
            </HoldButton>
            <HoldButton onActivate={handleQuit} className="py-4" style={HOLD_STYLE}>
              Home <HouseIcon weight="fill" />
            </HoldButton>
          </div>
          <p className="text-center text-xs" style={{ color: 'var(--text-tertiary)' }}>
            Grown-ups: press and hold
          </p>
        </div>

        <div
          className="w-full flex flex-col gap-3 pt-4"
          style={{ borderTop: '1px solid var(--border-surface)' }}
        >
          <MiniToggleRow
            icon={<SpeakerHighIcon weight="fill" />}
            label="Sound"
            checked={settings.soundEnabled}
            onChange={v => updateSettings({ soundEnabled: v })}
          />
          {DARK_MODE_ENABLED && (
            <MiniToggleRow
              icon={<MoonIcon weight="fill" />}
              label="Dark mode"
              checked={settings.darkMode}
              onChange={v => updateSettings({ darkMode: v })}
            />
          )}
          <MiniToggleRow
            icon={<SparkleIcon weight="fill" />}
            label="Animations"
            checked={settings.animations}
            onChange={v => updateSettings({ animations: v })}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
