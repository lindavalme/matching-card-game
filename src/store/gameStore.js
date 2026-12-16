import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createNewGame, checkMatch, FIRST_DIFFICULTY } from '../utils/gameLogic.js'
import { THEMES, DEFAULT_THEME_ID } from '../config/themes.js'
import { play } from '../utils/audioManager.js'
import { vibrate, HAPTIC } from '../utils/hapticManager.js'
import { speak, voiceOn, nextPraise } from '../utils/voice.js'
import { cardName } from '../components/ui/cardArt.jsx'

// Spoken instructions are only needed while a player is learning the game
const INTRO_GAMES = 5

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
      difficulty: FIRST_DIFFICULTY,
      lastResult: null,

      // Wins since the page was opened. Not saved, so a new visit starts fresh.
      sessionGames: 0,
      // Games ever started on this device, used to fade out spoken instructions
      gamesStarted: 0,

      // ── Theme ─────────────────────────────────────────────────────────────
      currentThemeId: DEFAULT_THEME_ID,

      // ── Settings ──────────────────────────────────────────────────────────
      settings: {
        soundEnabled:      true,   // master switch: effects and voice
        voiceEnabled:      true,   // says card names and cheers
        showStats:         false,  // moves and timer while playing (grown-up info)
        breakAfter:        0,      // suggest a break after this many wins in a visit; 0 = off
        animations:        true,
        darkMode:          window?.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,

        defaultDifficulty: FIRST_DIFFICULTY,
        vibration:         true,
      },

      // ── Leaderboard ───────────────────────────────────────────────────────
      leaderboard: { tiny: [], easy: [], hard: [], hardest: [] },

      // ── Performance history (adaptive difficulty) ─────────────────────────
      performanceHistory: [],

      // ── Actions ───────────────────────────────────────────────────────────
      startGame: (difficulty, faceList) => {
        const { gamesStarted, settings } = get()
        if (gamesStarted < INTRO_GAMES && voiceOn(settings)) speak('Find the matching pairs!')
        set(state => ({
          gamesStarted: state.gamesStarted + 1,
          // Remember the size so Home and Scores open on it next time
          settings:   { ...state.settings, defaultDifficulty: difficulty },
          gameState:  'playing',
          grid:       createNewGame(difficulty, faceList),
          flipped:    [],
          matched:    [],
          mismatched: [],
          moves:      0,
          timer:      0,
          difficulty,
          lastResult: null,
        }))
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
        // Say what is on the card: free vocabulary practice
        if (voiceOn(get().settings)) speak(cardName(grid[index].face))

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
          if (voiceOn(get().settings)) {
            speak(won ? 'You did it!' : nextPraise(), { interrupt: false })
          }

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
                sessionGames:       state.sessionGames + 1,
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

      updateSettings: (patch) => {
        set(state => ({ settings: { ...state.settings, ...patch } }))
      },

      setTheme: (id) => set({ currentThemeId: id }),

      resetLeaderboard: () =>
        set({ leaderboard: { tiny: [], easy: [], hard: [], hardest: [] } }),
    }),
    {
      name: 'twinzy-data',
      version: 2,
      // Returning players may have a removed theme or old settings saved
      migrate: (saved) => {
        const { customColors, ...rest } = saved
        const { volume, ...settings } = rest.settings ?? {}
        return {
          ...rest,
          settings,
          leaderboard: { tiny: [], ...rest.leaderboard },
          currentThemeId: THEMES[rest.currentThemeId] ? rest.currentThemeId : DEFAULT_THEME_ID,
        }
      },
      // Keep defaults for settings that older saves don't have yet
      merge: (saved, current) => ({
        ...current,
        ...saved,
        settings:    { ...current.settings, ...saved?.settings },
        leaderboard: { ...current.leaderboard, ...saved?.leaderboard },
      }),
      partialize: (state) => ({
        leaderboard:        state.leaderboard,
        settings:           state.settings,
        currentThemeId:     state.currentThemeId,
        performanceHistory: state.performanceHistory,
        gamesStarted:       state.gamesStarted,
      }),
    }
  )
)

export default useGameStore
