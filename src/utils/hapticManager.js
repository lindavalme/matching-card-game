const supported = typeof navigator !== 'undefined' && 'vibrate' in navigator

export function vibrate(pattern) {
  if (!supported) return
  navigator.vibrate(pattern)
}

export const HAPTIC = {
  flip:     20,
  match:    [40, 60, 80],
  mismatch: [80, 50, 80],
  win:      [60, 50, 60, 50, 100],
}
