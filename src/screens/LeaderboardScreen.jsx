import { useState } from 'react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { formatTime } from '../utils/scoreUtils.js'

function Tab({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
        active
          ? 'bg-secondary text-white shadow-btn-secondary'
          : 'text-charcoal-400 hover:text-charcoal-600'
      }`}
      style={{ fontFamily: 'var(--font-display)' }}
      aria-pressed={active}
    >
      {label}
    </button>
  )
}

export default function LeaderboardScreen() {
  const { goBack, navigate } = useNavigationStore()
  const { leaderboard, lastResult } = useGameStore()
  const [tab, setTab] = useState('easy')

  const entries = leaderboard[tab] ?? []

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
          🏆 Scores
        </h1>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 px-6 pt-4 pb-2">
        <Tab label="Baby 🐻" active={tab === 'easy'}    onClick={() => setTab('easy')}    />
        <Tab label="Mama 🐻" active={tab === 'hard'}    onClick={() => setTab('hard')}    />
        <Tab label="Papa 🐻" active={tab === 'hardest'} onClick={() => setTab('hardest')} />
      </div>

      {/* Entries */}
      {entries.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 pb-12">
          <span className="text-6xl" aria-hidden="true">🏆</span>
          <p
            className="text-heading-sm text-center"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-tertiary)' }}
          >
            No scores yet
          </p>
          <p
            className="text-body-sm text-center"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-disabled)' }}
          >
            Finish your first game to appear here!
          </p>
          <button
            onClick={() => navigate('home')}
            className="mt-2 px-6 py-4 bg-primary text-white rounded-xl font-bold shadow-btn-primary"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Play Now
          </button>
        </div>
      ) : (
        <ol className="flex-1 px-6 py-2 space-y-1 overflow-hidden" aria-label={`${tab === 'easy' ? 'Baby' : tab === 'hard' ? 'Mama' : 'Papa'} leaderboard`}>
          {entries.map((entry, i) => {
            const isYou = lastResult?.timestamp === entry.timestamp
            return (
              <motion.li
                key={entry.timestamp}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`flex items-center gap-3 py-3 rounded-xl transition-colors ${
                  isYou
                    ? 'border-l-4 border-primary pr-3 pl-3'
                    : 'pr-3 pl-4'
                }`}
                style={isYou ? { backgroundColor: 'var(--color-primary-bg)' } : { backgroundColor: 'var(--color-bg-surface)' }}
              >
                <span
                  className="text-heading-lg w-7 shrink-0"
                  style={{ fontFamily: 'var(--font-numeric)', color: 'var(--color-text-primary)' }}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <span
                    className="text-body-sm"
                    style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-secondary)' }}
                  >
                    {formatTime(entry.time)} · {entry.moves} moves
                  </span>
                </div>
              </motion.li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
