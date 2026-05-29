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
  animals: animalsTheme,
  custom:  customThemeDefaults,
};

/**
 * Returns the theme object for the given ID.
 * Falls back to the animals theme if the ID is unknown.
 */
export function getTheme(id) {
  return THEMES[id] ?? THEMES.animals;
}

/**
 * Zustand selector — returns the active theme object from store state.
 * Handles both built-in themes and custom color themes.
 */
export function selectActiveTheme(state) {
  if (state.currentThemeId === 'custom' && state.customColors) {
    return generateCustomTheme(state.customColors.primary, state.customColors.secondary);
  }
  return getTheme(state.currentThemeId);
}
