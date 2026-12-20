# Matching Card Game — Project Brief

> **Status note (2026-12-20):** Since this note was written, cards moved from emoji to flat illustrations, a recorded voice and a Cub (3-pair) size were added, and interface icons moved to Phosphor. Board sizes are now Cub, Baby, Mama and Papa Bear. The emoji, Space theme and volume-slider details below are historical.
>
> **Earlier status note (2026-05-31):** This document is the original project brief and historical spec. It reflects intent at project inception and has been superseded in several areas by iterative design decisions. For current implementation details, see `README.md`, `DESIGN_DECISIONS.md`, and `GAMEPLAY.md`. Key divergences from this brief: design language is now "warm/physical/toylike" (not "Pudding Parade"); fonts are Fredoka One only (not Baloo 2 + DM Sans + Space Mono); 2-player mode and the custom color picker are out of V1 scope; `src/design/tokens.js` and `tailwind.config.js` have been replaced by a CSS-first token system in `globals.css`.

---

## Project Overview
A polished, portfolio-worthy matching card game built to showcase an end-to-end 
AI-assisted design-to-code workflow. Primary test user is a 3-year-old; primary 
audience is designers and developers evaluating the portfolio.

## Workflow Context
This project demonstrates:
- AI-assisted design system generation (Claude Code → Figma MCP)
- Design token extraction (Figma → React)
- Component generation from design specs
- Real-world user testing with a toddler and iterating based on feedback
- Particle physics implementation
- Adaptive difficulty algorithm
- Composable, scalable theme architecture

---

## Tech Stack
- **Framework:** React (Vite)
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Styling:** TailwindCSS
- **Particle System:** Canvas API (custom physics engine)
- **Audio:** Web Audio API
- **Persistence:** localStorage
- **Deployment:** Vercel or Netlify

---

## Visual Language
Claude Code has full creative authority over the visual language including color 
palette, typography, spacing, shape language, and aesthetic direction.

### Hard Constraints
- Must feel friendly and approachable for a 3-year-old (bold visuals, large tap 
  targets, no sharp/aggressive aesthetics)
- Must simultaneously impress developers and designers as a portfolio piece
- Must support a light Animals theme and a user-customizable Custom Color theme
- Do NOT use Inter, Roboto, Arial, Nunito, or generic system fonts
- Do NOT default to generic "AI purple gradient" aesthetics — make a bold, 
  original, intentional choice
- All design decisions must be documented in DESIGN_DECISIONS.md with rationale

---

## Design System (To Be Generated in Figma)

### Figma File
- **File Key:** xwxXbl6d3ywRnJUmNyRFkf
- **File Name:** Matching Game — Design System

### What to Create in Figma

#### Page 1: Design System
- Color tokens (primary, secondary, accent, background, surface, text, error, 
  success)
- Typography scale (display/heading/body/caption with font, size, weight, 
  line-height)
- Spacing scale
- Border radius scale
- Shadow definitions
- Component library:
  - Card (4 states: back, front, matched, hover/active)
  - Button (primary, secondary, disabled)
  - Badge (score, difficulty, streak)
  - Header (title + score display)
  - Grid Container (3×4, 4×4, and 4×6 layouts)
  - Particle reference (visual shape reference for confetti/star effects)

#### Page 2: Screens
1. Game Board — 3×4 layout (Easy / Baby)
2. Game Board — 4×4 layout (Hard / Mama)
3. Game Board — 4×6 layout (Hardest / Papa)
4. Theme Selector (Animals + Custom Color options)
5. Custom Color Picker (primary + secondary color selection)
6. Win / Celebration Screen
7. Leaderboard
8. Settings Panel

#### Page 3: Annotations
- Design decision callouts on each screen
- Accessibility notes (contrast ratios, tap target sizes)
- Animation reference notes (what animates, how, timing)

---

## Core Features (V1 Scope)

### Gameplay
- Animals theme with emoji cards: 🐶 🐱 🐰 🐻 🦊 🐼 🐸 🐯
- 3×4 grid (Easy / Baby), 4×4 grid (Hard / Mama), 4×6 grid (Hardest / Papa)
- Card flip mechanic (flip two, check for match, flip back or lock matched)
- Move counter and session timer

