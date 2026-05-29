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
          ? 'bg-indigo-500 text-white shadow-btn-secondary'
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
      <header className="flex items-center gap-3 px-6 py-4 border-b border-charcoal-100">
        <button
          onClick={goBack}
          className="w-11 h-11 flex items-center justify-center rounded-xl text-charcoal-400 hover:bg-charcoal-100 transition-colors text-xl"
          aria-label="Go back"
        >
          ←
        </button>
        <h1
          className="text-heading-md text-charcoal-900 dark:text-charcoal-100"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Scores 🏆
        </h1>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 px-6 pt-4 pb-2">
        <Tab label="Baby Bear 🐻" active={tab === 'easy'}    onClick={() => setTab('easy')}    />
        <Tab label="Mama Bear 🐻" active={tab === 'hard'}    onClick={() => setTab('hard')}    />
        <Tab label="Papa Bear 🐻" active={tab === 'hardest'} onClick={() => setTab('hardest')} />
      </div>

      {/* Entries */}
      {entries.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 pb-12">
          <span className="text-6xl" aria-hidden="true">🏆</span>
          <p
            className="text-heading-sm text-charcoal-400 text-center"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            No scores yet
          </p>
          <p
            className="text-body-sm text-charcoal-300 text-center"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Finish your first game to appear here!
          </p>
          <button
            onClick={() => navigate('home')}
            className="mt-2 px-6 py-4 bg-coral-500 text-white rounded-xl font-bold shadow-btn-primary"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Play Now
          </button>
        </div>
      ) : (
        <ol className="flex-1 px-6 py-2 space-y-1 overflow-hidden" aria-label={`${tab === 'easy' ? 'Baby Bear' : tab === 'hard' ? 'Mama Bear' : 'Papa Bear'} leaderboard`}>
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
                    ? 'border-l-4 border-coral-500 bg-coral-50 pr-3 pl-3'
                    : 'pr-3 pl-4'
                }`}
                style={isYou ? {} : { backgroundColor: 'var(--color-bg-surface)' }}
              >
                <span
                  className="text-heading-lg text-charcoal-900 dark:text-charcoal-100 w-7 shrink-0"
                  style={{ fontFamily: 'var(--font-numeric)' }}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <span
                    className="text-body-sm text-charcoal-500 dark:text-charcoal-300"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {formatTime(entry.time)} · {entry.moves} moves
                  </span>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-bold shrink-0 ${
                    isYou
                      ? 'bg-coral-500 text-white'
                      : 'bg-charcoal-100 dark:bg-charcoal-700 text-charcoal-700 dark:text-charcoal-100'
                  }`}
                  style={{ fontFamily: 'var(--font-numeric)' }}
                >
                  {entry.score}
                </span>
              </motion.li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
