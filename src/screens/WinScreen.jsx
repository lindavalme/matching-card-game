import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { selectActiveTheme } from '../config/themes.js'
import { formatTime } from '../utils/scoreUtils.js'
import ParticleCanvas from '../components/ParticleCanvas.jsx'
import { getSuggestion } from '../utils/adaptiveDifficulty.js'
import CTAButton from '../components/ui/CTAButton.jsx'
import HighScoreBadge from '../components/ui/HighScoreBadge.jsx'
import useDynamicThemeCards from '../hooks/useDynamicThemeCards.js'

/* Star SVG illustration that "bridges" the hero and neutral zones */
function StarIllustration() {
  return (
    <svg
      width="96"
      height="96"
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
  const { lastResult, difficulty, performanceHistory, startGame } = useGameStore()
  const theme = useGameStore(selectActiveTheme)

  const { cards: resolvedCards } = useDynamicThemeCards(theme)
  const result     = lastResult ?? { moves: 0, time: 0, isHighScore: false }
  const suggestion = getSuggestion(performanceHistory, difficulty)

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">

      {/* Hero zone — forest green with spotlight effect */}
      <div
        className="relative flex flex-col items-center justify-end pb-4 pt-12"
        style={{
          backgroundColor: 'var(--bg-hero)',
          minHeight: '52%',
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

        <ParticleCanvas colors={theme.particles.colors} />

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

        {/* Star illustration — overlaps the boundary */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 250, damping: 16 }}
          className="relative z-20 mt-4 -mb-12"
        >
          <StarIllustration />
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
        className="flex-1 flex flex-col items-center gap-5 pt-16 pb-8"
        style={{
          backgroundColor: 'var(--bg-app)',
          padding: '64px var(--screen-padding-x) var(--screen-padding-bottom)',
        }}
      >
        {/* High score badge */}
        <HighScoreBadge visible={result.isHighScore} />

        {/* Stats row */}
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.35 }}
          className="flex items-center gap-6 w-full justify-center"
        >
          <div className="flex flex-col items-center gap-0.5">
            <span
              className="text-xxs text-label"
              style={{ color: 'var(--text-secondary)' }}
            >
              TIME
            </span>
            <span
              className="text-heading"
              style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}
            >
              {formatTime(result.time)}
            </span>
          </div>
          <div style={{ width: 1, height: 32, backgroundColor: 'var(--border-surface)' }} aria-hidden="true" />
          <div className="flex flex-col items-center gap-0.5">
            <span
              className="text-xxs text-label"
              style={{ color: 'var(--text-secondary)' }}
            >
              MOVES
            </span>
            <span
              className="text-heading"
              style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}
            >
              {result.moves}
            </span>
          </div>
        </motion.div>

        {/* Play Again */}
        <motion.div
          className="w-full"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.35 }}
        >
          <CTAButton
            onClick={() => { startGame(difficulty, resolvedCards); navigateFresh('game') }}
          >
            Play Again! 🎉
          </CTAButton>
        </motion.div>

        {/* Adaptive suggestion */}
        {suggestion && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.3 }}
            className="flex items-center gap-2 text-sm"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-secondary)' }}
          >
            <span>
              {suggestion === 'harder'
                ? difficulty === 'hard' ? 'Ready for Papa Bear? 🐻' : 'Ready for Mama Bear? 🐻'
                : difficulty === 'hardest' ? 'Want to try Mama Bear? 🐻' : 'Want to try Baby Bear? 🐻'}
            </span>
            <button
              onClick={() => {
                const d = suggestion === 'harder'
                  ? (difficulty === 'easy' ? 'hard' : 'hardest')
                  : (difficulty === 'hardest' ? 'hard' : 'easy')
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
          {[
            { label: 'Scores 🏆', screen: 'leaderboard' },
            { label: 'Home 🏠',   screen: 'home' },
          ].map(({ label, screen }) => (
            <button
              key={screen}
              onClick={() => navigate(screen)}
              className="flex-1 transition-opacity active:opacity-70"
              style={{
                padding: '14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--btn-secondary-bg)',
                color: 'var(--btn-secondary-text)',
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-md)',
              }}
            >
              {label}
            </button>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
