import { ConfettiIcon, HandWavingIcon, HouseIcon, StickerIcon } from '@phosphor-icons/react'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { selectActiveTheme } from '../config/themes.js'
import ParticleCanvas from '../components/ParticleCanvas.jsx'
import { getSuggestion } from '../utils/adaptiveDifficulty.js'
import CTAButton from '../components/ui/CTAButton.jsx'
import Sticker from '../components/ui/Sticker.jsx'
import { cardName } from '../components/ui/cardArt.jsx'
import SecondaryButton from '../components/ui/SecondaryButton.jsx'
import HoldButton from '../components/ui/HoldButton.jsx'
import { DIFFICULTY_LEVELS } from '../utils/gameLogic.js'
import { speak, voiceOn } from '../utils/voice.js'

/* Fallback star for the hero zone when a win has no sticker (not normally seen) */
function StarIllustration() {
  return (
    <svg
      width="128"
      height="128"
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer glow ring */}
      <circle cx="48" cy="48" r="44" fill="var(--color-amber-300)" opacity="0.25" />
      {/* Inner ring */}
      <circle cx="48" cy="48" r="36" fill="var(--color-amber-300)" opacity="0.5" />
      {/* Star body */}
      <polygon
        points="48,14 56,38 82,38 61,55 69,79 48,63 27,79 35,55 14,38 40,38"
        fill="var(--color-amber-300)"
        stroke="var(--color-amber-500)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Star highlight */}
      <polygon
        points="48,20 53,36 68,36 56,46"
        fill="white"
        opacity="0.35"
      />
    </svg>
  )
}

