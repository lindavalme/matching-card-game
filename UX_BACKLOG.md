# Twinzy — UX Backlog

Last reviewed: 2026-05-31. Each item is tagged by **type** and **relevance** (High / Medium / Low).

Types: `Bug` · `Layout` · `Visual` · `UX Flow` · `Feature` · `Copy`

Resolved items are marked ✅ with a note on what was done.

---

## High Relevance

| # | Item | Screen | Type |
|---|------|---------|------|
| 1 | **Emoji too small on card face** — the revealed emoji is `text-3xl` (~30px) inside an up-to-126px card. Toddlers need it to fill most of the card face. | Game Board | Layout |
| 3 | **No Restart option in Pause overlay** — the only exits are Resume or quit all the way Home. Parents frequently need a one-tap restart mid-game. | Pause Overlay | Feature |

✅ **2 — Dark Mode toggle does nothing** — Resolved. Dark mode now applies `[data-theme="dark"]` attribute on `<html>` with a full set of warm-dark semantic overrides. OS dark mode is also respected as a fallback.

---

## Medium Relevance

| # | Item | Screen | Type |
|---|------|---------|------|
| 6 | **No difficulty description on tiles** — first-time players can't tell what Baby vs Papa means. A one-line hint ("12 cards · easy") would help. | Home | Feature |
| 9 | **No pairs-found counter for Mama/Papa** — shows moves + timer but no "4 / 8 pairs found" indicator. | Game Board | Feature |
| 12 | **Leaderboard tab labels tight with three tabs** — "Baby 🐻 / Mama 🐻 / Papa 🐻" on a 375px phone may feel cramped with the segmented control layout. | Leaderboard | Layout |
| 20 | **No date on leaderboard scores** — impossible to tell whether a high score was set today or months ago. | Leaderboard | Feature |
| 22 | **No per-difficulty leaderboard reset** — only "Reset All" exists; a parent may want to clear one difficulty without wiping others. | Settings | Feature |

✅ **4 — Dead vertical space on Home** — Resolved. New Home layout is content-centered with proper spacing: top bar → level selector → CTA → change theme. No empty cream.

✅ **5 — Parent bar icons are near-invisible** — Resolved. Trophy and settings now use `IconButton` with a visible white background, warm border, and 48px size.

✅ **8 — Card back face is plain** — Resolved. Card back now has a white dot pattern + shine strip overlay on the green face.

✅ **10 — 3-second win-screen stat delay** — Resolved. Stats and CTAs appear without an artificial delay; they animate in with staggered motion right after the hero text.

✅ **11 — "Play Again" routes through Tap-to-Start** — Resolved. Play Again navigates directly to a new game (`navigateFresh('game')`). There is no Tap-to-Start screen.

✅ **13 — Volume slider with no mute toggle** — Resolved. Volume slider replaced by a Sound Effects on/off toggle. One tap to silence.

✅ **15 — Two separate paths to theme customization** — Resolved. Custom colors removed from Settings (behind feature flag). "Change theme" on Home is the only path to themes.

---

## Low Relevance

| # | Item | Screen | Type |
|---|------|---------|------|
| 19 | **No progress shown in Pause overlay** — a parent who pauses mid-game cannot see how far along the child was without resuming. | Pause Overlay | Feature |

✅ **14 — Blue saturation everywhere** — Resolved. Redesign replaced indigo with a monotonal green palette. Card backs, buttons, selection states, and toggle-on states now use distinct green shades that don't compete visually.

✅ **16 — Difficulty tiles feel hollow** — Resolved. Difficulty selection is now a segmented control with dot-grid previews. No hollow tiles.

✅ **17 — ALL CAPS difficulty label feels formal** — Resolved. "CHOOSE YOUR LEVEL" uses the small label style (system-ui, 11px, tracked) which reads correctly as a section label, not a headline.

✅ **18 — Header imbalance in Baby Bear mode** — Resolved. All difficulties now show the same two HUD pills (MOVES + TIME) in the header. The star bar has been removed.

✅ **21 — "More coming soon" placeholder uses 🚀** — Resolved (and intentional). Space theme placeholder correctly uses 🚀 and the theme is now actually named "Space."
