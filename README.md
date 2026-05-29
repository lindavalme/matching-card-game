# Twinzy

A delightful matching card game for toddlers, built to showcase an end-to-end
AI-assisted design-to-code workflow.

---

## What It Demonstrates

- **AI-assisted design-to-code workflow** — complete design system generated in Figma via Claude MCP, then extracted to React design tokens, Tailwind config, and CSS custom properties
- **Custom Canvas-based particle physics engine** — gravity simulation, velocity decay, opacity fading, and burst emitters built from scratch (no library)
- **Adaptive difficulty algorithm** — tracks accuracy, speed, and error streaks across the last 3 sessions and suggests difficulty adjustments non-intrusively
- **Composable, scalable theme architecture** — Animals theme fully implemented; custom color themes generated dynamically from two user-chosen hex values
- **Toddler-focused UX design** — accessibility-first, joy-first: no stats bar on Easy mode, tap-to-start instead of countdown, visual difficulty tiers ("Baby Bear / Big Bear")
- **Real-world user testing and iteration** — UI decisions validated against a 3-year-old test user

---

## Tech Stack

| Layer | Library |
|---|---|
| UI Framework | React 18 (Vite) |
| Styling | TailwindCSS |
| State Management | Zustand |
| Animations | Framer Motion |
| Sound Effects | Web Audio API |
| Particle System | Canvas API (custom engine) |

---

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
# Open http://localhost:5173
```

### Build

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── components/         # React components
│   ├── Card/           # Card flip animation + 4 states
│   ├── GameBoard/      # Grid layout + click handling
│   ├── ParticleCanvas/ # Canvas particle system
│   ├── ThemeSelector/  # Curated theme picker
│   ├── ColorPicker/    # Parent-zone custom color picker
│   ├── Leaderboard/    # Top 10 scores per difficulty
│   ├── Settings/       # Gameplay / Audio / Display / Danger
│   └── WinScreen/      # Celebration screen
├── utils/
│   ├── gameLogic.js          # Shuffle, match detection, scoring
│   ├── particleSystem.js     # Custom particle physics engine
│   ├── adaptiveDifficulty.js # Performance tracking + suggestions
│   └── audioManager.js       # Web Audio API sound engine
├── store/
│   └── gameStore.js    # Zustand global state
├── design/
│   └── tokens.js       # Design tokens (colors, type, spacing, shadows)
├── config/
│   └── themes.js       # Theme configs + generateCustomTheme()
└── styles/
    └── globals.css     # CSS custom properties + base reset
```

---

## Design System

The design system is fully token-driven and theme-aware:

- **`src/design/tokens.js`** — single source of truth for all design values: full color primitive scales (coral, indigo, lemon, mint, charcoal 50–900), semantic aliases, 14 typography styles, 13 spacing steps, 7 border radius values, 8 named shadows, and animation timing.
- **`src/styles/globals.css`** — every token exposed as a CSS custom property on `:root`. Includes dark mode overrides (both `@media (prefers-color-scheme: dark)` and `.dark` class) and a reduced-motion block that collapses all animation durations to `0.01ms`.
- **`src/config/themes.js`** — Animals theme fully defined with card emojis, colors, particles, and sounds. `generateCustomTheme(primaryHex, secondaryHex)` derives a complete theme from two user-chosen hex values.
- **`tailwind.config.js`** — extends all tokens to Tailwind utility classes: `bg-coral-500`, `text-charcoal-900`, `shadow-card`, `rounded-2xl`, `duration-celebration`, `ease-spring`, etc.
- **Full dark mode** via `.dark` class (toggled in Settings).
- **Full `prefers-reduced-motion` support** via CSS and `.reduce-motion` class override.

---

## Design Decisions (Summary)

- **Visual language** — "Pudding Parade": Coral (primary, warm & energetic), Indigo (secondary, card backs), Lemon (accent, scores), Mint (success, matched cards). Colored drop shadows — not gray — are the signature aesthetic detail.
- **Typography** — Baloo 2 (display: playful rounded letterforms that rhyme with rounded card shapes), DM Sans (body: clean humanist sans, not Inter), Space Mono (numerics: monospaced so score displays don't jump as digits change).
- **Toddler-first UX** — no stats bar on Easy mode (3-star progress indicator instead), tap-to-start instead of countdown (countdowns create anxiety), visual difficulty names ("Baby Bear / Big Bear") instead of text labels.
- **Unambiguous card states** — matched cards use mint fill + checkmark badge; never color alone to communicate state (border weight + fill + optional badge).
- **Custom particle engine** — Canvas-based physics with gravity, rotation, opacity fade, lifetime expiry, and theme-aware burst colors. No library dependency.
- **Adaptive difficulty** — evaluates accuracy %, average match time, and error streaks across the last 3 sessions. Suggestions appear on Win screen only; never forced.
- **Accessibility** — minimum 60×60px tap targets, full keyboard navigation (arrow keys + Space/Enter + Escape), high-contrast mode toggle, reduced-motion support, and `aria-label` on every card.
- **Composable theme system** — each theme is a self-contained config object (cards, colors, particles, sounds, background). Animals is fully built; Custom Color derives dynamically from two hex inputs.

---

## Workflow: Design to Code

1. **Brief & research** — defined user constraints (3-year-old primary user, portfolio audience), tech stack, feature scope, and accessibility requirements in `BRIEF.md`.
2. **Visual design system in Figma** — generated complete design system (color variables, text styles, effect styles, 4 components, 7 screens, annotations) in Figma file `xwxXbl6d3ywRnJUmNyRFkf` using Claude MCP.
3. **Token extraction** — exported design tokens from Figma to `src/design/tokens.js` and `src/styles/globals.css`.
4. **Theme & Tailwind config** — built theme architecture (`src/config/themes.js`) and Tailwind config from token values.
5. **Component implementation** — built React components using Tailwind utility classes derived from design tokens.
6. **User testing** — iterated on UX with a real 3-year-old user; documented changes in `BRIEF.md`.
7. **Deployment** — production build deployed to Vercel/Netlify.

---

## Feature Breakdown

### V1 (This Release)

- Animals theme with 8 animal emojis (🐶 🐱 🐰 🐻 🦊 🐼 🐸 🐯)
- Single-player gameplay: Easy (3×3) and Hard (4×4) grids
- Adaptive difficulty suggestions after each game
- Local leaderboard — top 10 scores per difficulty (fewest moves, then fastest time)
- Custom color theme support (parent feature, accessible from Settings only)
- Dark mode toggle
- Full keyboard navigation (arrow keys, Space/Enter, Escape)
- High-contrast mode, reduced-motion support, ARIA labels on all cards

### V2 (Planned)

- Additional themes: Space 🚀, Underwater 🐙, Seasonal
- Custom emoji picker (player selects their own card set)
- Multiplayer turn-based mode (2 players, same device)
- Global leaderboard (backend required)
- Community themes (share and download)

---

## Testing & Real-World Feedback

Twinzy was tested extensively with a 3-year-old user during development.
UI/UX decisions reflect real toddler behavior and preferences, from card size
to animation speed to information hierarchy.

---

## Live Demo

[Live link coming soon]

---

## License

MIT

---

Built with care for toddlers and designed-to-code workflows.
Questions? Check the design notes in `BRIEF.md` and `DESIGN_DECISIONS.md`.