export default function WinScreen() {
  const { navigate, navigateFresh } = useNavigationStore()
  const { lastWin, difficulty, performanceHistory, startGame, sessionGames, settings } = useGameStore()
  const theme = useGameStore(selectActiveTheme)

  const sticker       = lastWin?.sticker ?? null
  const unlockedScene = lastWin?.unlockedScene ?? null
  const suggestion = getSuggestion(performanceHistory, difficulty)

  // Grown-ups can ask for a "time for a break?" moment every few wins
  const onBreak = settings.breakAfter > 0 && sessionGames > 0 && sessionGames % settings.breakAfter === 0
  const levelIndex = DIFFICULTY_LEVELS.findIndex(l => l.value === difficulty)
  const suggestedLevel = DIFFICULTY_LEVELS[levelIndex + (suggestion === 'harder' ? 1 : -1)]

  // Say what was earned, after the cheer from the last match
  useEffect(() => {
    if (!voiceOn(settings)) return
    if (sticker) speak('You got a new sticker!', { interrupt: false })
    if (unlockedScene) speak('A new scene!', { interrupt: false })
    if (onBreak) speak('That was fun! Time for a little break?', { interrupt: false })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="relative min-h-full flex flex-col overflow-hidden">

      {/* Hero zone — forest green with spotlight effect */}
      <div
        className="relative flex-1 flex flex-col items-center justify-end pb-4 pt-12"
        style={{
          backgroundColor: 'var(--bg-hero)',
        }}
      >
        {/* Spotlight radial gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 60% at 50% 80%, rgba(255,255,255,0.08) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle ray lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `repeating-conic-gradient(
              from 0deg at 50% 100%,
              rgba(255,255,255,0.04) 0deg,
              transparent 3deg,
              transparent 12deg
            )`,
          }}
          aria-hidden="true"
        />

        <ParticleCanvas colors={theme.particleColors} />

        {/* You Win text */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-hero text-center relative z-10 leading-none"
          style={{ color: 'var(--text-on-dark)', fontFamily: 'var(--font-display)' }}
        >
          You Win!
        </motion.h1>
        <motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.35 }}
          className="text-xl text-center relative z-10 mt-1"
          style={{ color: 'var(--text-accent)', fontFamily: 'var(--font-display)' }}
        >
          Amazing job!
        </motion.p>

        {/* The sticker just earned — overlaps the boundary */}
        <motion.div
          initial={{ scale: 0.2, rotate: -25, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 220, damping: 12 }}
          className="relative z-20 mt-4 -mb-12"
        >
          {sticker
            ? <Sticker face={sticker.face} gold={sticker.gold} size={132} lifted />
            : <StarIllustration />}
        </motion.div>

        {/* Concave SVG wave — paints linen over the bottom edge to soften the cut */}
        <svg
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full pointer-events-none z-10"
          style={{ display: 'block', marginBottom: '-1px' }}
          viewBox="0 0 390 56"
          preserveAspectRatio="none"
          height="56"
        >
          <path
            d="M0,56 L0,20 Q195,60 390,20 L390,56 Z"
            fill="var(--bg-app)"
          />
        </svg>
      </div>

      {/* Neutral zone — warm linen */}
      <div
        className="flex flex-col items-center gap-5"
        style={{
          backgroundColor: 'var(--bg-app)',
          padding: '60px var(--screen-padding-x) var(--screen-padding-bottom)',
        }}
      >
        {/* What was earned */}
        {sticker && (
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.35 }}
            className="flex flex-col items-center gap-1 text-center"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <p className="text-heading" style={{ color: 'var(--text-primary)' }}>New sticker!</p>
            <p className="text-md" style={{ color: 'var(--text-secondary)' }}>
              {sticker.gold ? `A gold ${cardName(sticker.face).toLowerCase()}` : cardName(sticker.face)}
            </p>
            {unlockedScene && (
              <p
                className="text-md mt-2 px-4 py-1"
                style={{ color: 'var(--text-primary)', backgroundColor: 'var(--bg-surface-selected)', border: '2px solid var(--border-selected)', borderRadius: 999 }}
              >
                New scene: {unlockedScene.name}!
              </p>
            )}
          </motion.div>
        )}

        {/* Play Again */}
        <motion.div
          className="w-full"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.35 }}
        >
          {onBreak ? (
            <div className="flex flex-col items-center gap-3">
              <p className="text-center text-lg" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
                Time for a little break?
              </p>
              <CTAButton onClick={() => navigateFresh('home')}>All done! <HandWavingIcon weight="fill" /></CTAButton>
              <HoldButton
                onActivate={() => { startGame(difficulty, theme.cards); navigateFresh('game') }}
                className="w-full py-3"
                style={{
                  borderRadius: 'var(--radius-md)',
                  border: '2px solid var(--border-surface)',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-md)',
                  color: 'var(--btn-secondary-text)',
                  backgroundColor: 'var(--btn-secondary-bg)',
                }}
              >
                Keep playing
              </HoldButton>
              <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Grown-ups: press and hold</p>
            </div>
          ) : (
            <CTAButton
              onClick={() => { startGame(difficulty, theme.cards); navigateFresh('game') }}
            >
              Play Again! <ConfettiIcon weight="fill" />
            </CTAButton>
          )}
        </motion.div>

        {/* Adaptive suggestion */}
        {suggestion && suggestedLevel && !onBreak && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.3 }}
            className="flex items-center gap-2 text-sm"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-secondary)' }}
          >
            <span>
              {suggestion === 'harder' ? `Ready for ${suggestedLevel.fullName}? 🐻` : `Want to try ${suggestedLevel.fullName}? 🐻`}
            </span>
            <button
              onClick={() => {
                const d = suggestedLevel.value
                startGame(d, theme.cards)
                navigateFresh('game')
              }}
              className="underline"
              style={{ color: 'var(--text-primary)' }}
            >
              Try it!
            </button>
          </motion.div>
        )}

        {/* Secondary CTAs */}
        <motion.div
          className="flex gap-3 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.3 }}
        >
          <SecondaryButton onClick={() => navigate('stickers')} icon={<StickerIcon weight="fill" />}>Stickers</SecondaryButton>
          <SecondaryButton onClick={() => navigateFresh('home')} icon={<HouseIcon weight="fill" />}>Home</SecondaryButton>
        </motion.div>
      </div>
    </div>
  )
}