### Animations (Priority Feature)
- 3D card flip (CSS perspective + rotateY)
- Staggered card reveal on game start
- Match celebration (cards zoom/glow, particle burst)
- Mismatch feedback (card wiggle/shake)
- Win screen celebration sequence (multi-stage)
- Smooth screen-to-screen transitions
- Score counter tick-up animation

### Particle Physics System (Algorithmic Showcase)
- Custom Canvas-based engine (no library)
- Particles have: position, velocity, gravity, rotation, opacity fade, lifetime
- Burst emitter triggered on each match
- Theme-aware particle colors
- 60fps via requestAnimationFrame
- Performance-optimized (object pooling or cleanup on lifetime expiry)

### Theme System (Architectural Showcase)
- Composable theme config object:
  - cards (emoji array)
  - colors (full palette)
  - particles (type + colors)
  - sounds (flip, match, win)
  - background style
- Animals theme (V1, fully built)
- Custom Color theme (V1 — user picks primary + secondary, rest auto-generated)
- Architecture supports infinite theme expansion (V2+)

### Adaptive Difficulty (Algorithmic Showcase)
- Tracks per-session: accuracy %, average time per match, error streaks
- After each game, suggests difficulty adjustment:
  - Accuracy > 85% + fast time → suggest harder
  - Accuracy < 50% → suggest easier
- Suggestion is non-intrusive (shown, never forced)
- Stored in localStorage across sessions

### Multiplayer (Local, Turn-Based)
- 2-player mode on same device
- Turn alternates on mismatch, stays on match
- Per-player score tracking
- Visual indicator of active player
- Winner declared when all pairs matched

### Leaderboard
- Stores top 10 scores per difficulty level
- Sorted by fewest moves, then fastest time
- Player name entry on new high score
- Persisted in localStorage

### Settings
- Volume control (0–100%)
- Toggle: animations on/off (accessibility)
- Toggle: dark mode
- Difficulty selector (Easy / Medium / Hard)
- Reset leaderboard option

### Accessibility
- Minimum tap target: 60×60px
- Keyboard navigation (arrow keys + Enter/Space)
- Reduced motion mode (respects prefers-reduced-motion)
- ARIA labels on all interactive elements
- Screen reader support

---

## Component Architecture
src/
├── components/
│   ├── Card/
│   │   ├── Card.jsx          # Core card with flip animation
│   │   └── Card.css          # 3D flip styles
│   ├── GameBoard/
│   │   ├── GameBoard.jsx     # Grid layout + click handling
│   │   └── GridLayout.jsx    # 3×4 / 4×4 / 4×6 responsive grid
│   ├── ParticleCanvas/
│   │   └── ParticleCanvas.jsx  # Canvas particle system
│   ├── ThemeSelector/
│   │   └── ThemeSelector.jsx
│   ├── ColorPicker/
│   │   └── ColorPicker.jsx
│   ├── Leaderboard/
│   │   └── Leaderboard.jsx
│   ├── Settings/
│   │   └── Settings.jsx
│   └── WinScreen/
│       └── WinScreen.jsx
├── utils/
│   ├── gameLogic.js          # Shuffle, match detection, scoring
│   ├── particleSystem.js     # Particle physics engine
│   ├── adaptiveDifficulty.js # Performance tracking + suggestion
│   └── audioManager.js       # Web Audio API sound engine
├── config/
│   └── themes.js             # Composable theme config objects
├── store/
│   └── gameStore.js          # Zustand global state
├── design/
│   └── tokens.js             # Design tokens from Figma
└── styles/
└── globals.css           # CSS variables from design tokens

---

## State Management (Zustand)
gameStore:

gameState: 'idle' | 'playing' | 'won' | 'paused'
grid: Card[]
flipped: number[]
matched: number[]
moves: number
timer: number
currentPlayer: 1 | 2
scores: { player1: number, player2: number }
difficulty: 'easy' | 'medium' | 'hard'
currentTheme: string
leaderboard: Score[]
settings: { volume, animations, darkMode }
performanceHistory: GameResult[]


---

## V1 → V2 Expansion Plan

