# Pairzy — Gameplay Overview

*Living document. Update as mechanics evolve.*

---

## What Is Pairzy?

Pairzy is a single-player memory card game. Cards are placed face-down in a grid. On each turn, the player flips two cards. If they match, the pair is locked face-up. If they don't, both cards flip back face-down. The goal is to find all pairs in as few moves as possible.

---

## Difficulty Levels

| Level | Name | Grid | Pairs | Stats Shown |
|---|---|---|---|---|
| Easy | Baby Bear 🐻 | 3×4 (12 cards) | 6 | Star progress only |
| Hard | Mama Bear 🐻 | 4×4 (16 cards) | 8 | Moves + Timer |
| Hardest | Papa Bear 🐻 | 4×6 (24 cards) | 12 | Moves + Timer |

### Choosing Difficulty
Difficulty is selected on the Home Screen before each game via visual grid previews. The last-used difficulty is saved and pre-selected on the next visit.

---

## How a Turn Works

1. Tap (or press Space/Enter) on any face-down card — it flips to reveal its emoji.
2. Tap a second card.
   - **Match:** Both cards lock in place with a mint background + ✓ badge. A particle burst fires and a match sound plays.
   - **Mismatch:** Both cards shake briefly (±8px, 3 cycles) then flip back face-down.
3. Each flip attempt — win or lose — counts as 1 move.

---

## Progress Indicators

### Easy Mode (Baby Bear)
No moves or timer shown. Instead, a 3-star progress indicator (★★★) fills at the top:
- 1st star: 2 pairs matched
- 2nd star: 4 pairs matched
- 3rd star: all 6 pairs matched (game complete)

### Hard and Hardest Modes (Mama Bear / Papa Bear)
A persistent stats bar shows:
- Moves counter
- Elapsed time (starts when grid appears, pauses with Escape, stops on win)

---

## Timer

The timer counts whole seconds and is stored as an integer in game state.

- **Starts** the moment the grid appears (when the player taps "Let's Go!" on the Tap-to-Start screen) — not on the first card flip.
- **Pauses** when the player presses Escape; resumes when Escape is pressed again. Paused time is excluded from the total.
- **Stops** automatically when the last pair is matched.
- **Resets** to 0 when a new game begins.

The final elapsed time is used in the score formula and saved to the Leaderboard. The timer is only visible during Hard and Hardest modes — Easy mode (Baby Bear) shows the star progress indicator instead.

---

## Scoring

Score is calculated at game end:

```
score = max(0, 1000 − (moves × 10) − seconds)
```

| Factor | Effect |
|---|---|
| Each move | −10 points |
| Each second elapsed | −1 point |
| Minimum possible | 0 (can't go negative) |

**Practical examples:**
- Baby Bear in 6 moves / 30s: `1000 − 60 − 30 = 910`
- Mama Bear in 10 moves / 60s: `1000 − 100 − 60 = 840`
- Papa Bear in 15 moves / 90s: `1000 − 150 − 90 = 760`

Score only surfaces on the Win Screen and Leaderboard — it's never shown during play to keep focus on the game itself.

---

## Leaderboard

- Top 10 scores stored per difficulty level (Baby Bear / Mama Bear / Papa Bear), persisted in localStorage.
- Sort order: **fewest moves first**, fastest time as tiebreaker.
- The current session's row is highlighted with a coral accent bar.
- Empty state shows a large 🏆 and a "Play Now" prompt.
- Accessible via the 🏆 icon on the Home Screen (parent zone, small).

---

## Adaptive Difficulty

After every completed game, Pairzy reviews the last 3 sessions for that difficulty level and may suggest a change.

**Triggers:**
- **Suggest harder** (Easy or Hard): accuracy > 85% AND average time per match < 8 seconds across the last 3 games
- **Suggest easier** (Hard or Hardest): accuracy < 50% across the last 3 games
- **No suggestion**: fewer than 3 sessions recorded for that difficulty, or performance is in the middle range

**Accuracy** = matched pairs ÷ total flip attempts (how often the second card was the right one).
**Avg time per match** = total session time ÷ pairs found.

Suggestions appear only on the Win Screen, never during play, and are never forced — the player always chooses.

---

## Win Screen

Triggered when all pairs are matched. Sequence:
1. Particle confetti burst fires immediately.
2. "You Win!" headline and emoji cluster animate in.
3. After 3 seconds, stat cards (Time / Moves / Score) fade in.
4. If the score places in the top 10 for that difficulty, a "New High Score! ⭐" pill appears.
5. Adaptive difficulty suggestion appears if triggered (see above).

**Win Screen actions:**
- **Play Again 🎉** — returns to Tap-to-Start with same difficulty
- **View Scores** — navigates to Leaderboard
- **Change Theme** — navigates to Theme Selector

---

## Settings

Accessible via ⚙️ icon (Home Screen, top corner — parent zone).

| Section | Controls |
|---|---|
| Gameplay | Default difficulty selector |
| Audio | Volume slider (0–100%) |
| Display | Dark mode toggle, animations toggle, Custom Theme Colors |
| Danger | Reset Leaderboard |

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

**Animals (default):** 🐶 🐱 🐰 🐻 🦊 🐼 🐸 🐯

**Custom Color Theme:** Accessible from Settings → Custom Theme Colors 🎨. Player picks a primary and secondary hex color; the full palette auto-generates from those two values. Card emoji set remains Animals.

Additional themes (Space, Underwater, etc.) are planned for V2.

---

## Sound Effects

| Event | Sound |
|---|---|
| Card flip | Short 420 Hz tone |
| Match | Three-note ascending chord (C5–E5–G5) |
| Mismatch | Short descending tone (320 → 180 Hz) |
| Win | Four-note ascending arpeggio |

Sound uses the Web Audio API (no external library). Volume is adjustable in Settings; can be muted by setting volume to 0. Respects device mute.
