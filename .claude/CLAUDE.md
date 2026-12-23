## Stack
- **Runtime:** Vite 8 (not Next.js — no App Router, no server components, no API routes)
- **UI:** React 19, functional components only, `.jsx`/`.js` (no TypeScript)
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite` plugin) + CSS custom properties
- **Animation:** Framer Motion 12
- **State:** Zustand 5 (two stores: `gameStore`, `navigationStore`)
- **Backend:** none. Stickers and settings are stored in localStorage.
- **Analytics:** Vercel Speed Insights (`<SpeedInsights />` in App.jsx)
- **Offline / install:** `public/manifest.webmanifest`, icons in `public/`, and a service worker `public/sw.js` registered in `src/main.jsx` (production builds only)
- **Tests:** two Playwright test files, `tests/smoke.test.mjs` and `tests/offline.test.mjs`, run with `npm test` (Node's test runner, no extra dependencies; set `CHROMIUM_PATH` to use an existing Chromium). No unit suite.
- **Component explorer:** Storybook 10 (`@storybook/react-vite`)

## Commands
```bash
npm run dev       # Dev server at http://localhost:5173
npm run build     # Production build → dist/
npm run preview   # Serve dist/ locally
npm run storybook # Component library at http://localhost:6006
npm test          # Smoke tests: Cub game to the win screen, sticker book, offline play (builds to node_modules/.cache)
```

## Architecture Constraints
- All logic is strictly **client-side**. No backend routes, no server functions.
- **No routing library.** Navigation is a custom Zustand store (`src/store/navigationStore.js`). Use `navigate(screen, params)`, `navigateFresh(screen)` (clears history), `goBack()`. Screen map lives in `App.jsx` as `SCREENS`.
- Reuse components from `src/components/ui/` before building new primitives. Build new primitives in that folder if one is genuinely missing.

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
- **`gameStore`** (`src/store/gameStore.js`): persisted to localStorage under key `twinzy-data`. Contains game state machine (`idle | playing | paused | won`), grid, matched pairs, moves, timer, theme, settings (`soundEnabled`, `voiceEnabled`, `showStats`, `breakAfter`, `vibration`, `animations`, `darkMode`, `defaultDifficulty`), `gamesStarted`, session-only `sessionGames`, the sticker book (`stickers`, `totalWins`, `currentSceneId`, session-only `lastWin`), and last-20-games performance history for adaptive difficulty. Save version is 3; version 2 leaderboards are dropped on migrate.
- **`navigationStore`** (`src/store/navigationStore.js`): current screen + history stack.

## Game Architecture
- **Difficulty → grid:** tiny = 2×3 (3 pairs, the first level), easy = 3×4 (6), hard = 4×4 (8), hardest = 4×6 (12). Defined once in `DIFFICULTY_LEVELS` in `src/utils/gameLogic.js`.
- **Layout:** `App.jsx` renders screens inside `.app-frame` (full screen on phones, framed on wide screens). Screens use `min-h-full` / `h-full`, never `min-h-screen` or `100dvh`.
- **Card data:** `{ id: '0-a', face: 'dog', pairId: 0 }`, where `face` is an id in `src/components/ui/cardArt.jsx` (SVG illustration plus spoken name) — pairs share the same `pairId`.
- **Match flow:** `flipCard(index)` → if 2 flipped, `checkMatch()` (pairId equality) → match: add to `matched`; mismatch: gentle wobble + reset after 800ms.
- **Stickers:** every win adds one sticker `{ uid, face, gold, scene, x, y, scale, rot }` (`scene` is null while in the tray; `x`, `y` are 0–1 across the page). `pickSticker` in `src/utils/stickers.js` prefers an unowned picture from the game just played. Scenes open by `totalWins` (`SCENES` in the same file). There is no leaderboard.
- **Sticker book dragging:** `StickerBookScreen` tracks pointer events itself (mouse, touch, pen). Tray stickers use `touch-action: pan-x` so a sideways swipe scrolls the tray and an up or down pull lifts a sticker. Placed stickers also move with arrow keys. Tapping one selects it and shows a toolbar (bigger, smaller, turn, put back); a second finger pinches to resize and twists to turn. Stickers carry `scale` (0.5–2, default 1) and `rot` (degrees, `null` = their own small tilt); returning one to the tray resets both.
- **MatchBurst** fires per matched pair, not at win. Win celebration is the WinScreen + ParticleCanvas.
- **Offline:** `offlineSupport()` in `vite.config.js` runs after every build and writes the file list and a version hash into `dist/sw.js`. Everything in `dist/` (scripts, styles, icons, all voice clips) is saved on install, except `og.png`. The worker serves saved copies first, pages network-first, and Google Fonts stale-while-revalidate. New files in `public/` are picked up automatically. The dev server never registers the worker.
- **Audio:** sound effects use the Web Audio API synthesizer, no effect files. `src/utils/audioManager.js`.
- **Voice:** recorded clips in `public/voice/` (Kokoro `af_heart`), with browser speech synthesis as fallback, in `src/utils/voice.js`. A new line or card needs a clip: run `scripts/generate-voice.py`. Always check `voiceOn(settings)`; it follows `soundEnabled` and `voiceEnabled`.

## Themes
- Defined in `src/config/themes.js`. Each theme: `id`, `name`, `icon`, `cards[]` (illustration ids), `particleColors`.
- Available themes: `animals` (default), `food` and `vehicles`, all illustrated. Each needs at least 12 cards. A new theme also needs its card art in `cardArt.jsx`, an entry in `themes.js`, and voice clips from `scripts/generate-voice.py` (which only makes clips that are missing).

## Design System
- Figma file key: `xwxXbl6d3ywRnJUmNyRFkf` (Matching Game — Design System)
- **Color brand:** Forest green (#34A36A) primary, warm linen (#FBF6EF) background, coral (#E07060) error-only, amber (#F5D840) celebration.
- **Font:** Fredoka One for all UI text (preloaded via Google Fonts). System sans-serif for uppercase label annotations only.
- **Storybook stories:** `src/stories/foundations/` (Colors, Typography, Elevation) and `src/stories/components/` (Card, UIKit).
- Portfolio-facing writing (README, `docs/CASE_STUDY.md`, design and gameplay docs) is plain, grounded, first-person language using standard case study headings.
- Docs: `BRIEF.md`, `DESIGN_DECISIONS.md`, `GAMEPLAY.md`, `UX_BACKLOG.md` in project root.

## Shared Component Library (`src/components/ui/`)
- `CTAButton` — 3D-extruded primary action button (Play!, Play Again!, etc.)
- `SecondaryButton` — sand-fill ghost button
- `IconButton` — square icon button (back arrow, sticker book, settings)
- `HUDPill` — stat chip used in game board header (Moves, Time)
- `SegmentedControl` — difficulty/tab selector
- `Sticker` — die-cut sticker showing a card picture; `sceneArt.jsx` holds the sticker-book backdrops
- `Toggle` — custom toggle for Settings rows
- `ScreenShell` — common screen layout (header + scrollable content)
- `HoldButton` — press-and-hold grown-ups button (Settings, Restart, Home)
- `PairStars` — one star per pair, progress indicator
- `MiniCard` / `CardFan` — small decorative cards

All `ui/` components are **prop-only** (no Zustand). Screens are the Zustand-connected layer.

## Vercel
- Project: `twinzy-matching` (hobby plan). Linked via `.vercel/project.json`.
- Feature flag: `VITE_DARK_MODE_ENABLED`.
