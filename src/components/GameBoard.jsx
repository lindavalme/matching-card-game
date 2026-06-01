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
import HUDPill from './ui/HUDPill.jsx'
import IconButton from './ui/IconButton.jsx'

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

  const gridRef        = useRef(null)
  const [bursts, setBursts] = useState([])
  const prevMatchedRef = useRef([])
  const [focusIndex, setFocusIndex] = useState(0)

  useEffect(() => {
    if (gameState !== 'playing') return
    const id = setInterval(tickTimer, 1000)
    return () => clearInterval(id)
  }, [gameState])

  useEffect(() => {
    if (matched.length > prevMatchedRef.current.length) {
      setBursts(prev => [...prev, { key: Date.now(), indices: matched.slice(-2) }])
    }
    prevMatchedRef.current = matched
  }, [matched])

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

  useEffect(() => {
    if (gameState !== 'won') return
    const id = setTimeout(() => navigate('win'), 3000)
    return () => clearTimeout(id)
  }, [gameState])

  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--bg-app)' }}
    >
      {/* HUD */}
      <header
        className="flex items-center justify-between shrink-0"
        style={{ padding: '16px var(--screen-padding-x)', zIndex: 'var(--z-hud)' }}
      >
        <IconButton
          icon="⏸"
          onClick={pause}
          aria-label="Pause"
        />

        <div className="flex gap-2">
          <HUDPill label="MOVES" value={moves} />
          <HUDPill label="TIME"  value={formatTime(timer)} />
        </div>
      </header>

      {/* Grid */}
      <main className="flex-1 min-h-0 flex items-center justify-center px-4 py-2">
        {grid.length > 0 ? (
          <div
            ref={gridRef}
            className={`grid ${gridCols} ${gridRows} ${gap} mx-auto`}
            style={gridStyle}
          >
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
          <p style={{ color: 'var(--text-secondary)' }}>Loading…</p>
        )}
      </main>

      {/* Per-match confetti */}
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
