# Twinzy — UX Backlog

Last reviewed: 2026-12-20. Each item is tagged by **type** and **relevance** (High / Medium / Low).

Types: `Bug` · `Layout` · `Visual` · `UX Flow` · `Feature` · `Copy` · `Quality`

Board sizes are Cub (3 pairs), Baby Bear (6), Mama Bear (8) and Papa Bear (12). In code they are `tiny`, `easy`, `hard` and `hardest`.

Resolved items are marked ✅ with a note on what was done. Item numbers are kept so older notes still match.

---

## Open

| # | Item | Screen | Type | Relevance |
|---|------|--------|------|-----------|

---

## Resolved

✅ **28 — Stickers can't be resized or turned** — Resolved. Tapping a sticker on the page shows a toolbar with bigger, smaller, turn left, turn right and put back. Two fingers on a sticker pinch to resize and twist to turn. Plus, minus and R work on the keyboard. Size runs from half to double.

✅ **29 — Voice clips missing** — Resolved. Recorded the 12 vehicle names, their "Where is the other …?" lines, "You got a new sticker!" and "A new scene!" with Kokoro. `scripts/generate-voice.py` now only makes clips that are missing (`--force` redoes all).

✅ **26 — Not installable or offline** — Resolved. Added a web manifest, icons, and a service worker that saves the app and every voice clip on the first visit. It can be added to a phone's home screen and plays with no connection. `tests/offline.test.mjs` builds the app, goes offline and plays a game.

✅ **22 — No per-size leaderboard reset** — Resolved (no longer applies). The leaderboard was replaced by a sticker book, so there are no per-size scores. Settings now has "Reset sticker book" and a games-won count.

✅ **27 — Leaderboard didn't suit a 3-year-old** — Resolved. Replaced with a sticker book: every win earns a sticker to drag onto a scene, and 3, 6 and 10 wins open Beach, Night sky and Under the sea.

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
