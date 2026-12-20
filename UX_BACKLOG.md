# Twinzy — UX Backlog

Last reviewed: 2026-12-20. Each item is tagged by **type** and **relevance** (High / Medium / Low).

Types: `Bug` · `Layout` · `Visual` · `UX Flow` · `Feature` · `Copy` · `Quality`

Board sizes are Cub (3 pairs), Baby Bear (6), Mama Bear (8) and Papa Bear (12). In code they are `tiny`, `easy`, `hard` and `hardest`.

Resolved items are marked ✅ with a note on what was done. Item numbers are kept so older notes still match.

---

## Open

| # | Item | Screen | Type | Relevance |
|---|------|--------|------|-----------|
| 22 | **No per-size leaderboard reset** — only "Reset scores" exists and it clears every size. A parent may want to clear one size without wiping the others. | Settings | Feature | Medium |
| 26 | **Not installable or offline** — no web manifest or service worker, so it can't be added to a phone's home screen or played offline. | Whole app | Feature | Low |

---

## Resolved

✅ **25 — Only two themes** — Resolved. Added a Vehicles theme with 12 illustrated cards (car, bus, train, plane, boat, bike, truck, helicopter, rocket, tractor, balloon, digger). Its spoken names use the browser voice until the clips are generated with `scripts/generate-voice.py`. The theme picker now shows each theme's six sample cards in one row so three themes fit on a small phone.

✅ **23 — No automated tests** — Resolved. `npm test` runs a Playwright smoke test (`tests/smoke.test.mjs`): Home shows four sizes, a Cub game is played to the win screen, and the saved score appears on the leaderboard after a reload.

✅ **24 — `package-lock.json` out of sync** — Resolved. Lockfile regenerated; `npm ci` installs cleanly.

✅ **1 — Emoji too small on card face** — Resolved (no longer applies). Cards now show flat SVG illustrations that fill the card face, not emoji.

✅ **2 — Dark Mode toggle does nothing** — Resolved. Dark mode applies a `[data-theme="dark"]` attribute on `<html>` with warm-dark semantic overrides. OS dark mode is respected as a fallback.

✅ **3 — No Restart option in Pause overlay** — Resolved. The Pause overlay has a Restart button (press and hold, so it can't be hit by accident).

✅ **4 — Dead vertical space on Home** — Resolved. The Home layout is content-centered: top bar → level selector → CTA → change theme.

✅ **5 — Parent bar icons are near-invisible** — Resolved. Scores, sound and settings use `IconButton` with a visible background, warm border and 48px size.

✅ **6 — No difficulty description on tiles** — Resolved. Each size on Home shows its pair count ("3 pairs", "6 pairs", and so on).

✅ **8 — Card back face is plain** — Resolved. The card back has a white dot pattern and a shine strip on the green face.

✅ **9 — No pairs-found counter** — Resolved. A star fills for each pair found (`PairStars`). The Pause overlay also says "X of Y pairs found".

✅ **10 — 3-second win-screen stat delay** — Resolved. Stats and CTAs animate in right after the hero text.

✅ **11 — "Play Again" routes through Tap-to-Start** — Resolved. Play Again goes straight to a new game.

✅ **12 — Leaderboard tab labels tight** — Resolved. Checked at 375px with four tabs (Cub, Baby, Mama, Papa): all labels fit with no clipping.

✅ **13 — Volume slider with no mute toggle** — Resolved. Replaced by a Sound on/off toggle, plus a speaker button on Home that mutes everything.

✅ **14 — Blue saturation everywhere** — Resolved. A monotonal green palette replaced indigo.

✅ **15 — Two separate paths to theme customization** — Resolved. "Change theme" on Home is the only path.

✅ **16 — Difficulty tiles feel hollow** — Resolved. Size selection is a segmented control with dot-grid previews.

✅ **17 — ALL CAPS difficulty label feels formal** — Resolved. The label uses the small label style.

✅ **18 — Header imbalance in Baby Bear mode** — Resolved. Every size shows the same header. Moves and time are now hidden during play unless a grown-up turns them on in Settings.

✅ **19 — No progress shown in Pause overlay** — Resolved. The Pause overlay shows the stars and "X of Y pairs found".

✅ **20 — No date on leaderboard scores** — Resolved. Each score shows its date.

✅ **21 — "More coming soon" placeholder uses 🚀** — Resolved (no longer applies). The Space placeholder was removed; the theme list now shows only the two finished themes.
