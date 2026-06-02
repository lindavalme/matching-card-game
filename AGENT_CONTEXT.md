# Agent Context: Twinzy / Matching Card Game

This file gives Serah / Hermes enough project context to handle casual change requests from Linda or Eddy without hunting blindly through the repo. It is intentionally practical, not precious.

## Canonical Working Repo

Use this local clone as the canonical working copy:

```bash
/home/ubuntu/workspace/matching-card-game
```

GitHub remote:

```bash
https://github.com/lindavalme/matching-card-game.git
```

## Product Summary

Twinzy is a toddler-focused matching card game built with React, Vite, Tailwind CSS v4 tokens, Zustand, Framer Motion, Storybook, and Supabase image storage.

Product vibe:

- Warm, physical, toylike, and toddler-first.
- Large tap targets and minimal reading burden.
- Joy-first UX, but not chaotic.
- Token-driven visual system using `src/styles/globals.css` as the source of truth.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS v4 plus CSS custom properties
- Zustand for app/game state
- Framer Motion for animations
- Storybook 10 for component documentation
- Supabase for photo theme image storage

## Common Commands

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Storybook:

```bash
npm run storybook
```

E2E tests, if Playwright is installed/configured:

```bash
npx playwright test
```

Note: this server may be memory-constrained. If `npm install` is killed by the OS, check memory and swap before retrying.

## Project Map

### App entry / shell

- `src/main.jsx` — React entrypoint.
- `src/App.jsx` — app-level shell/routing composition.

### Screens

Likely targets for casual UI/copy requests:

- `src/screens/SplashScreen.jsx` — splash/loading/intro screen.
- `src/screens/HomeScreen.jsx` — main home screen, title, difficulty selector, primary start action.
- `src/screens/ThemeSelectorScreen.jsx` — theme selection screen.
- `src/screens/WinScreen.jsx` — end-of-game celebration/results screen.
- `src/screens/LeaderboardScreen.jsx` — scores and leaderboard.
- `src/screens/SettingsScreen.jsx` — settings UI.
- `src/screens/ColorPickerScreen.jsx` — custom color picker behind feature flag.

### Shared components

- `src/components/Card.jsx` — visual card, 3D feel, flip/matched/mismatch states.
- `src/components/GameBoard.jsx` — card grid and gameplay connector.
- `src/components/PauseOverlay.jsx` — pause overlay UI.
- `src/components/MatchBurst.jsx` — match confetti/burst effect.
- `src/components/ParticleCanvas.jsx` — win/celebration particles.

### Shared UI primitives

- `src/components/ui/CTAButton.jsx` — primary button.
- `src/components/ui/SecondaryButton.jsx` — secondary button.
- `src/components/ui/IconButton.jsx` — square icon buttons like back, trophy, settings.
- `src/components/ui/HUDPill.jsx` — stats chips such as moves/time.
- `src/components/ui/HighScoreBadge.jsx` — high score display.
- `src/components/ui/SegmentedControl.jsx` — segmented selectors.
- `src/components/ui/Toggle.jsx` — toggle control.
- `src/components/ui/ScreenShell.jsx` — common screen layout shell.

### State and navigation

- `src/store/gameStore.js` — Zustand game state, settings, leaderboard, difficulty, selected theme.
- `src/store/navigationStore.js` — screen navigation/routing state.

### Themes and images

- `src/config/themes.js` — theme definitions, card sets, theme labels, particle colors.
- `src/hooks/useDynamicThemeCards.js` — Supabase image loading/caching for photo themes.
- `src/hooks/useImagePreloader.js` — image preloading.
- `src/lib/supabaseClient.js` — Supabase client setup.

### Game logic and helpers

- `src/utils/gameLogic.js` — matching game mechanics.
- `src/utils/adaptiveDifficulty.js` — difficulty suggestions based on performance.
- `src/utils/audioManager.js` — sound effects.
- `src/utils/hapticManager.js` — haptics.
- `src/utils/scoreUtils.js` — scoring/leaderboard helpers.
- `src/utils/flags.js` — feature flags.

### Design system and docs

- `src/styles/globals.css` — design tokens, theme variables, Tailwind v4 token mapping.
- `DESIGN_DECISIONS.md` — design rationale.
- `GAMEPLAY.md` — gameplay rules and expectations.
- `UX_BACKLOG.md` — UX backlog.
- `BRIEF.md` — project/product brief.
- `src/stories/` — Storybook foundations and component stories.

