import { CaretRightIcon, GearSixIcon, PawPrintIcon, SpeakerHighIcon, SpeakerSlashIcon, StickerIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { selectActiveTheme } from '../config/themes.js'
import CTAButton from '../components/ui/CTAButton.jsx'
import IconButton from '../components/ui/IconButton.jsx'
import SegmentedControl from '../components/ui/SegmentedControl.jsx'
import HoldButton from '../components/ui/HoldButton.jsx'
import CardFan from '../components/ui/CardFan.jsx'
import MiniCard from '../components/ui/MiniCard.jsx'
import { DIFFICULTY_LEVELS, FIRST_DIFFICULTY } from '../utils/gameLogic.js'

function GridDots({ cols, rows }) {
  return (
    <span
      style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: '3px' }}
      aria-hidden="true"
    >
      {Array.from({ length: cols * rows }).map((_, i) => (
        <span
          key={i}
          style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: 'currentColor', opacity: 0.6 }}
        />
      ))}
    </span>
  )
}

const DIFFICULTY_OPTIONS = DIFFICULTY_LEVELS.map(l => ({
  value:   l.value,
  label:   l.label,
  hint:    `${l.pairs} pairs`,
  preview: <GridDots cols={l.cols} rows={l.rows} />,
}))

export default function HomeScreen() {
  const { navigate } = useNavigationStore()
  const { settings, startGame, updateSettings, stickers } = useGameStore()
  // A dot on the sticker book when there are stickers waiting in the tray
  const hasNewSticker = stickers.some(s => s.scene === null)
  const theme = useGameStore(selectActiveTheme)
  const [selectedDifficulty, setSelectedDifficulty] = useState(settings.defaultDifficulty ?? FIRST_DIFFICULTY)

  function handlePlay() {
    startGame(selectedDifficulty, theme.cards)
    navigate('game')
  }

  return (
    <div
      className="min-h-full flex flex-col"
      style={{
        backgroundColor: 'var(--bg-app)',
        padding: '20px var(--screen-padding-x) 28px',
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <span className="relative flex">
          <IconButton icon={<StickerIcon weight="fill" />} onClick={() => navigate('stickers')} aria-label={hasNewSticker ? 'Sticker book, you have stickers to place' : 'Sticker book'} />
          {hasNewSticker && (
            <span
              aria-hidden="true"
              className="absolute"
              style={{ top: -3, right: -3, width: 16, height: 16, borderRadius: '50%', backgroundColor: 'var(--color-amber-300)', border: '2.5px solid var(--bg-app)' }}
            />
          )}
        </span>
        <div className="flex items-center gap-2">
        <IconButton
          icon={settings.soundEnabled ? <SpeakerHighIcon weight="fill" /> : <SpeakerSlashIcon weight="fill" />}
          onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
          aria-label={settings.soundEnabled ? 'Sound on. Tap to mute' : 'Sound off. Tap to unmute'}
        />
        <HoldButton
          onActivate={() => navigate('settings')}
          aria-label="Settings (grown-ups, press and hold)"
          style={{
            width: 'var(--icon-btn-size)',
            height: 'var(--icon-btn-size)',
            borderRadius: 'var(--radius-icon-btn)',
            backgroundColor: 'var(--btn-icon-bg)',
            border: 'var(--icon-btn-border)',
            fontSize: 'var(--icon-btn-icon-size)',
            color: 'var(--btn-icon-color)',
          }}
        >
          <GearSixIcon weight="fill" />
        </HoldButton>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-5">

        {/* Title */}
        <div className="flex flex-col items-center gap-3 mb-1">
          <CardFan face={theme.icon} width={76} />
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 56, color: 'var(--text-primary)', lineHeight: 1 }}>
            Twinzy
          </h1>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Find the matching pairs!
          </p>
        </div>

        <div>
          <p className="text-label mb-2" style={{ color: 'var(--text-secondary)' }}>SIZE</p>
          <SegmentedControl
            options={DIFFICULTY_OPTIONS}
            value={selectedDifficulty}
            onChange={setSelectedDifficulty}
          />
        </div>

        <div>
          <p className="text-label mb-2" style={{ color: 'var(--text-secondary)' }}>THEME</p>
          <button
            onClick={() => navigate('theme-selector')}
            className="flex items-center gap-3 w-full transition-opacity active:opacity-70"
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface)',
              border: '2px solid var(--border-surface)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-lg)',
            }}
          >
            <span className="flex gap-1.5" aria-hidden="true">
              {theme.cards.slice(0, 3).map(face => <MiniCard key={face} face={face} width={32} />)}
            </span>
            <span className="flex-1 text-left">{theme.name}</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '1.4em' }} aria-hidden="true"><CaretRightIcon weight="bold" /></span>
          </button>
        </div>

        <CTAButton onClick={handlePlay} pulse>
          Play! <PawPrintIcon weight="fill" />
        </CTAButton>
      </div>
    </div>
  )
}
