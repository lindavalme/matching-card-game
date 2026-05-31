# Design Decisions — Twinzy

Visual language documentation for the Matching Card Game.
Figma design system: `xwxXbl6d3ywRnJUmNyRFkf`

---

## Aesthetic Direction

A warm, physical, toylike visual language. The design feels like holding a real object — cards have visible depth and press down when tapped. Colors are grounded and organic rather than synthetic. Nothing glows neon or gradients into purple. Toddler-first and portfolio-worthy at the same time.

**Core philosophy:** Every visual decision has a toddler reason AND a craft reason. Large tap targets are also elegant negative space. Physical card depth is also a satisfying haptic-depth cue. Bold type is also strong typographic hierarchy.

---

## Color System

### Palette

| Family | Key Stop | Hex | Role |
|--------|----------|-----|------|
| Green | 500 | `#34A36A` | Primary brand — card backs, CTA button, selection |
| Green | 700 | `#1A5C3A` | Wordmark, headings, stat values, win hero bg |
| Green | 900 | `#071F10` | Outer stroke on cards and buttons |
| Warm | 100 | `#FBF6EF` | Linen — app background |
| Warm | 200 | `#F0E8DC` | Sand — ghost buttons, segmented control track |
| Warm | 600 | `#C4A882` | Secondary labels, stat labels |
| Coral | 700 | `#C84830` | Error/mismatch only — destructive actions |
| Amber | 300 | `#F5D840` | Celebration — high score badge, star illustration |

### Why These Colors

