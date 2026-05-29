import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import useGameStore from '../store/gameStore.js'
import useNavigationStore from '../store/navigationStore.js'
import Card from './Card.jsx'
import PauseOverlay from './PauseOverlay.jsx'
import MatchBurst from './MatchBurst.jsx'
import { getGridSize } from '../utils/gameLogic.js'
import { formatTime } from '../utils/scoreUtils.js'
import { selectActiveTheme } from '../config/themes.js'

function StarProgress({ filled }) {
  return (
    <div className="flex gap-1" aria-label={`${filled} of 3 stars`} role="img">
      {[0, 1, 2].map(i => (
        <span
          key={i}
          className={`text-2xl transition-all duration-300 ${i < filled ? 'text-lemon-700 scale-110' : 'text-charcoal-400'}`}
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
  const theme = useGameStore(selectActiveTheme)
  const { navigate } = useNavigationStore()

  const cols         = getGridSize(difficulty)
  const gridCols     = cols === 3 ? 'grid-cols-3' : 'grid-cols-4'
  const gap          = difficulty === 'hardest' ? 'gap-2' : 'gap-3'
  const matchedPairs = matched.length / 2
  const starsFilled  = Math.min(3, Math.floor(matchedPairs / 2))

  const gridRef        = useRef(null)
  const [bursts, setBursts] = useState([])
  const prevMatchedRef = useRef([])
  const [focusIndex, setFocusIndex] = useState(0)

  // Tick timer every second while playing
  useEffect(() => {
    if (gameState !== 'playing') return
    const id = setInterval(tickTimer, 1000)
    return () => clearInterval(id)
  }, [gameState])

  // Detect new matches → fire confetti burst
  useEffect(() => {
    if (matched.length > prevMatchedRef.current.length) {
      setBursts(prev => [...prev, { key: Date.now(), indices: matched.slice(-2) }])
    }
    prevMatchedRef.current = matched
  }, [matched])

  // Keyboard: Escape = pause toggle, arrows = move focus, Space/Enter = flip
  useEffect(() => {
    const DIRS = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }

    function onKey(e) {
      if (e.key === 'Escape') {
        if (gameState === 'playing') pause()
        else if (gameState === 'paused') resume()
        return
      }
      if (gameState !== 'playing' || grid.length === 0) return

      if (DIRS[e.key] !== undefined) {
        e.preventDefault()
        setFocusIndex(prev => {
          const next = ((prev + DIRS[e.key]) % grid.length + grid.length) % grid.length
          document.querySelector(`[data-card-index="${next}"]`)?.focus()
          return next
        })
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        if (!matched.includes(focusIndex) && !flipped.includes(focusIndex)) {
          flipCard(focusIndex)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [gameState, grid.length, cols, focusIndex, matched, flipped, pause, resume, flipCard])

  // Navigate to win screen after last match animation finishes (~650ms)
  useEffect(() => {
    if (gameState !== 'won') return
    const id = setTimeout(() => navigate('win'), 700)
    return () => clearTimeout(id)
  }, [gameState])

  return (
    <div className="relative min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg-page)' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-charcoal-100 dark:border-charcoal-700">
        {difficulty === 'easy' ? (
          <StarProgress filled={starsFilled} />
        ) : (
          <div className="flex gap-4">
            <span className="text-base text-charcoal-500 dark:text-charcoal-200" style={{ fontFamily: 'var(--font-numeric)' }}>
              👟 {moves}
            </span>
            <span className="text-base text-charcoal-500 dark:text-charcoal-200" style={{ fontFamily: 'var(--font-numeric)' }}>
              ⏱ {formatTime(timer)}
            </span>
          </div>
        )}

        <button
          onClick={pause}
          className="w-11 h-11 flex flex-col items-center justify-center rounded-xl text-charcoal-500 dark:text-charcoal-300 hover:bg-charcoal-100 transition-colors"
          aria-label="Pause (parent)"
        >
          <span className="text-xl leading-none">⏸</span>
          <span className="text-xs text-charcoal-500 dark:text-charcoal-300 leading-none mt-0.5" style={{ fontFamily: 'var(--font-body)' }}>Pause</span>
        </button>
      </header>

      {/* Grid */}
      <main className="flex-1 min-h-0 flex items-center justify-center px-4 py-3">
        {grid.length > 0 ? (
          <div ref={gridRef} className={`grid ${gridCols} ${gap} w-full`}>
            {grid.map((card, index) => (
              <Card
                key={card.id}
                emoji={card.emoji}
                isFlipped={flipped.includes(index)}
                isMatched={matched.includes(index)}
                isMismatched={mismatched.includes(index)}
                index={index}
                onClick={flipCard}
                onFocus={() => setFocusIndex(index)}
              />
            ))}
          </div>
        ) : (
          <p className="text-charcoal-400">Loading…</p>
        )}
      </main>

      {/* Per-match confetti bursts */}
      {bursts.map(burst => (
        <MatchBurst
          key={burst.key}
          indices={burst.indices}
          cols={cols}
          gridRef={gridRef}
          colors={theme.particles.colors}
          onDone={() => setBursts(prev => prev.filter(b => b.key !== burst.key))}
        />
      ))}

      {/* Pause overlay */}
      <AnimatePresence>
        {gameState === 'paused' && <PauseOverlay key="pause" />}
      </AnimatePresence>
    </div>
  )
}
