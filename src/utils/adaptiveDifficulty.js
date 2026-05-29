// Evaluates the last 3 sessions for the given difficulty and returns
// 'harder', 'easier', or null.
export function getSuggestion(history, currentDifficulty) {
  const relevant = history
    .filter(s => s.difficulty === currentDifficulty)
    .slice(-3)

  if (relevant.length < 3) return null

  const avgAccuracy       = relevant.reduce((s, r) => s + r.accuracy, 0) / 3
  const avgTimePerMatch   = relevant.reduce((s, r) => s + r.avgTimePerMatch, 0) / 3

  if (currentDifficulty === 'easy' && avgAccuracy > 0.85 && avgTimePerMatch < 8) {
    return 'harder'
  }
  if (currentDifficulty === 'hard' && avgAccuracy > 0.85 && avgTimePerMatch < 8) {
    return 'harder'
  }
  if (currentDifficulty === 'hard' && avgAccuracy < 0.5) {
    return 'easier'
  }
  if (currentDifficulty === 'hardest' && avgAccuracy < 0.5) {
    return 'easier'
  }
  return null
}