## Casual Request Translation Guide

Use these as first-pass lookup hints.

| If Linda says... | Start by checking... |
|---|---|
| "home screen" | `src/screens/HomeScreen.jsx` |
| "first screen" | Ask whether she means Splash or Home unless obvious from context. |
| "splash screen" | `src/screens/SplashScreen.jsx` |
| "start button" | `HomeScreen.jsx`, then `CTAButton.jsx` if styling is shared. |
| "settings gear" | `HomeScreen.jsx`, `SettingsScreen.jsx`, `IconButton.jsx` |
| "trophy" or "leaderboard button" | `HomeScreen.jsx`, `LeaderboardScreen.jsx`, `IconButton.jsx` |
| "win screen" or "celebration" | `WinScreen.jsx`, `ParticleCanvas.jsx`, `MatchBurst.jsx` |
| "cards" | `Card.jsx`, `GameBoard.jsx`, `themes.js`, `globals.css` |
| "card colors" | `globals.css`, then `Card.jsx` if state-specific. |
| "buttons" | `CTAButton.jsx`, `SecondaryButton.jsx`, `IconButton.jsx`, `globals.css` |
| "difficulty" | `HomeScreen.jsx`, `gameStore.js`, `adaptiveDifficulty.js`, `GAMEPLAY.md` |
| "Baby/Mama/Papa" labels | `HomeScreen.jsx`, `gameStore.js`, `GAMEPLAY.md` |
| "theme picker" | `ThemeSelectorScreen.jsx`, `themes.js` |
| "family cards" | `themes.js`, `useDynamicThemeCards.js`, Supabase image path/config. |
| "dark mode" | `SettingsScreen.jsx`, `gameStore.js`, `globals.css` |
| "font" or "type" | `globals.css`, maybe README/design docs. |
| "make it cuter" | Clarify desired direction before changing code. |
| "make it more polished" | Clarify scope: spacing, typography, animation, colors, or flow. |

## When to Ask a Clarifying Question

Ask before editing when the request is ambiguous, broad, or could affect multiple files/screens.

Examples that need clarification:

- "Make the first screen prettier."
- "Change the green."
- "Make it cuter."
- "Fix the family cards."
- "Make the app feel more polished."
- "Change the title everywhere."
- "Update the theme screen" without saying what should change.

Good clarifying question pattern:

> Quick check before I touch code: when you say "first screen," do you mean the splash screen or the home screen?

## When to Act Immediately

If the request names a specific screen, component, exact copy, or clearly visible element, make the change without over-asking.

Examples:

- "Change the Home title from Twinzy to My Twinzy."
- "Change the Start button to say Play."
- "Make the settings gear bigger."
- "Hide the locked Space theme."
- "Change Baby Bear to Little Bear."

## Commit / Push Protocol

For requested commit-and-push changes:

1. Work from the requested branch, or ask if the branch is unclear.
2. Check `git status --short --branch` before editing.
3. Make the smallest reasonable change.
4. Run an appropriate verification step when practical:
   - UI/code changes: usually `npm run build`.
   - Docs-only changes: no build required unless requested.
5. Commit with a clear conventional-style message.
6. Push to origin.
7. Report back with:
   - Branch changed.
   - Commit hash.
   - Commit message.
   - Verification performed.
   - Any failures encountered.

## Merge Safety Rule

Never perform a merge casually.

If Linda or Eddy asks for a merge:

1. Verify source branch.
2. Verify target branch.
3. Summarize what will be merged.
4. Get explicit authorization before executing the merge.

This applies to GitHub PR merges, local branch merges, squash merges, rebase merges, and anything that would combine branches or alter main history.

## Known Environment Notes

- GitHub CLI is authenticated as Linda's GitHub account for default `gh` usage.
- The default canonical clone is `/home/ubuntu/workspace/matching-card-game`.
- There may be another clone under `/home/ubuntu/repos/matching-card-game`; do not use it unless explicitly directed.
- The machine may be memory-constrained. If npm operations fail with a kill/OOM symptom, inspect memory before retrying.

## Tone for Telegram Requests

Linda may ask casually. Respond plainly and warmly:

- Confirm what changed.
- Say where it changed.
- Include branch and commit message when committed.
- Mention failures honestly.
- Ask one short clarifying question if needed.

Keep it useful first. Cute second. No dramatic engineering novel unless the situation actually needs one.
