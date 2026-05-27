import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createNewGame, checkMatch } from '../utils/gameLogic.js'

function detectMatch(grid, i1, i2) {
  return checkMatch(grid[i1], grid[i2])
}

const useGameStore = create(
  persist(
    (set, get) => ({
      // ── State ──────────────────────────────────────────────────────────────
      gameState:   'idle',   // 'idle' | 'playing' | 'won'
      grid:        [],
      flipped:     [],
      matched:     [],
      moves:       0,
      difficulty:  'easy',
      gameHistory: [],       // persisted — used for future leaderboard

      // ── Actions ────────────────────────────────────────────────────────────
      startGame: (difficulty) => {
        set({
          gameState:  'playing',
          grid:       createNewGame(difficulty),
          flipped:    [],
          matched:    [],
          moves:      0,
          difficulty,
        })
      },

      flipCard: (index) => {
        const { flipped, matched, grid, gameState } = get()

        if (gameState !== 'playing') return
        if (flipped.includes(index)) return
        if (matched.includes(index)) return
        if (flipped.length >= 2) return   // block input while mismatch resolves

        const newFlipped = [...flipped, index]
        set({ flipped: newFlipped })

        if (newFlipped.length < 2) return

        const [i1, i2] = newFlipped
        const newMoves = get().moves + 1
        set({ moves: newMoves })

        if (detectMatch(grid, i1, i2)) {
          const newMatched = [...get().matched, i1, i2]
          const won = newMatched.length === grid.length

          set({ matched: newMatched, flipped: [], gameState: won ? 'won' : 'playing' })

          if (won) {
            const result = { difficulty: get().difficulty, moves: newMoves, timestamp: Date.now() }
            set((state) => ({ gameHistory: [...state.gameHistory, result] }))
          }
        } else {
          setTimeout(() => set({ flipped: [] }), 800)
        }
      },

      resetGame: () =>
        set({ gameState: 'idle', grid: [], flipped: [], matched: [], moves: 0 }),
    }),
    {
      name: 'pairzy-game-history',
      // Only persist completed game history, not transient UI state
      partialize: (state) => ({ gameHistory: state.gameHistory }),
    }
  )
)

export default useGameStore
