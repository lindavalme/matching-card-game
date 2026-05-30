const ANIMALS_EMOJIS = ['🐶', '🐱', '🐰', '🐻', '🦊', '🐼', '🐸', '🐯']

export function shuffleCards(cards) {
  const result = [...cards]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function getGridSize(difficulty) {
  return difficulty === 'easy' ? 3 : 4
}

// Easy → 3×4 grid, 6 pairs (12 cards). Hard → 4×4 grid, 8 pairs (16 cards). Hardest → 4×6 grid, 12 pairs (24 cards).
export function createNewGame(difficulty, emojiList = ANIMALS_EMOJIS) {
  const pairCount = difficulty === 'easy' ? 6 : difficulty === 'hard' ? 8 : 12
  const emojis = shuffleCards(emojiList).slice(0, pairCount)
  const cards = emojis.flatMap((emoji, i) => [
    { id: `${i}-a`, emoji, pairId: i },
    { id: `${i}-b`, emoji, pairId: i },
  ])
  return shuffleCards(cards)
}

export function checkMatch(card1, card2) {
  return card1.pairId === card2.pairId
}
