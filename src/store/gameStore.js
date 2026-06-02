import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createNewGame, checkMatch } from '../utils/gameLogic.js'
import { play } from '../utils/audioManager.js'
import { vibrate, HAPTIC } from '../utils/hapticManager.js'

function detectMatch(grid, i1, i2) {
  return checkMatch(grid[i1], grid[i2])
}

const useGameStore = create(
  persist(
    (set, get) => ({
      // ── Game state ────────────────────────────────────────────────────────
      gameState:  'idle',   // 'idle' | 'playing' | 'paused' | 'won'
      grid:       [],
      flipped:    [],
      matched:    [],
      mismatched: [],
      moves:      0,
      timer:      0,
      difficulty: 'hardest',
      lastResult: null,

      // ── Theme ─────────────────────────────────────────────────────────────
      currentThemeId: 'ourfamily',
      customColors:   null,   // { primary, secondary } when themeId === 'custom'

      // ── Settings ──────────────────────────────────────────────────────────
      settings: {
        soundEnabled:      true,
        animations:        true,
        darkMode:          window?.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,

        defaultDifficulty: 'hardest',
        vibration:         true,
      },

      // ── Leaderboard ───────────────────────────────────────────────────────
      leaderboard: { easy: [], hard: [], hardest: [] },

      // ── Performance history (adaptive difficulty) ─────────────────────────
      performanceHistory: [],

      // ── Actions ───────────────────────────────────────────────────────────
      startGame: (difficulty, emojiList) => {
        set({
          gameState:  'playing',
          grid:       createNewGame(difficulty, emojiList),
          flipped:    [],
          matched:    [],
          mismatched: [],
          moves:      0,
          timer:      0,
          difficulty,
          lastResult: null,
        })
      },

      tickTimer: () => {
        if (get().gameState === 'playing') {
          set(state => ({ timer: state.timer + 1 }))
        }
      },

      flipCard: (index) => {
        const { flipped, matched, grid, gameState } = get()

        if (gameState !== 'playing') return
        if (flipped.includes(index)) return
        if (matched.includes(index)) return
        if (flipped.length >= 2) return

        const newFlipped = [...flipped, index]
        set({ flipped: newFlipped })
        if (get().settings.soundEnabled) play('flip')
        if (get().settings.vibration) vibrate(HAPTIC.flip)

        if (newFlipped.length < 2) return

        const [i1, i2] = newFlipped
        const newMoves = get().moves + 1
        set({ moves: newMoves })

        if (detectMatch(grid, i1, i2)) {
          const newMatched = [...get().matched, i1, i2]
          const won = newMatched.length === grid.length

          set({ matched: newMatched, flipped: [], mismatched: [], gameState: won ? 'won' : 'playing' })
          if (get().settings.soundEnabled) play(won ? 'win' : 'match')
          if (get().settings.vibration) vibrate(won ? HAPTIC.win : HAPTIC.match)

          if (won) {
            const finalTime  = get().timer
            const difficulty = get().difficulty
            const pairCount  = grid.length / 2
            const board      = get().leaderboard[difficulty] ?? []
            const lastEntry  = board[board.length - 1]
            const isHighScore = board.length < 10 ||
              newMoves < lastEntry.moves ||
              (newMoves === lastEntry.moves && finalTime < lastEntry.time)
            const result     = { moves: newMoves, time: finalTime, timestamp: Date.now(), isHighScore }
            const perf       = {
              difficulty,
              accuracy:        pairCount / newMoves,
              avgTimePerMatch: finalTime / pairCount,
              timestamp:       result.timestamp,
            }

            set(state => {
              const updated = [...(state.leaderboard[difficulty] ?? []), result]
                .sort((a, b) => a.moves - b.moves || a.time - b.time)
                .slice(0, 10)
              return {
                leaderboard:        { ...state.leaderboard, [difficulty]: updated },
                lastResult:         result,
                performanceHistory: [...state.performanceHistory.slice(-19), perf],
              }
            })
          }
        } else {
          if (get().settings.soundEnabled) play('mismatch')
          if (get().settings.vibration) vibrate(HAPTIC.mismatch)
          set({ mismatched: [i1, i2] })
          setTimeout(() => set({ flipped: [], mismatched: [] }), 800)
        }
      },

      pause: () => {
        if (get().gameState === 'playing') set({ gameState: 'paused' })
      },

      resume: () => {
        if (get().gameState === 'paused') set({ gameState: 'playing' })
      },

      resetGame: () =>
        set({ gameState: 'idle', grid: [], flipped: [], matched: [], mismatched: [], moves: 0, timer: 0 }),

      forceWin: () => {
        const { grid, moves, timer, difficulty, leaderboard, gameState } = get()
        if (!grid.length || (gameState !== 'playing' && gameState !== 'paused')) return
        const allIndices  = grid.map((_, i) => i)
        const newMoves    = Math.max(moves, 1)
        const pairCount   = grid.length / 2
        const board       = leaderboard[difficulty] ?? []
        const lastEntry   = board[board.length - 1]
        const isHighScore = board.length < 10 ||
          newMoves < lastEntry?.moves ||
          (newMoves === lastEntry?.moves && timer < lastEntry?.time)
        const result = { moves: newMoves, time: timer, timestamp: Date.now(), isHighScore }
        const perf   = {
          difficulty,
          accuracy:        pairCount / newMoves,
          avgTimePerMatch: timer / pairCount,
          timestamp:       result.timestamp,
        }
        set(state => {
          const updated = [...(state.leaderboard[difficulty] ?? []), result]
            .sort((a, b) => a.moves - b.moves || a.time - b.time)
            .slice(0, 10)
          return {
            matched:            allIndices,
            flipped:            [],
            mismatched:         [],
            gameState:          'won',
            leaderboard:        { ...state.leaderboard, [difficulty]: updated },
            lastResult:         result,
            performanceHistory: [...state.performanceHistory.slice(-19), perf],
          }
        })
        if (get().settings.soundEnabled) play('win')
      },

      updateSettings: (patch) => {
        set(state => ({ settings: { ...state.settings, ...patch } }))
      },

      setTheme: (id, customColors = null) =>
        set({ currentThemeId: id, customColors }),

      resetLeaderboard: () =>
        set({ leaderboard: { easy: [], hard: [], hardest: [] } }),
    }),
    {
      name: 'twinzy-data',
      partialize: (state) => ({
        leaderboard:        state.leaderboard,
        settings:           state.settings,
        currentThemeId:     state.currentThemeId,
        customColors:       state.customColors,
        performanceHistory: state.performanceHistory,
      }),
    }
  )
)

export default useGameStore
