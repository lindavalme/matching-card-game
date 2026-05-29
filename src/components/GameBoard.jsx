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

function StatChip({ label, value }) {
  return (
    <div className="flex flex-col items-center bg-charcoal-50 dark:bg-charcoal-800 rounded-xl px-4 py-2 min-w-[64px]">
      <span className="text-label-small uppercase tracking-widest text-charcoal-400 dark:text-charcoal-500 leading-none mb-0.5">{label}</span>
      <span className="text-numeric-score text-charcoal-800 dark:text-charcoal-100" style={{ fontFamily: 'var(--font-mono)' }}>{value}</span>
    </div>
  )
}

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
  const rows         = difficulty === 'hardest' ? 6 : 4
  const gridCols     = cols === 3 ? 'grid-cols-3' : 'grid-cols-4'
  const gridRows     = difficulty === 'hardest' ? 'grid-rows-6' : 'grid-rows-4'
  const gap          = difficulty === 'hardest' ? 'gap-2' : 'gap-3'
  const wScale       = (cols / rows).toFixed(4)
  const hScale       = (rows / cols).toFixed(4)
  const gridStyle    = {
    width:  `min(calc(min(100vw, 560px) - 2rem), calc((100dvh - 8rem) * ${wScale}))`,
    height: `min(calc((min(100vw, 560px) - 2rem) * ${hScale}), calc(100dvh - 8rem))`,
  }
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
    const id = setTimeout(() => navigate('win'), 3000)
    return () => clearTimeout(id)
  }, [gameState])

  return (
    <div className="relative min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg-page)' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 border-b border-charcoal-100 dark:border-charcoal-700">
        <button
          onClick={pause}
          className="w-12 h-12 flex flex-col items-center justify-center rounded-xl bg-charcoal-50 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-300 hover:bg-charcoal-100 transition-colors"
          aria-label="Pause (parent)"
        >
          <span className="text-xl leading-none">⏸</span>
          <span className="text-xs text-charcoal-500 dark:text-charcoal-300 leading-none mt-0.5" style={{ fontFamily: 'var(--font-body)' }}>Pause</span>
        </button>

        {difficulty === 'easy' ? (
          <div className="bg-charcoal-50 dark:bg-charcoal-800 rounded-xl px-4 py-2">
            <StarProgress filled={starsFilled} />
          </div>
        ) : (
          <div className="flex gap-2">
            <StatChip label="Moves" value={moves} />
            <StatChip label="Time" value={formatTime(timer)} />
          </div>
        )}
      </header>

      {/* Grid */}
      <main className="flex-1 min-h-0 flex items-center justify-center px-4 py-3">
        {grid.length > 0 ? (
          <div ref={gridRef} className={`grid ${gridCols} ${gridRows} ${gap} mx-auto`} style={gridStyle}>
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
