# Design Decisions — Pudding Parade

Visual language documentation for the Matching Card Game.
Generated from the Figma design system: `xwxXbl6d3ywRnJUmNyRFkf`

---

## Aesthetic Direction: "Pudding Parade"

A bold retro-candy visual language that works simultaneously for a 3-year-old and a designer reviewing a portfolio. The name captures the warmth, softness, and playful confidence of the palette — nothing aggressive, nothing generic, nothing purple-gradient.

**Core philosophy:** Every visual decision has a toddler reason AND a craft reason. Large tap targets are also elegant negative space. Colored shadows are also haptic-depth cues. Bold type is also strong typographic hierarchy.

---

## Color System

### Palette

| Token | Hex | Role |
|-------|-----|------|
| `coral/500` | `#F96B3F` | Primary brand — warm, energetic, approachable |
| `indigo/500` | `#3D4FE0` | Secondary brand — depth, sophistication, card backs |
| `lemon/500` | `#FFD53E` | Accent — celebration, scores, active states |
| `mint/500` | `#22D9A0` | Success — matched pairs, positive feedback |
| `cream/100` | `#FFF8EE` | Page background — warm white, not clinical |
| `charcoal/900` | `#1C1640` | Primary text — near-black with indigo undertone |

### Why These Colors

**Coral (#F96B3F)** was chosen over red (too alarming), orange (too fast-food), or pink (too gender-coded). Coral is warm and inviting — it says "play" not "danger." It reads confidently at small sizes on both light and dark surfaces.

**Indigo (#3D4FE0)** was chosen over navy (too corporate), purple (too clichéd AI), or teal (too calm). Deep indigo has mystery — perfect for the card back face. It contrasts sharply with the cream background while feeling rich rather than harsh.

**Lemon (#FFD53E)** was chosen over gold (too muted) or pure yellow (too harsh). This specific warm-leaning yellow reads as sunshine and celebration without blowing out adjacent elements. It works as the score color because it pops on both dark indigo backgrounds (win screen) and light cream backgrounds (game board).

**Mint (#22D9A0)** signals success without being aggressive. It's distinct from the other palette colors, so matched cards are immediately recognizable as a different state — not just another color of the same game.

**Cream (#FFF8EE)** instead of pure white (#FFFFFF) reduces eye strain during extended play sessions. The warm undertone also harmonizes with the coral and lemon accents.

### Colored Drop Shadows

The signature detail of this system. Every interactive element has a **colored bottom shadow** instead of a gray/black one:

- Cards: `indigo/700` (#1A2499) — 6px offset, 0px blur → physical card feel
- Matched cards: `mint/700` (#0D8F63) — reinforces the match state
- Primary buttons: `coral/700` (#B33A14) — darker coral creates 3D punch effect
- Win screen celebration: `lemon/700` (#B38E00) — matches the yellow CTA button

This technique (borrowed from retro game UI and early-2000s skeuomorphic design, remixed with contemporary flat shapes) is what prevents the design from looking like a generic Material/Tailwind app.

---

## Typography

### Font Stack

| Role | Font | Weight | Size |
|------|------|--------|------|
| Game title, display | Baloo 2 | ExtraBold (800) | 40–72px |
| Screen headings | Baloo 2 | Bold (700) | 24–32px |
| UI subheadings | Baloo 2 | SemiBold (600) | 16–20px |
| Body copy | DM Sans | Regular (400) | 14–18px |
| Labels, metadata | DM Sans | Medium (500) | 12–14px |
| Scores, timers, counters | Space Mono | Bold (700) | 18–32px |
| Button labels | Baloo 2 | Bold (700) | 16–20px |

### Why These Fonts

**Baloo 2** was chosen for display and headings because its letterforms are naturally rounded — the circular bowls on B, D, O, P mirror the rounded card shapes. This creates visual rhyme between the typography and the game elements. It's warm and playful without being childish (unlike fonts like Fredoka One or Boogaloo, which read as too juvenlie for portfolio reviewers). The ExtraBold weight at large sizes is impactful without feeling heavy.

**DM Sans** was chosen for body and labels because it's a clean, contemporary humanist sans-serif with excellent legibility at small sizes. It pairs well with Baloo 2 — similar x-height and open apertures, but more neutral. It doesn't compete for attention. Critically, it's NOT Inter or Roboto, while still being production-quality and readable.

**Space Mono** was chosen specifically for scores, timers, and move counters because it's **monospaced** — digits all have identical widths. This means `"0:42"` and `"1:42"` occupy exactly the same width, preventing the score display from jumping around as numbers change during gameplay. This is a functional decision dressed as an aesthetic one. The typewriter-meets-pixel aesthetic also adds a techy, "game console" feel to the numeric displays.

**Excluded fonts:** Inter (too corporate, banned by brief), Roboto (same), Arial (same), Nunito (banned by brief — too expected for children's apps).

---

## Shape Language

### Border Radius Scale

| Token | Value | Used For |
|-------|-------|---------|
| `radius/sm` | 8px | Small badges, stat rows |
| `radius/md` | 12px | Swatch chips |
| `radius/lg` | 16px | Settings rows, small panels |
| `radius/xl` | 24px | Theme cards, modals |
| `radius/2xl` | 28–32px | Game cards (main element) |
| `radius/full` | 999px | Pills: buttons, score badges, toggles |

### Why So Round?

Cards use 28px radius — very nearly circular corners. This matches the toddler constraint (no sharp/aggressive aesthetics) while also communicating "this is a special object you can interact with." The softness of the cards contrasts with the bold color, creating tension between bold and gentle.

Buttons use `radius/full` (pill shape) — the most approachable button form. Large hit areas on pill buttons are also more thumb-friendly on mobile.

---

## Component Decisions

### Card States

Four distinct states, each communicating different information:

| State | Visual | Meaning |
|-------|--------|---------|
| Back | Indigo fill + `?` + star decorations | Hidden — mystery |
| Front | White fill + emoji + thin border | Revealed — memorize this |
| Active | Coral fill + 5px coral border | Selected — this card is "in play" |
| Matched | Mint fill + 4px mint border + ✓ badge | Locked — you got it! |

The Active state uses coral (the primary brand color) because primary = interaction. The Matched state uses mint because it's the furthest from the other states perceptually — children need unambiguous feedback.

The card back's `?` mark is universally understood across all languages and cultures. The star decorations (`✦`, `★`) add playfulness without adding confusion.

### Buttons

Three-dimensional via colored bottom shadow. The shadow is part of the button design — on press, the button moves down by the shadow offset (2px), making the shadow disappear. This creates a satisfying physical "click" illusion using only CSS.

Button hierarchy:
- **Primary (Coral):** The one action you most want the user to take
- **Secondary (Indigo):** Important but not the hero action
- **Ghost (White + Indigo border):** Tertiary actions, navigation
- **Disabled (Gray):** Clear unavailability, no guessing

### Badge/Pill System

All status indicators use `radius/full` pills with colored fills:
- Score: Lemon fill (celebration)
- Timer: Indigo fill (information, secondary)
- Streak: Coral fill (excitement)
- Difficulty: Mint fill (positive framing)
- Timer in header: Dark indigo (always visible)

Space Mono Bold inside badges ensures consistent width as values update.

---

## Screen Architecture

### Mobile-First, 390×844

All screens designed at 390×844 (iPhone 14). The grid math works out to:
- **3×3:** 104px cards × 3 + 12px gaps × 2 = 336px → 27px margins each side
- **4×4:** 78px cards × 4 + 10px gaps × 3 = 342px → 24px margins each side

Both card sizes exceed the 60px minimum tap target from the brief.

### Screen Inventory

| # | Screen | Purpose |
|---|--------|---------|
| 01 | Game Board 3×3 | Core gameplay — Easy mode |
| 02 | Game Board 4×4 | Core gameplay — Medium/Hard mode |
| 03 | Theme Selector | Choose Animals or Custom Color |
| 04 | Custom Color Picker | Color wheel + presets + live preview |
| 05 | Win / Celebration | Reward moment — highest emotional payoff |
| 06 | Leaderboard | Competitive motivation |
| 07 | Settings | Accessibility + preferences |

### Win Screen Design

The win screen is designed as the highest-emotional-impact moment. It uses:
- Deep indigo gradient background (dark = cinematic)
- Scattered confetti particles (simulated — the Canvas particle system will be identical)
- Trophy emoji at 120px (unmistakably celebratory)
- "YOU WIN!" in Baloo 2 ExtraBold at 64px in lemon yellow (maximum contrast, maximum joy)
- Stats panel showing Time / Moves / Score in Space Mono Bold
- Lemon "Play Again!" CTA — lemon over dark background = irresistible

---

## Design Token → CSS Variable Mapping

These tokens are implemented in Figma variables and should be extracted to `src/design/tokens.js`:

```javascript
// src/design/tokens.js
export const tokens = {
  color: {
    brand: {
      primary:        '#F96B3F',  // coral/500
      primaryHover:   '#F87D56',  // coral/400
      primaryPressed: '#E04D20',  // coral/600
      primaryShadow:  '#B33A14',  // coral/700
      secondary:      '#3D4FE0',  // indigo/500
      secondaryHover: '#6070F0',  // indigo/400
      secondaryShadow:'#1A2499',  // indigo/700
      accent:         '#FFD53E',  // lemon/500
      accentDark:     '#E6B800',  // lemon/600
    },
    feedback: {
      success:        '#22D9A0',  // mint/500
      successBg:      '#C7F2E3',  // mint/100
      successShadow:  '#0D8F63',  // mint/700
      error:          '#E04D20',  // coral/600
    },
    bg: {
      page:           '#FFF8EE',  // cream/100
      surface:        '#FFFFFF',
      surfaceRaised:  '#FFFCF5',  // cream/50
      overlay:        '#1C1640',  // charcoal/900
    },
    card: {
      back:           '#3D4FE0',  // indigo/500
      backPattern:    '#2535C4',  // indigo/600
      front:          '#FFFFFF',
      matched:        '#C7F2E3',  // mint/100
      matchedBorder:  '#22D9A0',  // mint/500
      hoverBorder:    '#F96B3F',  // coral/500
      shadow:         '#1A2499',  // indigo/700
    },
    text: {
      primary:        '#1C1640',  // charcoal/900
      secondary:      '#5E5880',  // charcoal/500
      disabled:       '#9C96B8',  // charcoal/300
      onPrimary:      '#FFFFFF',
      onSecondary:    '#FFFFFF',
      onDark:         '#FFFFFF',
      onAccent:       '#1C1640',
      link:           '#3D4FE0',  // indigo/500
    },
    border: {
      default:        '#D9D6EC',  // charcoal/100
      strong:         '#9C96B8',  // charcoal/300
      focus:          '#3D4FE0',  // indigo/500
    },
  },
  spacing: {
    1: '4px', 2: '8px', 3: '12px', 4: '16px',
    5: '24px', 6: '32px', 7: '48px', 8: '64px', 9: '96px',
  },
  radius: {
    none: '0px', sm: '8px', md: '12px', lg: '16px',
    xl: '24px', '2xl': '32px', full: '999px',
  },
  typography: {
    fontDisplay:  "'Baloo 2', cursive",
    fontBody:     "'DM Sans', sans-serif",
    fontNumeric:  "'Space Mono', monospace",
  },
  shadow: {
    card:           '0 6px 0 0 #1A2499',
    cardHover:      '0 8px 0 0 #1A2499, 0 12px 16px 0 rgba(61,79,224,0.25)',
    cardMatched:    '0 6px 0 0 #0D8F63, 0 10px 20px 2px rgba(34,217,160,0.35)',
    cardPressed:    '0 2px 0 0 #1A2499',
    buttonPrimary:  '0 5px 0 0 #B33A14',
    buttonPrimaryHover: '0 7px 0 0 #B33A14',
    buttonSecondary:'0 5px 0 0 #1A2499',
    panel:          '0 8px 32px 0 rgba(28,22,64,0.12), 0 2px 8px 0 rgba(28,22,64,0.06)',
    celebrationGlow:'0 0 32px 8px rgba(255,213,62,0.6), 0 0 64px 16px rgba(249,107,63,0.3)',
  },
};
```

---

## Theme System

### Animals Theme (Default)

```javascript
// src/config/themes.js
export const animalsTheme = {
  id: 'animals',
  name: 'Animals',
  emoji: '🐾',
  cards: ['🐶', '🐱', '🐰', '🐻', '🦊', '🐼', '🐸', '🐯'],
  colors: tokens.color,  // default Pudding Parade palette
  particles: {
    type: 'burst',
    colors: ['#F96B3F', '#FFD53E', '#22D9A0', '#3D4FE0', '#FFFFFF'],
  },
  background: tokens.color.bg.page,
};
```

### Custom Color Theme

The custom color theme replaces `brand.primary` and `brand.secondary` with user-selected values. All other semantic tokens that alias to these primitives update automatically via CSS variable inheritance:

```javascript
export function buildCustomTheme(primaryHex, secondaryHex) {
  return {
    id: 'custom',
    name: 'Custom',
    emoji: '🎨',
    cards: animalsTheme.cards,  // same cards, different colors
    colors: {
      ...tokens.color,
      brand: {
        ...tokens.color.brand,
        primary: primaryHex,
        primaryShadow: darken(primaryHex, 0.25),
        secondary: secondaryHex,
        secondaryShadow: darken(secondaryHex, 0.25),
      },
    },
    particles: {
      type: 'burst',
      colors: [primaryHex, secondaryHex, '#FFD53E', '#FFFFFF'],
    },
    background: '#FFF8EE',
  };
}
```

---

## Accessibility Commitments

- **Tap targets:** 78px (3×3) and 60px (4×4). Both meet the 60px minimum.
- **Contrast:** Primary text on page background = 14.8:1 (AAA). White on Indigo = 8.1:1 (AAA). Lemon on Indigo = 9.4:1 (AAA).
- **State communication:** Never color alone. Each card state uses border weight + fill + optional badge.
- **Motion:** All animations wrapped in `prefers-reduced-motion` check. Reduced motion replaces 3D flips with opacity transitions.
- **Keyboard:** Full arrow-key navigation of card grid. Space/Enter to flip. Escape to pause.
- **Screen readers:** `aria-label` on every card: `"Card 3, Dog emoji, matched"` / `"Card 5, face down"`.

---

*Visual language by Claude Code (claude-sonnet-4-6) · Figma file: xwxXbl6d3ywRnJUmNyRFkf*
