## Stack
- **Runtime:** Vite 8 (not Next.js — no App Router, no server components, no API routes)
- **UI:** React 19, functional components only, `.jsx`/`.js` (no TypeScript)
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite` plugin) + CSS custom properties
- **Animation:** Framer Motion 12
- **State:** Zustand 5 (two stores: `gameStore`, `navigationStore`)
- **Backend:** Supabase JS client (storage only, public read — no auth, no DB queries)
- **Analytics:** Vercel Speed Insights (`<SpeedInsights />` in App.jsx)
- **E2E Tests:** Playwright (no Jest/Vitest — there is no unit test suite)

## Commands
```bash
npm run dev      # Dev server at http://localhost:5173
npm run build    # Production build → dist/
npm run preview  # Serve dist/ locally
``` 

## Architecture Constraints
- All logic is strictly **client-side**. No backend routes, no server functions.
- **No routing library.** Navigation is a custom Zustand store (`src/store/navigationStore.js`). Use `navigate(screen, params)`, `navigateFresh(screen)` (clears history), `goBack()`. Screen map lives in `App.jsx` as `SCREENS`.
- Reuse existing **Tailwind design tokens** and components — do not introduce new primitives.

## Backend: Supabase Storage
- **URL:** `https://yowhigeaycnkvcqsuhxu.supabase.co`
- **Anon Key:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlvd2hpZ2VheWNua3ZjcXN1aHh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwNjQzODgsImV4cCI6MjA5NTY0MDM4OH0.dknB8a8Pa4Zuw_GierA1ndca75bKBJT3XTGnr1ns2qM`
- **Bucket:** `card-faces` (public). Folder structure: `card-faces/<theme-id>/face-01.png`
- Client singleton: `src/lib/supabaseClient.js`
- Image fetching: `src/hooks/useDynamicThemeCards.js` — lists folder, builds public URLs, caches in a module-level `Map` to avoid redundant requests.

## Code Style
- **Imports:** named for utilities (`import { checkMatch } from '../utils/gameLogic.js'`), default for components and stores (`import Card from './Card.jsx'`).
- **Styling:** Tailwind utility classes first; CSS custom properties via `style={{ color: 'var(--color-primary)' }}` for dynamic/theme values. Never write per-component CSS files.
- **No PropTypes.** Components are self-documenting through naming.
- **Naming:** Components PascalCase, utilities/hooks camelCase, store files camelCase, constants UPPER_SNAKE_CASE.

## CSS Rules — Critical
- **Always use `@layer base { ... }` for any `*` or element resets in `globals.css`.** Unlayered resets zero all Tailwind utilities and break the entire UI. This caused a real bug.
- Dynamic theme colors are applied to `document.documentElement` in `App.jsx` via CSS custom properties. Inspect that file if theme colors aren't updating.
- Dark mode uses the `.dark` class on the root (not `prefers-color-scheme`). Controlled via `settings.darkMode` in `gameStore`.

## State Management
- **`gameStore`** (`src/store/gameStore.js`): persisted to localStorage under key `twinzy-data`. Contains game state machine (`idle | playing | paused | won`), grid, matched pairs, moves, timer, theme, settings (`volume`, `animations`, `darkMode`, `defaultDifficulty`), leaderboard (top 10 per difficulty), and last-20-games performance history for adaptive difficulty.
- **`navigationStore`** (`src/store/navigationStore.js`): current screen + history stack.

## Game Architecture
- **Difficulty → grid:** easy = 3×4 (6 pairs), hard = 4×4 (8 pairs), hardest = 4×6 (12 pairs).
- **Card data:** `{ id: '0-a', emoji: '🐶', pairId: 0 }` — pairs share the same `pairId`.
- **Match flow:** `flipCard(index)` → if 2 flipped, `checkMatch()` (pairId equality) → match: add to `matched`; mismatch: shake + reset after 800ms.
- **Leaderboard sort:** moves ascending, then time ascending (`sort((a,b) => a.moves-b.moves || a.time-b.time)`).
- **MatchBurst** fires per matched pair, not at win. Win celebration is the WinScreen + ParticleCanvas.
- **Audio:** Web Audio API synthesizer only — no audio files. `src/utils/audioManager.js`.

## Themes
- Defined in `src/config/themes.js`. Each theme: `id`, `name`, emoji pool, `cards[]`, `colors`, `particles`, `sounds`, `background`.
- Emoji themes: `animalsTheme` (12 emojis), Yummy Food (24 emojis), others.
- Image themes: `nanabooboo`, `ourFamilyTheme` — load from Supabase via `useDynamicThemeCards`. Default theme is `ourfamily`.
- Design tokens: `src/design/tokens.js` (color scales, type, spacing). Tailwind config extends these.

## Design System
- Figma file key: `xwxXbl6d3ywRnJUmNyRFkf` (Matching Game — Design System)
- Color brand: Coral (#F96B3F) primary, Indigo (#3D4FE0) secondary/card-back, Lemon (#FFD53E) accent, Mint (#22D9A0) success.
- Fonts (preloaded via Google Fonts): Baloo 2 (display/headings), DM Sans (body), Space Mono (scores/timers).
- Docs: `BRIEF.md`, `DESIGN_DECISIONS.md`, `GAMEPLAY.md`, `UX_BACKLOG.md` in project root.

## Vercel
- Project: `twinzy-matching` (hobby plan). Linked via `.vercel/project.json`.
- Feature flags via `VITE_CUSTOM_COLORS_ENABLED` env var.