import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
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
import PairStars from './ui/PairStars.jsx'

// Long enough to see the last pair and the board celebrate, short enough to not stall
const WIN_DELAY_MS = 1600

export default function GameBoard() {
  const {
    gameState, grid, flipped, matched, mismatched,
    moves, timer, difficulty, flipCard, tickTimer, pause, resume,
  } = useGameStore()
  const theme = useGameStore(selectActiveTheme)
  const { navigate } = useNavigationStore()

  const cols = getGridSize(difficulty)
  const rows = difficulty === 'hardest' ? 6 : 4
  const gap  = difficulty === 'hardest' ? 8 : 12
  const won  = gameState === 'won'

  const gridRef        = useRef(null)
  const [bursts, setBursts] = useState([])
  const prevMatchedRef = useRef(matched)

  useEffect(() => {
    if (gameState !== 'playing') return
    const id = setInterval(tickTimer, 1000)
    return () => clearInterval(id)
  }, [gameState, tickTimer])

  useEffect(() => {
    if (matched.length > prevMatchedRef.current.length) {
      setBursts(prev => [...prev, { key: Date.now(), indices: matched.slice(-2) }])
    }
    prevMatchedRef.current = matched
  }, [matched])

  useEffect(() => {
    // Enter and Space are handled by the focused button itself
    const DIRS = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }

    function onKey(e) {
      if (e.key === 'Escape') {
        if (gameState === 'playing') pause()
        else if (gameState === 'paused') resume()
        return
      }
      if (gameState !== 'playing' || DIRS[e.key] === undefined) return
      e.preventDefault()
      const current = Number(document.activeElement?.dataset.cardIndex ?? -DIRS[e.key])
      const next = ((current + DIRS[e.key]) % grid.length + grid.length) % grid.length
      document.querySelector(`[data-card-index="${next}"]`)?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [gameState, grid.length, cols, pause, resume])

  useEffect(() => {
    if (!won) return
    const id = setTimeout(() => navigate('win'), WIN_DELAY_MS)
    return () => clearTimeout(id)
  }, [won, navigate])

  return (
    <div
      className="relative h-full flex flex-col"
      style={{ backgroundColor: 'var(--bg-app)' }}
    >
      {/* HUD */}
      <header
        className="flex items-center justify-between shrink-0"
        style={{ padding: '16px 16px 8px', zIndex: 'var(--z-hud)' }}
      >
        <IconButton icon="⏸" onClick={pause} aria-label="Pause" />

        <div className="flex gap-2">
          <HUDPill label="MOVES" value={moves} />
          <HUDPill label="TIME"  value={formatTime(timer)} />
        </div>
      </header>

      <div className="shrink-0 px-4">
        <PairStars total={grid.length / 2} found={matched.length / 2} size={grid.length > 16 ? 22 : 28} />
      </div>

      {/* Grid — sized from the space left over, so it fits phones and the desktop frame */}
      <main className="flex-1 min-h-0 p-4">
        <div className="w-full h-full flex items-center justify-center" style={{ containerType: 'size' }}>
          <div
            ref={gridRef}
            className="grid"
            style={{
              gap,
              width: `min(100cqw, calc(100cqh * ${cols / rows}))`,
              aspectRatio: `${cols} / ${rows}`,
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
            }}
          >
            {grid.map((card, index) => (
              <motion.div
                key={card.id}
                className="min-w-0 min-h-0"
                animate={won ? { y: [0, -14, 0] } : { y: 0 }}
                transition={won ? { duration: 0.5, delay: 0.45 + (index % cols + Math.floor(index / cols)) * 0.07 } : { duration: 0 }}
              >
                <Card
                  emoji={card.emoji}
                  isFlipped={flipped.includes(index)}
                  isMatched={matched.includes(index)}
                  isMismatched={mismatched.includes(index)}
                  index={index}
                  onClick={flipCard}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Per-match confetti, drawn over the whole window */}
      {createPortal(
        bursts.map(burst => (
          <MatchBurst
            key={burst.key}
            indices={burst.indices}
            gridRef={gridRef}
            colors={theme.particleColors}
            onDone={() => setBursts(prev => prev.filter(b => b.key !== burst.key))}
          />
        )),
        document.body,
      )}

      <AnimatePresence>
        {gameState === 'paused' && <PauseOverlay key="pause" />}
      </AnimatePresence>
    </div>
  )
}
