// Each theme needs at least 12 cards, enough for the largest (Papa Bear) board.
// Cards are ids of the illustrations in components/ui/cardArt.jsx.
const animalsTheme = {
  id: 'animals',
  name: 'Animals',
  icon: 'dog',
  cards: ['dog', 'cat', 'rabbit', 'bear', 'fox', 'panda', 'frog', 'lion', 'pig', 'duck', 'fish', 'elephant'],
  particleColors: ['#34A36A', '#F5D840', '#6AE090', '#80F0B0', '#ffffff'],
}

const foodTheme = {
  id: 'food',
  name: 'Food',
  icon: 'strawberry',
  cards: ['apple', 'banana', 'strawberry', 'orange', 'grapes', 'watermelon', 'carrot', 'pizza', 'iceCream', 'cookie', 'cupcake', 'cheese'],
  particleColors: ['#34A36A', '#F5D840', '#E07060', '#FFD0C8', '#ffffff'],
}

const vehiclesTheme = {
  id: 'vehicles',
  name: 'Vehicles',
  icon: 'car',
  cards: ['car', 'bus', 'train', 'plane', 'boat', 'bike', 'truck', 'helicopter', 'rocket', 'tractor', 'balloon', 'digger'],
  particleColors: ['#34A36A', '#F5D840', '#6EC6F0', '#F4A261', '#ffffff'],
}

export const THEMES = {
  animals: animalsTheme,
  food:    foodTheme,
  vehicles: vehiclesTheme,
}

export const DEFAULT_THEME_ID = 'animals'

export function getTheme(id) {
  return THEMES[id] ?? THEMES[DEFAULT_THEME_ID]
}

export function selectActiveTheme(state) {
  return getTheme(state.currentThemeId)
}