### V2
- Space theme (🚀 🌙 ⭐ 🪐 👽 🛸)
- Underwater theme (🐠 🐙 🦑 🐡 🦀 🐚)
- Custom emoji picker (user selects their own card set)
- Multiplayer polish + animations

### V3
- Community themes (share/download)
- Seasonal themes (holiday variants)
- Global leaderboard (optional backend)
- Sound theme variations per theme

---

## Key Files to Generate

1. `DESIGN_DECISIONS.md` — Visual language rationale (colors, fonts, aesthetic)
2. `src/design/tokens.js` — Design tokens extracted from Figma
3. `src/styles/globals.css` — CSS variables
4. `src/config/themes.js` — Theme configuration engine
5. All React components (see architecture above)
6. All utility files (game logic, particles, audio, difficulty)

---

## Definition of Done (V1)

- [ ] Figma design file complete (Design System + all screens + annotations)
- [ ] DESIGN_DECISIONS.md documents all visual choices with rationale
- [ ] React app runs locally with no errors
- [ ] All core gameplay features working (flip, match, win, leaderboard)
- [ ] Particle system running at 60fps on mobile
- [ ] Adaptive difficulty suggestions appearing after each game
- [ ] Custom color theme picker functional
- [ ] Responsive and playable on mobile (tested on device)
- [ ] Tested with 3-year-old, feedback documented
- [ ] Deployed to Vercel/Netlify with shareable URL
- [ ] GitHub repo with clean commit history and README

---

## Final Design Spec & Changelog

This section is the **authoritative spec** for the React build. It supersedes any earlier conflicting details in this document.

### App Name

The app is named **Twinzy**. All references to "Pudding Parade", "Pairzy", or any earlier game name refer to the visual/design language codename only; the shipped product is **Twinzy** throughout.

### 2-Player Mode Removed

2-player mode is removed from V1 scope entirely — it is a V2 feature. All references to multiplayer, turn-based play, and 2-player state management are excluded from V1 requirements. The 4×4 grid is a harder single-player difficulty only. Remove `currentPlayer`, `scores.player1/player2`, and the 2-player toggle from the Zustand store in V1.

### Screen Inventory (Final)

The app has exactly these screens in this order:

1. Home Screen
2. Game Board (3×4 — Easy / Baby)
3. Game Board (4×4 — Hard / Mama)
4. Game Board (4×6 — Hardest / Papa)
5. Win Screen
6. Leaderboard (populated + empty state)
7. Theme Selector (main flow — curated themes only)
8. Settings (parent zone)
9. Custom Color Picker (accessible from Settings only)

### Navigation Architecture

- Home is root; all other screens accessible from Home.
- Every screen except Home has a back button (← top left, 44×44px minimum).
- Settings and Leaderboard accessible only via small parent-zone icons (⚙️ 🏆) in top corner of Home screen — not prominent in main child-facing flow.
- Custom Color Picker accessible from Settings only, never from main game flow.
- Win Screen → Play Again starts a new game at the same difficulty.
- Win Screen → View Scores navigates to Leaderboard.
- Win Screen → Change Theme navigates to Theme Selector.
- Theme Selector also accessible from Home (secondary CTA).

### Home Screen

- Dominant element: oversized Play button (~40% screen visual weight), coral, Baloo 2 ExtraBold, bounce/pulse animation, "Play! 🐾"
- Difficulty selection: visual grid previews (not text labels) with animal tier names:
  - Easy = "Baby 🐻" (shows 3×4 grid)
  - Hard = "Mama 🐻" (shows 4×4 grid)
  - Hardest = "Papa 🐻" (shows 4×6 grid)
- Parent zone: small ⚙️ and 🏆 icons in top corner only
- Warm cream background
- No reading required; toddler can operate independently

### Game Board — Stats & Progress

- Easy / 3×4 mode: no stats bar. Replace with 3-star progress indicator (★★★) at top — one star fills per 2 pairs matched (6 pairs total = 3 stars). Only progress feedback during play.
- Hard / 4×4 mode: persistent stats bar shows exactly two elements: 👟 Moves and ⏱ Time only.
- Score and Streak surface only as animated pop-up events on match — never in persistent bar.
- No unlabeled progress bars; if shown, must be labeled (e.g. "6 of 8 pairs found").

