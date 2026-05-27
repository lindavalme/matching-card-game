export function calculateScore(moves, seconds) {
  return Math.max(0, 1000 - moves * 10 - seconds)
}

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
