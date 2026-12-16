// Board sizes, smallest first. "tiny" is the very first level: three pairs,
// so a first-time player can win in under a minute.
export const DIFFICULTY_LEVELS = [
  { value: 'tiny',    label: 'Cub 🐻',  fullName: 'Cub',       pairs: 3,  cols: 2, rows: 3 },
  { value: 'easy',    label: 'Baby 🐻', fullName: 'Baby Bear', pairs: 6,  cols: 3, rows: 4 },
  { value: 'hard',    label: 'Mama 🐻', fullName: 'Mama Bear', pairs: 8,  cols: 4, rows: 4 },
  { value: 'hardest', label: 'Papa 🐻', fullName: 'Papa Bear', pairs: 12, cols: 4, rows: 6 },
]

export const FIRST_DIFFICULTY = DIFFICULTY_LEVELS[0].value

export function getLevel(difficulty) {
  return DIFFICULTY_LEVELS.find(l => l.value === difficulty) ?? DIFFICULTY_LEVELS[1]
}

export function shuffleCards(cards) {
  const result = [...cards]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function getGridSize(difficulty) {
  return getLevel(difficulty).cols
}

// Each card carries the id of its picture (see components/ui/cardArt.jsx).
export function createNewGame(difficulty, faceList) {
  const faces = shuffleCards(faceList).slice(0, getLevel(difficulty).pairs)
  const cards = faces.flatMap((face, i) => [
    { id: `${i}-a`, face, pairId: i },
    { id: `${i}-b`, face, pairId: i },
  ])
  return shuffleCards(cards)
}

export function checkMatch(card1, card2) {
  return card1.pairId === card2.pairId
}
