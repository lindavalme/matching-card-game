// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function darken(hex, ratio) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, Math.round(((n >> 16) & 0xff) * (1 - ratio)));
  const g = Math.max(0, Math.round(((n >> 8)  & 0xff) * (1 - ratio)));
  const b = Math.max(0, Math.round(( n        & 0xff) * (1 - ratio)));
  return `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')}`;
}

// Particle colors for the new green/amber palette
const BURST_COLORS = ['#34A36A', '#F5D840', '#6AE090', '#80F0B0', '#ffffff'];

// ---------------------------------------------------------------------------
// Animals theme
// ---------------------------------------------------------------------------

export const animalsTheme = {
  id: 'animals',
  name: 'Animals',
  emoji: '🐶',
  cards: ['🐶', '🐱', '🐰', '🐻', '🦊', '🐼', '🐸', '🐯', '🦁', '🐵', '🦄', '🐷', '🦀', '🦋', '🐟'],
  particles: {
    type: 'burst',
    colors: BURST_COLORS,
  },
  sounds: {
    flip:  'flip',
    match: 'match',
    win:   'win',
  },
  background: '#FBF6EF',
};

// ---------------------------------------------------------------------------
// NaNaBooBoo theme
// ---------------------------------------------------------------------------

export const nanaboobooTheme = {
  id: 'nanabooboo',
  name: 'NaNaBooBoo',
  emoji: '👧🏾',
  faceType: 'image',
  folder: 'nanabooboo',
  cards: [
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-01.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-02.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-03.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-04.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-05.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-06.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-07.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-08.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-09.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-10.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-11.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-12.png',
  ],
  particles: {
    type: 'burst',
    colors: ['#F97316', '#FB923C', '#FCD34D', '#ffffff'],
  },
  sounds: {
    flip:  'flip',
    match: 'match',
    win:   'win',
  },
  background: '#FBF6EF',
};

// ---------------------------------------------------------------------------
// Our Family theme
// ---------------------------------------------------------------------------

export const ourFamilyTheme = {
  id: 'ourfamily',
  name: 'Our Family',
  emoji: '🥰',
  faceType: 'image',
  folder: 'family',
  cards: [
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-01.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-02.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-03.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-04.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-05.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-06.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-07.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-08.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-09.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-10.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-11.png',
    'https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/family/face-12.png',
  ],
  particles: {
    type: 'burst',
    colors: ['#F43F5E', '#FB7185', '#F5D840', '#ffffff'],
  },
  sounds: {
    flip:  'flip',
    match: 'match',
    win:   'win',
  },
  background: '#FBF6EF',
};

// ---------------------------------------------------------------------------
// Our Family #2 theme
// ---------------------------------------------------------------------------

export const ourFamily2Theme = {
  id: 'ourfamily2',
  name: 'Our Family #2',
  emoji: '🩷',
  faceType: 'image',
  folder: 'family-2',
  cards: [],
  particles: {
    type: 'burst',
    colors: ['#F43F5E', '#FB7185', '#F5D840', '#ffffff'],
  },
  sounds: {
    flip:  'flip',
    match: 'match',
    win:   'win',
  },
  background: '#FBF6EF',
};

// ---------------------------------------------------------------------------
// Yummy Food theme
// ---------------------------------------------------------------------------

export const foodTheme = {
  id: 'food',
  name: 'Food',
  emoji: '🍓',
  cards: [
    '🍕', '🍔', '🍟', '🍦', '🍩', '🍪', '🌮', '🍎',
    '🍓', '🍉', '🍋', '🍇', '🥑', '🍣', '🍜', '🍰',
    '🧁', '🥞', '🍿', '🌽', '🍑', '🥐', '🍫', '🍒',
  ],
  particles: {
    type: 'burst',
    colors: ['#34A36A', '#F5D840', '#E07060', '#FFD0C8', '#ffffff'],
  },
  sounds: {
    flip:  'flip',
    match: 'match',
    win:   'win',
  },
  background: '#FBF6EF',
};

// ---------------------------------------------------------------------------
// Custom theme skeleton (behind VITE_CUSTOM_COLORS_ENABLED flag)
// ---------------------------------------------------------------------------

export const customThemeDefaults = {
  id: 'custom',
  name: 'Custom',
  emoji: '🎨',
  cards: animalsTheme.cards,
  particles: {
    type: 'burst',
    colors: BURST_COLORS,
  },
  sounds: animalsTheme.sounds,
  background: '#FBF6EF',
};

export function generateCustomTheme(primaryHex, secondaryHex) {
  return {
    ...customThemeDefaults,
    particles: {
      type: 'burst',
      colors: [primaryHex, secondaryHex, '#F5D840', '#ffffff'],
    },
  };
}

// ---------------------------------------------------------------------------
// Theme registry
// ---------------------------------------------------------------------------

export const THEMES = {
  animals:    animalsTheme,
  nanabooboo: nanaboobooTheme,
  ourfamily:  ourFamilyTheme,
  ourfamily2: ourFamily2Theme,
  food:       foodTheme,
  custom:     customThemeDefaults,
};

export function getTheme(id) {
  return THEMES[id] ?? THEMES.animals;
}

let _cacheId = null
let _cacheColors = null
let _cacheTheme = null

export function selectActiveTheme(state) {
  const id = state.currentThemeId
  const colors = state.customColors
  if (id === _cacheId && colors === _cacheColors) return _cacheTheme
  _cacheId = id
  _cacheColors = colors
  _cacheTheme = (id === 'custom' && colors)
    ? generateCustomTheme(colors.primary, colors.secondary)
    : getTheme(id)
  return _cacheTheme
}
