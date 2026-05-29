import { tokens } from '../design/tokens.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Darkens a hex color by the given ratio (0–1).
 * Used to auto-derive shadow colors for custom themes.
 */
function darken(hex, ratio) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, Math.round(((n >> 16) & 0xff) * (1 - ratio)));
  const g = Math.max(0, Math.round(((n >> 8)  & 0xff) * (1 - ratio)));
  const b = Math.max(0, Math.round(( n        & 0xff) * (1 - ratio)));
  return `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')}`;
}

// ---------------------------------------------------------------------------
// Animals theme (V1 default)
// ---------------------------------------------------------------------------

export const animalsTheme = {
  id: 'animals',
  name: 'Animals',
  emoji: '🐾',
  cards: ['🐶', '🐱', '🐰', '🐻', '🦊', '🐼', '🐸', '🐯', '🦁', '🐵', '🐘', '🦒'],
  colors: tokens.color,
  particles: {
    type: 'burst',
    colors: [
      tokens.color.brand.primary,
      tokens.color.brand.accent,
      tokens.color.feedback.success,
      tokens.color.brand.secondary,
      '#FFFFFF',
    ],
  },
  sounds: {
    flip:  'flip',
    match: 'match',
    win:   'win',
  },
  background: tokens.color.bg.page,
};

// ---------------------------------------------------------------------------
// NaNaBooBoo theme (Phase 1 — hardcoded Supabase URLs)
// ---------------------------------------------------------------------------

export const nanaboobooTheme = {
  id: 'nanabooboo',
  name: 'NaNaBooBoo',
  emoji: '👧🏾',
  faceType: 'image',
  // Fill in each URL after uploading PNGs to the card-faces bucket in Supabase.
  // Need at least 6 for Baby mode, 8 for Mama, 12 for Papa.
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
  colors: tokens.color,
  particles: {
    type: 'burst',
    colors: ['#F97316', '#FB923C', '#FCD34D', '#FFFFFF'],
  },
  sounds: {
    flip:  'flip',
    match: 'match',
    win:   'win',
  },
  background: tokens.color.bg.page,
};

// ---------------------------------------------------------------------------
// Our Family theme
// ---------------------------------------------------------------------------

export const ourFamilyTheme = {
  id: 'ourfamily',
  name: 'Our Family',
  emoji: '👨‍👩🥰',
  faceType: 'image',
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
  colors: tokens.color,
  particles: {
    type: 'burst',
    colors: ['#F43F5E', '#FB7185', '#FCD34D', '#FFFFFF'],
  },
  sounds: {
    flip:  'flip',
    match: 'match',
    win:   'win',
  },
  background: tokens.color.bg.page,
};

// ---------------------------------------------------------------------------
// Yummy Food theme
// ---------------------------------------------------------------------------

export const foodTheme = {
  id: 'food',
  name: 'Yummy Food',
  emoji: '🍕',
  cards: [
    '🍕', '🍔', '🍟', '🍦', '🍩', '🍪', '🌮', '🍎',
    '🍓', '🍉', '🍋', '🍇', '🥑', '🍣', '🍜', '🍰',
    '🧁', '🥞', '🍿', '🌽', '🍑', '🥐', '🍫', '🍒',
  ],
  colors: tokens.color,
  particles: {
    type: 'burst',
    colors: [
      tokens.color.brand.primary,
      tokens.color.brand.accent,
      '#FF6B6B',
      '#FFD93D',
      '#FFFFFF',
    ],
  },
  sounds: {
    flip:  'flip',
    match: 'match',
    win:   'win',
  },
  background: tokens.color.bg.page,
};

// ---------------------------------------------------------------------------
// Custom theme skeleton (user-configured)
// ---------------------------------------------------------------------------

export const customThemeDefaults = {
  id: 'custom',
  name: 'Custom',
  emoji: '🎨',
  cards: animalsTheme.cards,
  colors: tokens.color,
  particles: {
    type: 'burst',
    colors: [
      tokens.color.brand.primary,
      tokens.color.brand.secondary,
      tokens.color.brand.accent,
      '#FFFFFF',
    ],
  },
  sounds: animalsTheme.sounds,
  background: tokens.color.bg.page,
};

/**
 * Builds a complete theme config from two user-chosen hex values.
 * All other tokens that alias to brand.primary / brand.secondary
 * cascade automatically through the returned colors object.
 */
export function generateCustomTheme(primaryHex, secondaryHex) {
  return {
    ...customThemeDefaults,
    colors: {
      ...tokens.color,
      brand: {
        ...tokens.color.brand,
        primary:          primaryHex,
        primaryHover:     darken(primaryHex, -0.15),
        primaryPressed:   darken(primaryHex, 0.15),
        primaryShadow:    darken(primaryHex, 0.3),
        secondary:        secondaryHex,
        secondaryHover:   darken(secondaryHex, -0.15),
        secondaryPressed: darken(secondaryHex, 0.15),
        secondaryShadow:  darken(secondaryHex, 0.3),
      },
      card: {
        ...tokens.color.card,
        back:         secondaryHex,
        backPattern:  darken(secondaryHex, 0.15),
        activeBorder: primaryHex,
        shadow:       darken(secondaryHex, 0.3),
      },
    },
    particles: {
      type: 'burst',
      colors: [primaryHex, secondaryHex, tokens.color.brand.accent, '#FFFFFF'],
    },
  };
}

// ---------------------------------------------------------------------------
// Theme registry
// ---------------------------------------------------------------------------

export const THEMES = {
  animals:   animalsTheme,
  nanabooboo: nanaboobooTheme,
  ourfamily:  ourFamilyTheme,
  food:       foodTheme,
  custom:     customThemeDefaults,
};

/**
 * Returns the theme object for the given ID.
 * Falls back to the animals theme if the ID is unknown.
 */
export function getTheme(id) {
  return THEMES[id] ?? THEMES.animals;
}

// Module-level cache so the selector returns a stable reference when inputs haven't changed.
// Without this, generateCustomTheme() produces a new object every render → infinite loop.
let _cacheId = null
let _cacheColors = null
let _cacheTheme = null

/**
 * Zustand selector — returns the active theme object from store state.
 * Handles both built-in themes and custom color themes.
 */
export function selectActiveTheme(state) {
  const id = state.currentThemeId
  const colors = state.customColors   // same reference unless the user changed colors
  if (id === _cacheId && colors === _cacheColors) return _cacheTheme
  _cacheId = id
  _cacheColors = colors
  _cacheTheme = (id === 'custom' && colors)
    ? generateCustomTheme(colors.primary, colors.secondary)
    : getTheme(id)
  return _cacheTheme
}
