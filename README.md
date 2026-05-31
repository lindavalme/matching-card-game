# Twinzy

A delightful matching card game for toddlers, built to showcase an end-to-end
AI-assisted design-to-code workflow.

---

## What It Demonstrates

- **AI-assisted design-to-code workflow** — complete design system generated in Figma via Claude MCP, then extracted to CSS custom properties and a Tailwind v4 token system
- **Token-driven design system** — single source of truth in `globals.css`; dark mode, light mode, and all semantic aliases live in one file; Storybook for visual documentation
- **Custom Canvas-based particle physics engine** — gravity simulation, velocity decay, opacity fading, and burst emitters built from scratch (no library)
- **Adaptive difficulty algorithm** — tracks accuracy, speed, and error streaks across the last 3 sessions and suggests difficulty adjustments non-intrusively
- **Composable, scalable theme architecture** — Animals, Food, Our Family, and NaNaBooBoo themes; architecture supports infinite expansion
- **Toddler-focused UX design** — accessibility-first, joy-first: large tap targets, physical card depth, Fredoka One throughout, visual difficulty tiers ("Baby Bear / Papa Bear")
- **Real-world user testing and iteration** — UI decisions validated against a 3-year-old test user

---

## Tech Stack

| Layer | Library |
|---|---|
| UI Framework | React 19 (Vite 8) |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Component Explorer | Storybook 10 |
| State Management | Zustand 5 |
| Animations | Framer Motion 12 |
| Sound Effects | Web Audio API |
| Particle System | Canvas API (custom engine) |
| Backend | Supabase (image storage only) |

---

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev       # App at http://localhost:5173
npm run storybook # Component library at http://localhost:6006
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
├── components/
│   ├── ui/                   # Shared primitive components
│   │   ├── CTAButton.jsx     # 3D-extruded primary button
│   │   ├── IconButton.jsx    # Square icon button (back, trophy, settings)
│   │   ├── SecondaryButton.jsx
│   │   ├── HUDPill.jsx       # Stat chip (Moves, Time)
│   │   ├── SegmentedControl.jsx
│   │   ├── HighScoreBadge.jsx
│   │   ├── Toggle.jsx
│   │   └── ScreenShell.jsx   # Common screen layout
│   ├── Card.jsx              # Card with 3D extrusion + flip animation
│   ├── GameBoard.jsx         # Grid layout + game logic connector
│   ├── PauseOverlay.jsx
│   ├── MatchBurst.jsx        # Per-match confetti
│   └── ParticleCanvas.jsx    # Win screen particles
├── screens/
│   ├── HomeScreen.jsx
│   ├── WinScreen.jsx
│   ├── LeaderboardScreen.jsx
│   ├── ThemeSelectorScreen.jsx
│   ├── SettingsScreen.jsx
│   ├── SplashScreen.jsx
│   └── ColorPickerScreen.jsx # Behind VITE_CUSTOM_COLORS_ENABLED flag
├── stories/
│   ├── foundations/          # Colors, Typography, Elevation stories
│   └── components/           # Card, UIKit stories
├── utils/
│   ├── gameLogic.js
│   ├── adaptiveDifficulty.js
│   ├── audioManager.js
│   └── scoreUtils.js
├── store/
│   ├── gameStore.js          # Zustand — game state, settings, leaderboard
│   └── navigationStore.js    # Zustand — screen routing
├── config/
│   └── themes.js             # Theme configs + particle colors
├── hooks/
│   ├── useDynamicThemeCards.js  # Supabase image loader with caching
│   └── useImagePreloader.js
└── styles/
    └── globals.css           # Single source of truth for all design tokens
```

---

## Design System

The design system is fully token-driven and theme-aware, with `globals.css` as the only source of truth:

- **`:root {}` block** — all CSS custom properties for the light mode (color primitives, semantic aliases, typography, radius, elevation, spacing, motion, z-index)
- **`[data-theme="dark"] {}` block** — dark mode overrides; applied via `document.documentElement.setAttribute('data-theme', 'dark')`
- **`@theme {}` block** — maps tokens to Tailwind utility classes (`bg-green-500`, `rounded-card`, `font-display`, etc.)
- **`@media (prefers-color-scheme: dark)`** — OS-level fallback when no explicit data-theme is set

**Color brand:** Forest green (#34A36A) primary, warm linen (#FBF6EF) background, coral (error only), amber (celebration only).

**Typography:** Fredoka One for all UI text. System sans-serif for uppercase label annotations only.

**Storybook:** run `npm run storybook` to browse the component library with light/dark mode toggle.

---

## Design Decisions (Summary)

- **Visual language** — warm, physical, toylike. Cards have visible 3D depth (base + face + top highlight). Buttons press down on tap. Nothing glows or gradients.
- **Color** — monotonal green palette (one family, many shades) rather than split-complementary. Coral reserved for error states only. Amber reserved for celebration only.
- **Typography** — Fredoka One only. Rounded letterforms rhyme with the rounded card shapes.
- **Card states** — four fully distinct token sets (back, face-up, matched, mismatch). Matched = green-100 fill + ✓ badge; Mismatch = coral tint + ✕ badge + shake animation.
- **Toddler-first** — visual difficulty names ("Baby / Mama / Papa"), no stats bar complexity, visual dot-grid level selector, no reading required to play.
- **Unambiguous states** — never color alone. Each card state uses border weight + fill + optional badge.
- **Adaptive difficulty** — evaluates accuracy % and match speed across the last 3 sessions. Suggestions appear on Win screen only; never forced.

See `DESIGN_DECISIONS.md` for full rationale on every decision.

---

## Themes

| Theme | Type | Cards |
|---|---|---|
| Animals | Emoji | 🐶 🐱 🐰 🐻 🦊 🐼 🐸 🐯 + 4 more |
| Food | Emoji | 🍕 🍔 🍟 🍦 🍩 🍪 🌮 + 17 more |
| Our Family | Photos | Supabase storage |
| NaNaBooBoo | Photos | Supabase storage |
| Space | Locked | Coming soon |

---

## Feature Breakdown

### V1 (Shipped)

- 4 playable themes (Animals, Food, Our Family, NaNaBooBoo); Space as locked placeholder
- Single-player: Baby (3×4), Mama (4×4), Papa (4×6) difficulty levels
- 3D card flip with dot-pattern back, face-up, matched, and mismatch states
- Adaptive difficulty suggestions after each game
- Leaderboard — top 10 per difficulty with podium top-3 display
- Dark mode toggle (warm dark theme)
- Full keyboard navigation (arrow keys, Space/Enter, Escape)
- Reduced-motion support, ARIA labels on all cards
- Storybook component library

### V2 (Planned)

- Custom color theme picker (architecture exists, behind feature flag)
- Additional themes: Space 🚀, Underwater 🐙
- Custom emoji picker
- Multiplayer turn-based mode (2 players, same device)
- Global leaderboard (backend required)

---

## Testing

```bash
npx playwright test   # E2E behavioral tests (no unit tests)
```

---

## License

MIT

---

Built with care for toddlers and designed-to-code workflows.
Design system in `DESIGN_DECISIONS.md` · Gameplay rules in `GAMEPLAY.md`
