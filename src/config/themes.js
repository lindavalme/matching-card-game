// Each theme needs at least 12 cards, enough for the largest (Papa Bear) board.
const animalsTheme = {
  id: 'animals',
  name: 'Animals',
  emoji: '🐶',
  cards: ['🐶', '🐱', '🐰', '🐻', '🦊', '🐼', '🐸', '🐯', '🦁', '🐵', '🦄', '🐷', '🦀', '🦋', '🐟'],
  particleColors: ['#34A36A', '#F5D840', '#6AE090', '#80F0B0', '#ffffff'],
}

const foodTheme = {
  id: 'food',
  name: 'Food',
  emoji: '🍓',
  cards: [
    '🍕', '🍔', '🍟', '🍦', '🍩', '🍪', '🌮', '🍎',
    '🍓', '🍉', '🍋', '🍇', '🥑', '🍣', '🍜', '🍰',
    '🧁', '🥞', '🍿', '🌽', '🍑', '🥐', '🍫', '🍒',
  ],
  particleColors: ['#34A36A', '#F5D840', '#E07060', '#FFD0C8', '#ffffff'],
}

export const THEMES = {
  animals: animalsTheme,
  food:    foodTheme,
}

export const DEFAULT_THEME_ID = 'animals'

export function getTheme(id) {
  return THEMES[id] ?? THEMES[DEFAULT_THEME_ID]
}

export function selectActiveTheme(state) {
  return getTheme(state.currentThemeId)
}
