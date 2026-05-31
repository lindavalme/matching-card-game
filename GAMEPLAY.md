# Twinzy — Gameplay Overview

*Living document. Update as mechanics evolve.*

---

## What Is Twinzy?

Twinzy is a single-player memory card game. Cards are placed face-down in a grid. On each turn, the player flips two cards. If they match, the pair is locked face-up. If they don't, both cards flip back face-down. The goal is to find all pairs in as few moves as possible.

---

## Difficulty Levels

| Level | Name | Grid | Pairs | Stats Shown |
|---|---|---|---|---|
| Easy | Baby 🐻 | 3×4 (12 cards) | 6 | Moves + Timer |
| Hard | Mama 🐻 | 4×4 (16 cards) | 8 | Moves + Timer |
| Hardest | Papa 🐻 | 4×6 (24 cards) | 12 | Moves + Timer |

### Choosing Difficulty
Difficulty is selected on the Home Screen before each game via a segmented control with visual dot-grid previews. The selected difficulty persists across sessions.

---

## How a Turn Works

1. Tap (or press Space/Enter) on any face-down card — it flips to reveal its emoji.
2. Tap a second card.
   - **Match:** Both cards lock in place with a green-tinted background + ✓ badge. A particle burst fires and a match sound plays.
   - **Mismatch:** Both cards display a coral tint + ✕ badge, shake briefly (±12px, 3 cycles) then flip back face-down.
3. Each flip attempt — win or lose — counts as 1 move.

---

## Progress Indicators

All difficulty modes show the same two HUD pills in the header:
- **MOVES** — total flip attempts
- **TIME** — elapsed seconds (format: `M:SS`)

The timer starts the moment the game begins and pauses with Escape.

---

## Timer

- **Starts** when the game begins (grid appears after tapping Play).
- **Pauses** when the player presses Escape or taps the pause button; resumes when resumed.
- **Stops** automatically when the last pair is matched.
- **Resets** to 0 when a new game begins.

The final elapsed time is saved to the Leaderboard.

---

## Leaderboard

- Top 10 entries stored per difficulty level (Baby / Mama / Papa), persisted in localStorage.
- Sort order: **fewest moves first**, fastest time as tiebreaker. No composite score.
- **Top 3** displayed as podium-style cards with gold/silver/bronze medal colors.
- **Entries 4–10** displayed as a compact list below the podium.
- Empty state shows a large 🏆, "No scores yet", and a "Play Now" CTA.
- Accessible via the 🏆 icon button on the Home Screen.

---

## Adaptive Difficulty

After every completed game, Twinzy reviews the last 3 sessions for that difficulty level and may suggest a change.

**Triggers:**
- **Suggest harder** (Easy or Hard): accuracy > 85% AND average time per match < 8 seconds across the last 3 games
- **Suggest easier** (Hard or Hardest): accuracy < 50% across the last 3 games
- **No suggestion**: fewer than 3 sessions recorded, or performance is in the middle range

**Accuracy** = matched pairs ÷ total flip attempts (how often the second card was the right one).
**Avg time per match** = total session time ÷ pairs found.

Suggestions appear only on the Win Screen, never during play, and are never forced — the player always chooses.

---

## Win Screen

Triggered when all pairs are matched.

**Layout:**
1. **Green hero zone** — "You Win!" + "Amazing job!" animate in; star illustration bridges the two zones.
2. **Warm neutral zone** — New High Score badge (if applicable), TIME and MOVES stats, action buttons.

**Win Screen actions:**
- **Play Again! 🎉** — starts a new game at the same difficulty immediately
- **Scores 🏆** — navigates to Leaderboard
- **Home 🏠** — navigates to Home Screen

---

## Settings

Accessible via ⚙️ icon button (Home Screen, top right).

| Section | Controls |
|---|---|
| Gameplay | Sound effects toggle, Vibration toggle |
| Appearance | Dark mode toggle, Animations toggle |
| Data | Reset scores (destructive) |

All settings persist across sessions via localStorage.

---

## Keyboard Navigation

| Key | Action |
|---|---|
| Arrow keys | Move focus between cards |
| Space / Enter | Flip focused card |
| Escape | Pause / unpause game |

Focus wraps around grid edges. All cards have `aria-label` descriptions for screen readers (e.g. `"Card 3: Dog emoji"` / `"Card 3: Dog emoji, matched"`).

---

## Themes

| Theme | Cards | Source |
|---|---|---|
| Animals (default in selector) | 🐶 🐱 🐰 🐻 🦊 🐼 🐸 🐯 🦁 🐵 🐘 🦒 | Emoji |
| Food | 🍕 🍔 🍟 🍦 🍩 🍪 🌮 🍎 (+ 16 more) | Emoji |
| Our Family | Photos | Supabase |
| NaNaBooBoo | Photos | Supabase |
| Space | Locked placeholder | — |

The default active theme is **Our Family**. Theme selection is accessible from the Home Screen ("Change theme" button) and via the Theme Selector screen.

Image themes preload via `useDynamicThemeCards` before the game starts.

---

## Sound Effects

| Event | Sound |
|---|---|
| Card flip | Short 420 Hz tone |
| Match | Three-note ascending chord (C5–E5–G5) |
| Mismatch | Short descending tone (320 → 180 Hz) |
| Win | Four-note ascending arpeggio |

Sound uses the Web Audio API (no external library). Controlled by the Sound effects toggle in Settings (on/off only — no volume slider).

---

## Pause Overlay

Accessible via the ⏸ icon button in the game board header, or the Escape key.

- **Resume** — continues the game; timer resumes.
- **Quit to Home** — resets the game and navigates to Home.
- **Force Win** (hold 1.5 seconds) — parent utility that immediately ends the game as a win.
