import { useEffect } from 'react'
import useGameStore from '../store/gameStore.js'
import Card from './Card.jsx'
import { getGridSize } from '../utils/gameLogic.js'

export default function GameBoard({ difficulty }) {
  const { gameState, grid, flipped, matched, moves, startGame, flipCard } = useGameStore()
  const cols = getGridSize(difficulty)
  const gridCols = cols === 3 ? 'grid-cols-3' : 'grid-cols-4'

  useEffect(() => {
    startGame(difficulty)
  }, [difficulty])

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg-page)' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-charcoal-100">
        <h1
          className="text-2xl font-bold text-indigo-500"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Pairzy
        </h1>
        <span className="text-xs text-charcoal-400 uppercase tracking-wide" style={{ fontFamily: 'var(--font-body)' }}>
          {difficulty === 'easy' ? 'Baby Bear 🐻' : 'Big Bear 🐻'}
        </span>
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
                index={index}
                onClick={flipCard}
              />
            ))}
          </div>
        ) : (
          <p className="text-charcoal-400">Loading…</p>
        )}
      </main>

      {/* Stats row */}
      <footer className="px-6 py-4 text-center">
        <p
          className="text-sm text-charcoal-500"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Moves:{' '}
          <span
            className="font-bold text-indigo-500"
            style={{ fontFamily: 'var(--font-numeric)' }}
          >
            {moves}
          </span>
        </p>

        {gameState === 'won' && (
          <p className="mt-2 text-lg font-bold text-coral-500" style={{ fontFamily: 'var(--font-display)' }}>
            🎉 You win! {moves} moves
          </p>
        )}
      </footer>
    </div>
  )
}
