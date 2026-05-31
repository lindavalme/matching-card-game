## Stack
- **Runtime:** Vite 8 (not Next.js — no App Router, no server components, no API routes)
- **UI:** React 19, functional components only, `.jsx`/`.js` (no TypeScript)
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite` plugin) + CSS custom properties
- **Animation:** Framer Motion 12
- **State:** Zustand 5 (two stores: `gameStore`, `navigationStore`)
- **Backend:** Supabase JS client (storage only, public read — no auth, no DB queries)
- **Analytics:** Vercel Speed Insights (`<SpeedInsights />` in App.jsx)
- **E2E Tests:** Playwright (no Jest/Vitest — there is no unit test suite)
- **Component explorer:** Storybook 10 (`@storybook/react-vite`)

## Commands
```bash
npm run dev       # Dev server at http://localhost:5173
npm run build     # Production build → dist/
npm run preview   # Serve dist/ locally
npm run storybook # Component library at http://localhost:6006
```

## Architecture Constraints
- All logic is strictly **client-side**. No backend routes, no server functions.
- **No routing library.** Navigation is a custom Zustand store (`src/store/navigationStore.js`). Use `navigate(screen, params)`, `navigateFresh(screen)` (clears history), `goBack()`. Screen map lives in `App.jsx` as `SCREENS`.
- Reuse components from `src/components/ui/` before building new primitives. Build new primitives in that folder if one is genuinely missing.

## Backend: Supabase Storage
- **URL:** `https://yowhigeaycnkvcqsuhxu.supabase.co`
- **Anon Key:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlvd2hpZ2VheWNua3ZjcXN1aHh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwNjQzODgsImV4cCI6MjA5NTY0MDM4OH0.dknB8a8Pa4Zuw_GierA1ndca75bKBJT3XTGnr1ns2qM`
- **Bucket:** `card-faces` (public). Folder structure: `card-faces/<theme-id>/face-01.png`
- Client singleton: `src/lib/supabaseClient.js`
- Image fetching: `src/hooks/useDynamicThemeCards.js` — lists folder, builds public URLs, caches in a module-level `Map` to avoid redundant requests.

## Code Style
- **Imports:** named for utilities (`import { checkMatch } from '../utils/gameLogic.js'`), default for components and stores (`import Card from './Card.jsx'`).
- **Styling:** Tailwind utility classes for layout/raw palette (`rounded-card`, `bg-green-500`); CSS custom properties via `style={{ color: 'var(--text-primary)' }}` for semantic/theme-aware values. Never write per-component CSS files.
- **No PropTypes.** Components are self-documenting through naming.
- **Naming:** Components PascalCase, utilities/hooks camelCase, store files camelCase, constants UPPER_SNAKE_CASE.

## CSS Rules — Critical
- **Always use `@layer base { ... }` for any `*` or element resets in `globals.css`.** Unlayered resets zero all Tailwind utilities and break the entire UI. This caused a real bug.
- **`globals.css` is the single source of truth for all design tokens.** `tokens.js` and `tailwind.config.js` have been deleted. All CSS custom properties, the `@theme {}` block, and dark mode overrides live in `globals.css`.
- Dark mode uses the `[data-theme="dark"]` attribute on `<html>` (not a `.dark` class). Applied via `document.documentElement.setAttribute('data-theme', 'dark')` in `App.jsx`.
- OS dark mode is respected as a fallback via `@media (prefers-color-scheme: dark)` in `globals.css` — only applies when no `[data-theme]` attribute is set.

## State Management
- **`gameStore`** (`src/store/gameStore.js`): persisted to localStorage under key `twinzy-data`. Contains game state machine (`idle | playing | paused | won`), grid, matched pairs, moves, timer, theme, settings (`volume`, `animations`, `darkMode`), leaderboard (top 10 per difficulty), and last-20-games performance history for adaptive difficulty.
- **`navigationStore`** (`src/store/navigationStore.js`): current screen + history stack.

## Game Architecture
- **Difficulty → grid:** easy = 3×4 (6 pairs), hard = 4×4 (8 pairs), hardest = 4×6 (12 pairs).
- **Card data:** `{ id: '0-a', emoji: '🐶', pairId: 0 }` — pairs share the same `pairId`.
- **Match flow:** `flipCard(index)` → if 2 flipped, `checkMatch()` (pairId equality) → match: add to `matched`; mismatch: shake + reset after 800ms.
- **Leaderboard sort:** moves ascending, then time ascending (`sort((a,b) => a.moves-b.moves || a.time-b.time)`).
- **MatchBurst** fires per matched pair, not at win. Win celebration is the WinScreen + ParticleCanvas.
- **Audio:** Web Audio API synthesizer only — no audio files. `src/utils/audioManager.js`.

## Themes
- Defined in `src/config/themes.js`. Each theme: `id`, `name`, emoji, `cards[]`, `particles`, `sounds`, `background`.
- Available themes: `animals` (12 emojis), `food` (24 emojis), `nanabooboo` (images), `ourfamily` (images). Default theme is `ourfamily`.
- Image themes load from Supabase via `useDynamicThemeCards`. Space theme is a locked placeholder in the UI only (not in THEMES registry).
- Custom color theme (`generateCustomTheme`) exists in code but is hidden behind the `VITE_CUSTOM_COLORS_ENABLED` feature flag and not exposed in the UI.

## Design System
- Figma file key: `xwxXbl6d3ywRnJUmNyRFkf` (Matching Game — Design System)
- **Color brand:** Forest green (#34A36A) primary, warm linen (#FBF6EF) background, coral (#E07060) error-only, amber (#F5D840) celebration.
- **Font:** Fredoka One for all UI text (preloaded via Google Fonts). System sans-serif for uppercase label annotations only.
- **Storybook stories:** `src/stories/foundations/` (Colors, Typography, Elevation) and `src/stories/components/` (Card, UIKit).
- Docs: `BRIEF.md`, `DESIGN_DECISIONS.md`, `GAMEPLAY.md`, `UX_BACKLOG.md` in project root.

## Shared Component Library (`src/components/ui/`)
- `CTAButton` — 3D-extruded primary action button (Play!, Play Again!, etc.)
- `SecondaryButton` — sand-fill ghost button
- `IconButton` — square icon button (back arrow, trophy, settings)
- `HUDPill` — stat chip used in game board header (Moves, Time)
- `SegmentedControl` — difficulty/tab selector
- `HighScoreBadge` — amber pill for new high score
- `Toggle` — custom toggle for Settings rows
- `ScreenShell` — common screen layout (header + scrollable content)

All `ui/` components are **prop-only** (no Zustand). Screens are the Zustand-connected layer.

## Vercel
- Project: `twinzy-matching` (hobby plan). Linked via `.vercel/project.json`.
- Feature flags via `VITE_CUSTOM_COLORS_ENABLED` env var.