**Forest green (#34A36A)** is the entire brand — it reads as life, growth, and play without the corporate connotations of darker greens or the environmental cliché of teal. It works as a card back, CTA button, and hero background without losing legibility. The palette is monotonal (one family) rather than split-complementary, which makes the UI feel cohesive and calm for a toddler.

**Warm linen (#FBF6EF)** instead of white or cream-gray. The warmth prevents clinical sterility and harmonizes with the earthy green. It feels like paper, which pairs naturally with the physical card metaphor.

**Coral (#E07060) for error only.** The old design used coral as the primary brand color. The new design reserves it exclusively for mismatch and destructive actions — it's visually loud enough to communicate "something went wrong" without being alarming. Using it as the primary would have made error states visually indistinct.

**Amber (#F5D840) for celebration only.** Used exclusively for the high score badge, win screen star illustration, and gold medal on the leaderboard. This scarcity makes amber feel earned — children understand that gold = reward.

### 3D Extrusion Instead of Drop Shadows

The old system used colored box-shadows to simulate depth. The new system uses a three-layer physical model:
- **Outer stroke** — dark green (#071F10), very thin, all sides
- **Base extrusion** — darker green (#1A5C3A), visible at the bottom as the "depth" layer
- **Face** — main green (#34A36A) for back, warm white (#fffef8) for front
- **Top highlight** — light green (#80F0B0) hairline at the top edge

This creates a toylike, pressable quality. Buttons use the same model with deeper extrusion (10px vs 6px for cards).

---

## Typography

### Font Stack

| Role | Font | Notes |
|------|------|-------|
| All UI text | Fredoka One | Headings, buttons, labels, stats, card ? mark |
| Uppercase annotations | system-ui sans-serif | Section labels only (GAMEPLAY, CHOOSE YOUR LEVEL) |

### Why Fredoka One

Fredoka One has naturally rounded letterforms that visually rhyme with the rounded card shapes — the circular bowls on B, D, O, P mirror the `--radius-card: 18px` used throughout. It's playful without being unreadable, and it scales from 11px annotations all the way to 72px hero text while retaining character.

A single typeface (rather than three) also simplifies the system significantly. The previous three-font system (Baloo 2, DM Sans, Space Mono) served different micro-roles that one well-chosen display font can cover — Fredoka One is wide-stroked enough to read as a numeral font at small sizes.

**Why not Baloo 2 (previous choice)?** Baloo 2 was specifically called out in the old brief as preferable to Fredoka One because it "reads as less juvenile for portfolio reviewers." The new design direction leans into the toylike, playful character intentionally — the portfolio value now comes from the craft of the design system and the code, not from a "grown-up" typeface choice.

---

## Shape Language

### Border Radius Scale

| Token | Value | Used For |
|-------|-------|---------|
| `--radius-card` | 18px | Game cards |
| `--radius-card-inner` | 15px | Card inner face |
| `--radius-lg` | 24px | CTA button, theme cards, groups |
| `--radius-md` | 20px | Secondary buttons, ghost buttons |
| `--radius-seg` | 19px | Segmented control selected option |
| `--radius-icon-btn` | 16px | Trophy, settings, back arrow buttons |
| `--radius-sm` | 14px | HUD pills |
| `--radius-full` | 9999px | Badges, toggles |

Cards use 18px — chunky and round, consistent with the toylike physical aesthetic. Never go below `--radius-sm` on interactive elements.

---

## Component Decisions

### Card States

Four distinct states with completely different token sets:

| State | Face color | Base/depth | Stroke | Pip |
|-------|-----------|------------|--------|-----|
| Face down | `--card-back-face` (green-500) | `--card-back-base` (green-700) | green-900 | — |
| Face up | `--card-faceup-face` (warm white) | green-900 | green-900 | — |
| Matched | `--card-matched-bg` (green-100) | green border | soft green | ✓ |
| Mismatch | `--card-miss-face` (coral-050) | `--card-miss-base` (coral-700) | green-900 | ✕ |

The mismatch face turns coral-050 (not a pure white) so it's immediately distinguishable from the face-up state. Both states show the emoji, but coral tint = wrong answer.

### CTA Button Structure

The Play button uses a three-layer DOM structure to create the 3D effect without relying on box-shadow (which doesn't render correctly in CSS 3D transform contexts):
1. Outer wrapper — dark stroke border + dark base color + `padding-bottom: 10px` (extrusion depth)
2. Face div — green-500 face color + top highlight border
3. Shine strip — partial-opacity gradient overlay at the top of the face

On press (Framer Motion `whileTap: { scale: 0.97 }`), the whole button compresses. The extrusion remains fixed, creating the visual of the button pressing into its base.

### HUD Pills

Deliberately recessive — sand fill (`--bg-surface-alt`), no border, no shadow. The cards and game content should dominate; stats are supporting information. The label uses the uppercase label font (system sans-serif, tracked, tiny) while the value uses Fredoka One at a larger size.

### Segmented Control

Used for level selection (Baby / Mama / Papa) and leaderboard tabs. The track is sand-colored (`--bg-surface-alt`); the selected option gets a white surface with a `--border-selected` green border. The selection pip (small ✓ badge) appears in the top-right corner of the selected option.

### Toggle

Custom component (no browser native `<input type="checkbox">` appearance). The track and thumb colors respond to dark mode via CSS variables. On → green-600 track; Off → warm-300 track.

### Win Screen Star Illustration

The star SVG replaces the old 🎉 emoji hero. It was designed to "bridge" the green hero zone and the warm neutral zone — positioned at the boundary with part of the illustration in each zone. The star uses amber tones (celebration) against the forest green background, creating maximum contrast at the focal point.

---

## Screen Architecture

### Mobile-First, 390×844

All screens designed at 390×844 (iPhone 14). The grid math is handled in `GameBoard.jsx` with a dynamic `min()` calculation that sizes the grid to fit whatever the viewport offers:

```js
width:  `min(calc(min(100vw, 560px) - 2rem), calc((100dvh - 8rem) * ${wScale}))`,
height: `min(calc((min(100vw, 560px) - 2rem) * ${hScale}), calc(100dvh - 8rem))`,
```

### Screen Inventory

| Screen | Purpose |
|--------|---------|
| Splash | Preloads images, shows wordmark |
| Home | Difficulty selection + Play CTA |
| Game Board | Core gameplay |
| Win | Celebration + results |
| Scores | Leaderboard (top 3 podium + list) |
| Choose a theme | Theme picker with locked placeholder |
| Settings | Toggles (Sound, Vibration, Dark Mode, Animations) + Reset scores |
| Pause Overlay | Resume / Quit / Force Win |

### Win Screen Design

The win screen is split into two zones:
1. **Hero zone (forest green)** — "You Win!", "Amazing job!" subtitle, faint ray lines, star illustration overlapping the boundary
2. **Neutral zone (warm linen)** — high score badge, TIME/MOVES stats, Play Again CTA, secondary buttons

The split is a deliberate emotional arc: drama → calm. The green zone delivers the celebration; the neutral zone handles the decision (play again, scores, or home).

---

## Leaderboard: Podium Design

The top 3 scores use distinct colored cards (amber/silver/bronze) rather than a ranked list. This creates immediate visual hierarchy — the child or parent scanning the screen understands "this is special" for the top 3 before reading any numbers. Entries 4+ use a compact list style.

Sort order: **fewest moves first**, fastest time as tiebreaker. No composite score — "fewer moves = better" requires no explanation.

**Why moves over time** — memory skill (remembering where each card is) is what the game develops. A player who finds every pair on the first try demonstrates better recall than one who finds them in half the time through guessing. Ranking by moves rewards the skill being practiced.

---

## Adaptive Difficulty Algorithm

**Why 3 sessions** — 1 session is too noisy. 5 sessions takes too long for a daily player. 3 is the minimum that can distinguish a real skill trend from variance.

**Accuracy, not score** — `pairsFound / totalMoves` measures how often the player's second flip was correct. Accuracy isolates memory skill from speed.

**"Suggest harder" thresholds: accuracy > 85% AND avgTimePerMatch < 8s** — both conditions required simultaneously to avoid false promotions from lucky single games.

**"Suggest easier" threshold: accuracy < 50%** — below 50% means the player is guessing more than remembering. Single-condition threshold because struggling is unambiguous.

---

## Accessibility Commitments

- **Tap targets:** ~104px (Baby / 3×4), ~78px (Mama / 4×4), ≥60px (Papa / 4×6). All meet the 60px minimum.
- **State communication:** Never color alone. Each card state uses border weight + fill + optional pip badge.
- **Motion:** All Framer Motion animations wrapped in `MotionConfig reducedMotion`. `@media (prefers-reduced-motion)` in globals.css collapses all `--motion-*` durations to `0.01s`.
- **Keyboard:** Full arrow-key navigation of card grid. Space/Enter to flip. Escape to pause.
- **Screen readers:** `aria-label` on every card: `"Card 3: Dog emoji, matched"` / `"Card 5: face down"`.

---

*Design system implemented in `src/styles/globals.css` (single source of truth for all tokens) and `src/components/ui/` (shared component library). Figma file: `xwxXbl6d3ywRnJUmNyRFkf`.*