### Card States

- Back: Indigo fill, "?", colored drop shadow
- Flipped/active: white fill, emoji, coral border (5px), scale 1.05× on flip — feels lifted
- Matched: mint fill (#C7F2E3), emoji, mint border, checkmark badge — unambiguous "done"
- Mismatch: translateX wiggle (±8px × 3 cycles, 400ms) then return to back

### Win Screen

- Same warm cream base as Game Board — no dark navy
- Twinzy header bar at top for continuity
- Hero: large emoji cluster (🎉🐶✨) — no trophy
- "You Win!" headline: Baloo 2 ExtraBold, coral, large
- Stats summary: Time / Moves as two cards in row
- Conditional "New High Score! ⭐" lemon pill — only when applicable
- Particle burst: coral/indigo/lemon confetti, Canvas animation on entry
- Primary CTA: "Play Again 🎉" — coral, full-width
- Two equal secondary buttons: "View Scores" and "Change Theme"
- Secondary buttons fade in after 3-second delay — celebration lands first

### Theme Selector

- Shows pre-built curated themes only
- V1: Animals theme, selected by default with "Selected ✓"
- One greyed placeholder: "More coming soon... 🚀"
- No configuration; warm cream background

### Custom Color Picker (Parent Zone Only)

- Accessible from Settings only, never from main game flow
- Preset swatches (8 options) are dominant primary interaction — large, tappable
- Color wheel in collapsed "Advanced ▾" section, hidden by default
- Hex input inside Advanced only
- Live preview cards 2× larger
- Feels like parent customization tool

### Leaderboard

- Rank number: Heading/H1 weight — primary data point
- "You" row: 4px coral left accent bar, 8px taller, Coral-500 score badge with white text
- Ranking: fewest moves first, fastest time as tiebreaker
- Empty state: large 🏆, "No scores yet", "Finish your first game...", "Play Now" CTA

### Settings Screen

- Sections: Gameplay / Audio / Display / Danger
- 32px minimum vertical padding between sections
- Bold 1px Charcoal-100 divider before Danger zone
- Danger zone has Coral-50 background tint
- "Reset Leaderboard" surrounded by whitespace
- Display section: Dark Mode, Animations, Custom Theme Colors 🎨
- Gameplay section: Difficulty selector only (no 2-player toggle)

### Iconography System

- Game/content: emoji (🐾 🔥 ⭐ ⏱ 👟 🎉)
- Navigation chrome: outline UI icons (← back, ⚙️ settings, ✕ close)
- Stat labels: icon + label pairs, minimum 11px, WCAG AA compliant

### Accessibility

- Minimum tap target: 60×60px
- Keyboard: arrow keys move focus, Space/Enter flips, Escape pauses
- prefers-reduced-motion: disables 3D flip, replaces with instant face swap + fade
- All text WCAG AA contrast minimum (met via token-driven color system; no separate HC toggle)
- ARIA labels on all cards: e.g. aria-label="Card 3: Dog emoji, matched"

### Particle System

- Custom Canvas-based engine — no library
- Particles: position (x, y), velocity (vx, vy), gravity, rotation, opacity, lifetime
- Burst emitter: triggered at match point, 30–60 particles per burst
- Theme-aware colors (coral, indigo, lemon for Animals)
- 60fps via requestAnimationFrame
- Cleanup on lifetime expiry
- Disabled when prefers-reduced-motion set

### Adaptive Difficulty

- Tracks per session: accuracy %, avg time per match, error streaks
- After each game, evaluates last 3 sessions:
  - Accuracy > 85% + fast time → suggest "Ready for Mama? 🐻" (or "Papa? 🐻" if already on Hard)
  - Accuracy < 50% → suggest "Want to try Baby? 🐻"
- Non-intrusive suggestion on Win screen only, never forced
- Performance history in localStorage across sessions

### V2 Scope (Explicitly NOT in V1)

- 2-player / multiplayer mode
- Additional themes (Space, Underwater, etc.)
- Custom emoji picker
- Global/online leaderboard
- Seasonal themes
- Community themes
