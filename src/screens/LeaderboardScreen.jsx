import { useState } from 'react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { formatTime } from '../utils/scoreUtils.js'
import ScreenShell from '../components/ui/ScreenShell.jsx'
import SegmentedControl from '../components/ui/SegmentedControl.jsx'
import CTAButton from '../components/ui/CTAButton.jsx'

const MEDALS = [
  {
    rank: 1,
    icon: '🥇',
    label: '1st place',
    bg:      'var(--color-amber-300)',
    border:  'var(--color-amber-500)',
    textPrimary: 'var(--color-amber-700)',
    iconBg: 'var(--color-amber-300)',
  },
  {
    rank: 2,
    icon: '🥈',
    label: '2nd place',
    bg:      'var(--color-silver-050)',
    border:  'var(--color-silver-500)',
    textPrimary: '#666',
    iconBg: 'var(--color-silver-100)',
  },
  {
    rank: 3,
    icon: '🥉',
    label: '3rd place',
    bg:      'var(--color-bronze-050)',
    border:  'var(--color-bronze-500)',
    textPrimary: 'var(--color-bronze-500)',
    iconBg: 'var(--color-bronze-300)',
  },
]

function PodiumEntry({ entry, medal, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="flex items-center gap-3 p-4 rounded-xl"
      style={{
        backgroundColor: medal.bg,
        border: `2px solid ${medal.border}`,
      }}
    >
      <div
        className="flex items-center justify-center text-xl shrink-0"
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          backgroundColor: medal.iconBg,
          border: `2px solid ${medal.border}`,
        }}
      >
        {medal.icon}
      </div>
      <div className="flex-1">
        <p
          className="text-xxs text-label mb-0.5"
          style={{ color: medal.textPrimary }}
        >
          {medal.label}
        </p>
        <p
          className="text-heading"
          style={{ color: medal.textPrimary, fontFamily: 'var(--font-display)' }}
        >
          {formatTime(entry.time)}
        </p>
        <p
          className="text-xs"
          style={{ color: medal.textPrimary, fontFamily: 'var(--font-display)', opacity: 0.8 }}
        >
          {entry.moves} moves
        </p>
      </div>
    </motion.div>
  )
}

function ListEntry({ entry, rank, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: (index + 3) * 0.04 }}
      className="flex items-center gap-3 py-3"
      style={{ borderBottom: '1px solid var(--border-surface)' }}
    >
      <span
        className="text-sm w-6 shrink-0 text-center"
        style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-display)' }}
      >
        {rank}
      </span>
      <span
        className="text-heading flex-1"
        style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}
      >
        {formatTime(entry.time)}
      </span>
      <span
        className="text-sm"
        style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-display)' }}
      >
        {entry.moves} moves
      </span>
    </motion.div>
  )
}

const TAB_OPTIONS = [
  { value: 'easy',    label: 'Baby 🐻' },
  { value: 'hard',    label: 'Mama 🐻' },
  { value: 'hardest', label: 'Papa 🐻' },
]

export default function LeaderboardScreen() {
  const { goBack, navigate } = useNavigationStore()
  const { leaderboard } = useGameStore()
  const [tab, setTab] = useState('easy')

  const entries = leaderboard[tab] ?? []
  const podium  = entries.slice(0, 3)
  const rest    = entries.slice(3)

  return (
    <ScreenShell title="Scores" onBack={goBack}>
      <div className="flex flex-col gap-6 pt-4">

        {/* Difficulty tabs */}
        <SegmentedControl
          options={TAB_OPTIONS}
          value={tab}
          onChange={setTab}
        />

        {entries.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-16">
            <span className="text-5xl" aria-hidden="true">🏆</span>
            <p
              className="text-heading text-center"
              style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-display)' }}
            >
              No scores yet
            </p>
            <p
              className="text-sm text-center"
              style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-display)' }}
            >
              Finish a game to appear here!
            </p>
            <div className="w-full mt-2">
              <CTAButton onClick={() => navigate('home')}>Play Now</CTAButton>
            </div>
          </div>
        ) : (
          <>
            {/* Podium — top 3 */}
            <div className="flex flex-col gap-2" aria-label="Top 3 scores">
              {podium.map((entry, i) => (
                <PodiumEntry key={entry.timestamp} entry={entry} medal={MEDALS[i]} index={i} />
              ))}
            </div>

            {/* Remaining entries */}
            {rest.length > 0 && (
              <div>
                <p
                  className="text-label mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  PREVIOUS
                </p>
                {rest.map((entry, i) => (
                  <ListEntry key={entry.timestamp} entry={entry} rank={i + 4} index={i} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </ScreenShell>
  )
}
