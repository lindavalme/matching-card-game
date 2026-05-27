import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import useGameStore from '../store/gameStore.js'
import useNavigationStore from '../store/navigationStore.js'
import Card from './Card.jsx'
import PauseOverlay from './PauseOverlay.jsx'
import { getGridSize } from '../utils/gameLogic.js'
import { formatTime } from '../utils/scoreUtils.js'

function StarProgress({ filled }) {
  return (
    <div className="flex gap-1" aria-label={`${filled} of 3 stars`} role="img">
      {[0, 1, 2].map(i => (
        <span
          key={i}
          className={`text-2xl transition-all duration-300 ${i < filled ? 'text-lemon-500 scale-110' : 'text-charcoal-200'}`}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default function GameBoard() {
  const {
    gameState, grid, flipped, matched, mismatched,
    moves, timer, difficulty, flipCard, tickTimer, pause, resume,
  } = useGameStore()
  const { navigate } = useNavigationStore()

  const cols      = getGridSize(difficulty)
  const gridCols  = cols === 3 ? 'grid-cols-3' : 'grid-cols-4'
  const matchedPairs = matched.length / 2
  const starsFilled  = Math.min(3, Math.floor(matchedPairs / 2))

  // Tick timer every second while playing
  useEffect(() => {
    if (gameState !== 'playing') return
    const id = setInterval(tickTimer, 1000)
    return () => clearInterval(id)
  }, [gameState])

  // Escape key toggles pause
  useEffect(() => {
    function onKey(e) {
      if (e.key !== 'Escape') return
      if (gameState === 'playing') pause()
      else if (gameState === 'paused') resume()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [gameState, pause, resume])

  // Navigate to win screen after last match animation finishes (~650ms)
  useEffect(() => {
    if (gameState !== 'won') return
    const id = setTimeout(() => navigate('win'), 700)
    return () => clearTimeout(id)
  }, [gameState])

  return (
    <div className="relative min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg-page)' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-charcoal-100">
        <button
          onClick={pause}
          className="w-11 h-11 flex items-center justify-center rounded-xl text-charcoal-400 hover:bg-charcoal-100 transition-colors text-xl"
          aria-label="Pause game"
        >
          ⏸
        </button>

        {difficulty === 'easy' ? (
          <StarProgress filled={starsFilled} />
        ) : (
          <div className="flex gap-4">
            <span
              className="text-sm text-charcoal-500"
              style={{ fontFamily: 'var(--font-numeric)' }}
            >
              👟 {moves}
            </span>
            <span
              className="text-sm text-charcoal-500"
              style={{ fontFamily: 'var(--font-numeric)' }}
            >
              ⏱ {formatTime(timer)}
            </span>
          </div>
        )}
      </header>

      {/* Grid */}
      <main className="flex-1 flex items-center justify-center p-6">
        {grid.length > 0 ? (
          <div className={`grid ${gridCols} gap-4`}>
            {grid.map((card, index) => (
              <Card
                key={card.id}
                emoji={card.emoji}
                isFlipped={flipped.includes(index)}
                isMatched={matched.includes(index)}
                isMismatched={mismatched.includes(index)}
                index={index}
                onClick={flipCard}
              />
            ))}
          </div>
        ) : (
          <p className="text-charcoal-400">Loading…</p>
        )}
      </main>

      {/* Pause overlay */}
      <AnimatePresence>
        {gameState === 'paused' && <PauseOverlay key="pause" />}
      </AnimatePresence>
    </div>
  )
}
