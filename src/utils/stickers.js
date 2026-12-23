// Sticker book rules: every win earns one sticker, and total wins open new scenes.

export const SCENES = [
  { id: 'meadow', name: 'Meadow',        winsToUnlock: 0 },
  { id: 'beach',  name: 'Beach',         winsToUnlock: 3 },
  { id: 'night',  name: 'Night sky',     winsToUnlock: 6 },
  { id: 'sea',    name: 'Under the sea', winsToUnlock: 10 },
]

export const DEFAULT_SCENE_ID = SCENES[0].id

// How far a sticker can be resized, and how much each button press changes it
export const MIN_SCALE = 0.5
export const MAX_SCALE = 2
export const SCALE_STEP = 1.2
export const TURN_STEP = 15

export function getScene(id) {
  return SCENES.find(s => s.id === id) ?? SCENES[0]
}

export function isSceneUnlocked(scene, totalWins) {
  return totalWins >= scene.winsToUnlock
}

/** The scene a win has just opened, if any. */
export function sceneUnlockedBy(totalWins) {
  return SCENES.find(s => s.winsToUnlock > 0 && s.winsToUnlock === totalWins) ?? null
}

function pick(list, random) {
  return list[Math.floor(random() * list.length)]
}

/**
 * Chooses the sticker a win earns. Prefers a picture the child just matched that
 * they don't own yet, then any new picture from the theme. Once every picture is
 * owned, repeats come as gold stickers.
 */
export function pickSticker({ playedFaces, themeFaces, ownedFaces, random = Math.random }) {
  const owned = new Set(ownedFaces)
  const fresh = playedFaces.filter(f => !owned.has(f))
  if (fresh.length) return { face: pick(fresh, random), gold: false }
  const freshInTheme = themeFaces.filter(f => !owned.has(f))
  if (freshInTheme.length) return { face: pick(freshInTheme, random), gold: false }
  return { face: pick(playedFaces, random), gold: true }
}

export function newStickerId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
}

/** A small, steady tilt for a sticker, so it looks stuck on by hand. */
export function tiltFor(uid) {
  let h = 0
  for (const ch of uid) h = (h * 31 + ch.charCodeAt(0)) % 997
  return (h % 13) - 6
}
