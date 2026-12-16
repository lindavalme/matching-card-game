import { DIFFICULTY_LEVELS } from './gameLogic.js'

// Looks at the last 3 games on the current size and returns 'harder', 'easier' or null.
export function getSuggestion(history, currentDifficulty) {
  const relevant = history
    .filter(s => s.difficulty === currentDifficulty)
    .slice(-3)

  if (relevant.length < 3) return null

  const avgAccuracy     = relevant.reduce((s, r) => s + r.accuracy, 0) / 3
  const avgTimePerMatch = relevant.reduce((s, r) => s + r.avgTimePerMatch, 0) / 3
  const index = DIFFICULTY_LEVELS.findIndex(l => l.value === currentDifficulty)

  if (index < DIFFICULTY_LEVELS.length - 1 && avgAccuracy > 0.85 && avgTimePerMatch < 8) return 'harder'
  if (index > 0 && avgAccuracy < 0.5) return 'easier'
  return null
}
