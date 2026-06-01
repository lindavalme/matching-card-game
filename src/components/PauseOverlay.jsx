import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import useGameStore from '../store/gameStore.js'
import useNavigationStore from '../store/navigationStore.js'
import CTAButton from './ui/CTAButton.jsx'
import Toggle from './ui/Toggle.jsx'
import { DARK_MODE_ENABLED } from '../utils/flags.js'

const HOLD_MS = 1500

function MiniToggleRow({ icon, label, checked, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <span style={{ fontSize: 16, width: 20, textAlign: 'center' }}>{icon}</span>
      <span
        className="flex-1"
        style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}
      >
        {label}
      </span>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  )
}

function ForceWinButton({ onActivate }) {
  const [pressing, setPressing] = useState(false)
  const timerRef = useRef(null)

  function start() {
    setPressing(true)
    timerRef.current = setTimeout(() => {
      setPressing(false)
      onActivate()
    }, HOLD_MS)
  }

  function cancel() {
    clearTimeout(timerRef.current)
    setPressing(false)
  }

  return (
    <button
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      className="relative w-full py-3 overflow-hidden select-none"
      style={{
        borderRadius: 'var(--radius-md)',
        border: '2px dashed var(--border-surface)',
        fontFamily: 'var(--font-display)',
        fontSize: 'var(--text-sm)',
        color: 'var(--text-tertiary)',
        backgroundColor: 'transparent',
      }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: 'left', backgroundColor: 'var(--bg-surface-selected)' }}
        animate={{ scaleX: pressing ? 1 : 0 }}
        transition={pressing ? { duration: HOLD_MS / 1000, ease: 'linear' } : { duration: 0 }}
      />
      <span className="relative" style={{ zIndex: 1 }}>⚡ Force Win</span>
    </button>
  )
}

export default function PauseOverlay() {
  const { resume, resetGame, forceWin, settings, updateSettings } = useGameStore()
  const { navigate } = useNavigationStore()

  function handleQuit() {
    resetGame()
    navigate('home')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-8"
      style={{
        zIndex: 'var(--z-modal)',
        backgroundColor: 'color-mix(in srgb, var(--bg-app) 88%, transparent)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="flex flex-col items-center gap-5 w-full max-w-xs"
      >
        <span className="text-5xl select-none" aria-hidden="true">⏸</span>

        <h2
          className="text-heading"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
        >
          Paused
        </h2>

        <CTAButton onClick={resume} fullWidth>Resume ▶</CTAButton>

        <button
          onClick={handleQuit}
          className="w-full py-4 transition-opacity active:opacity-70"
          style={{
            borderRadius: 'var(--radius-md)',
            border: '2px solid var(--border-surface)',
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-md)',
            color: 'var(--btn-secondary-text)',
            backgroundColor: 'var(--btn-secondary-bg)',
          }}
          autoFocus
        >
          Quit to Home 🏠
        </button>

        <ForceWinButton onActivate={forceWin} />

        {/* Quick settings */}
        <div
          className="w-full flex flex-col gap-3 pt-4"
          style={{ borderTop: '1px solid var(--border-surface)' }}
        >
          <MiniToggleRow
            icon="🔊"
            label="Sound"
            checked={settings.volume > 0}
            onChange={v => updateSettings({ volume: v ? 80 : 0 })}
          />
          {DARK_MODE_ENABLED && (
            <MiniToggleRow
              icon="🌙"
              label="Dark mode"
              checked={settings.darkMode}
              onChange={v => updateSettings({ darkMode: v })}
            />
          )}
          <MiniToggleRow
            icon="✨"
            label="Animations"
            checked={settings.animations}
            onChange={v => updateSettings({ animations: v })}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
