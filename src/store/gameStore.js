import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createNewGame, checkMatch, FIRST_DIFFICULTY } from '../utils/gameLogic.js'
import { THEMES, DEFAULT_THEME_ID } from '../config/themes.js'
import { play } from '../utils/audioManager.js'
import { vibrate, HAPTIC } from '../utils/hapticManager.js'
import { speak, voiceOn, nextPraise } from '../utils/voice.js'
import { cardName } from '../components/ui/cardArt.jsx'
import { DEFAULT_SCENE_ID, MAX_SCALE, MIN_SCALE, newStickerId, pickSticker, sceneUnlockedBy } from '../utils/stickers.js'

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
      // What the last win earned: { sticker, unlockedScene }. Not saved.
      lastWin: null,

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

      // ── Sticker book ──────────────────────────────────────────────────────
      // Every win earns a sticker: { uid, face, gold, scene, x, y, scale, rot }.
      // scene is null while it sits in the tray; x and y are 0–1 across the page.
      stickers: [],
      totalWins: 0,
      currentSceneId: DEFAULT_SCENE_ID,

      // ── Performance history (adaptive difficulty) ─────────────────────────
      performanceHistory: [],

      // ── Actions ───────────────────────────────────────────────────────────
      startGame: (difficulty, faceList) => {
        const { gamesStarted, settings } = get()
        if (gamesStarted < INTRO_GAMES && voiceOn(settings)) speak('Find the matching pairs!')
        set(state => ({
          gamesStarted: state.gamesStarted + 1,
          // Remember the size so Home opens on it next time
          settings:   { ...state.settings, defaultDifficulty: difficulty },
          gameState:  'playing',
          grid:       createNewGame(difficulty, faceList),
          flipped:    [],
          matched:    [],
          mismatched: [],
          moves:      0,
          timer:      0,
          difficulty,
          lastWin:    null,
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
            const perf       = {
              difficulty,
              accuracy:        pairCount / newMoves,
              avgTimePerMatch: finalTime / pairCount,
              timestamp:       Date.now(),
            }
            const earned = pickSticker({
              playedFaces: [...new Set(grid.map(card => card.face))],
              themeFaces:  (THEMES[get().currentThemeId] ?? THEMES[DEFAULT_THEME_ID]).cards,
              ownedFaces:  get().stickers.map(st => st.face),
            })
            const sticker = { uid: newStickerId(), ...earned, scene: null, x: 0.5, y: 0.5, scale: 1, rot: null }

            set(state => {
              const totalWins = state.totalWins + 1
              return {
                stickers:           [...state.stickers, sticker],
                totalWins,
                lastWin:            { sticker, unlockedScene: sceneUnlockedBy(totalWins) },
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

      // Puts a sticker on a page. It moves to the front of the pile.
      placeSticker: (uid, scene, x, y) =>
        set(state => {
          const found = state.stickers.find(st => st.uid === uid)
          if (!found) return {}
          return { stickers: [...state.stickers.filter(st => st.uid !== uid), { ...found, scene, x, y }] }
        }),

      // Moves a sticker that is already on the page, keeping its place in the pile
      moveSticker: (uid, x, y) =>
        set(state => ({ stickers: state.stickers.map(st => (st.uid === uid ? { ...st, x, y } : st)) })),

      // Makes a sticker on the page bigger, smaller or turned. scale is 1 by default; rot is
      // in degrees, and null means the sticker's own small tilt.
      adjustSticker: (uid, { scale, rot }) =>
        set(state => ({
          stickers: state.stickers.map(st => {
            if (st.uid !== uid) return st
            return {
              ...st,
              ...(scale !== undefined && { scale: Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale)) }),
              ...(rot !== undefined && { rot }),
            }
          }),
        })),

      // Takes a sticker off the page and back to the tray, as good as new
      returnSticker: (uid) =>
        set(state => ({ stickers: state.stickers.map(st => (st.uid === uid ? { ...st, scene: null, scale: 1, rot: null } : st)) })),

      setScene: (id) => set({ currentSceneId: id }),

      resetStickerBook: () =>
        set({ stickers: [], totalWins: 0, currentSceneId: DEFAULT_SCENE_ID, lastWin: null }),
    }),
    {
      name: 'twinzy-data',
      version: 3,
      // Returning players may have a removed theme or old settings saved
      migrate: (saved) => {
        // Version 3 swapped the leaderboard for the sticker book, so old scores are dropped
        const { customColors, leaderboard, ...rest } = saved
        const { volume, ...settings } = rest.settings ?? {}
        return {
          ...rest,
          settings,
          stickers: rest.stickers ?? [],
          totalWins: rest.totalWins ?? 0,
          currentSceneId: rest.currentSceneId ?? DEFAULT_SCENE_ID,
          currentThemeId: THEMES[rest.currentThemeId] ? rest.currentThemeId : DEFAULT_THEME_ID,
        }
      },
      // Keep defaults for settings that older saves don't have yet
      merge: (saved, current) => ({
        ...current,
        ...saved,
        settings: { ...current.settings, ...saved?.settings },
      }),
      partialize: (state) => ({
        stickers:           state.stickers,
        totalWins:          state.totalWins,
        currentSceneId:     state.currentSceneId,
        settings:           state.settings,
        currentThemeId:     state.currentThemeId,
        performanceHistory: state.performanceHistory,
        gamesStarted:       state.gamesStarted,
      }),
    }
  )
)

export default useGameStore
