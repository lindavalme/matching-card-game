import { MedalIcon, TrophyIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { formatTime } from '../utils/scoreUtils.js'
import ScreenShell from '../components/ui/ScreenShell.jsx'
import SegmentedControl from '../components/ui/SegmentedControl.jsx'
import CTAButton from '../components/ui/CTAButton.jsx'
import CardFan from '../components/ui/CardFan.jsx'
import { DIFFICULTY_LEVELS } from '../utils/gameLogic.js'

const MEDALS = [
  { label: '1st place', bg: 'var(--medal-gold-bg)',    border: 'var(--color-amber-500)',  text: 'var(--medal-gold-text)' },
  { label: '2nd place', bg: 'var(--color-silver-050)', border: 'var(--color-silver-500)', text: 'var(--medal-silver-text)' },
  { label: '3rd place', bg: 'var(--color-bronze-050)', border: 'var(--color-bronze-500)', text: 'var(--medal-bronze-text)' },
]

const formatDate = timestamp =>
  new Date(timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })

function PodiumEntry({ entry, medal, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="flex items-center gap-3 p-4"
      style={{
        borderRadius: 'var(--radius-md)',
        backgroundColor: medal.bg,
        border: `2px solid ${medal.border}`,
        color: medal.text,
      }}
    >
      <span className="text-heading flex" role="img" aria-label={medal.label}><MedalIcon weight="fill" /></span>
      <span className="text-heading flex-1">{formatTime(entry.time)}</span>
      <span className="flex flex-col items-end">
        <span className="text-base">{entry.moves} moves</span>
        <span className="text-xs">{formatDate(entry.timestamp)}</span>
      </span>
    </motion.div>
  )
}

function EmptyPlace({ medal }) {
  return (
    <div
      className="flex items-center gap-3 p-4"
      style={{
        borderRadius: 'var(--radius-md)',
        border: '2px dashed var(--border-surface)',
        color: 'var(--text-tertiary)',
      }}
    >
      <span className="text-heading flex" style={{ opacity: 0.6 }} aria-hidden="true"><MedalIcon weight="fill" /></span>
      <span className="text-base">Play again to fill {medal.label.replace(' place', '')} place</span>
    </div>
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
      <span className="text-sm w-6 shrink-0 text-center" style={{ color: 'var(--text-tertiary)' }}>
        {rank}
      </span>
      <span className="text-lg flex-1" style={{ color: 'var(--text-primary)' }}>
        {formatTime(entry.time)}
      </span>
      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
        {entry.moves} moves · {formatDate(entry.timestamp)}
      </span>
    </motion.div>
  )
}

export default function LeaderboardScreen() {
  const { goBack, navigate } = useNavigationStore()
  const { leaderboard, settings } = useGameStore()
  // Open on the size played last, so a new high score is right there
  const [tab, setTab] = useState(settings.defaultDifficulty ?? 'easy')

  const entries = leaderboard[tab] ?? []
  const podium  = entries.slice(0, 3)
  const rest    = entries.slice(3)

  return (
    <ScreenShell title="Scores" onBack={goBack}>
      <div className="flex-1 flex flex-col gap-6 pt-2">
        <SegmentedControl options={DIFFICULTY_LEVELS} value={tab} onChange={setTab} />

        {entries.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 pb-12">
            <CardFan face={<TrophyIcon weight="fill" color="var(--color-amber-500)" />} />
            <p className="text-heading text-center" style={{ color: 'var(--text-primary)' }}>
              No scores yet
            </p>
            <p className="text-base text-center" style={{ color: 'var(--text-secondary)' }}>
              Finish a game on this size to see it here.
            </p>
            <div className="w-full mt-2">
              <CTAButton onClick={() => navigate('home')}>Play now</CTAButton>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-3" aria-label="Top 3 scores">
              {MEDALS.map((medal, i) => podium[i]
                ? <PodiumEntry key={podium[i].timestamp} entry={podium[i]} medal={medal} index={i} />
                : <EmptyPlace key={medal.label} medal={medal} />
              )}
            </div>

            {rest.length > 0 && (
              <div>
                <p className="text-label mb-2" style={{ color: 'var(--text-secondary)' }}>
                  MORE SCORES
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
