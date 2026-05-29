# Twinzy — UX Backlog

Assessed 2026-05-28. Each item is tagged by **type** and **relevance** (High / Medium / Low).

Types: `Bug` · `Layout` · `Visual` · `UX Flow` · `Feature` · `Copy`

---

## High Relevance

| # | Item | Screen | Type |
|---|------|---------|------|
| 1 | **Emoji too small on card face** — the revealed emoji is ~24px inside an up-to-126px card. Toddlers need it to fill most of the card face. | Game Board | Layout |
| 2 | **Dark Mode toggle does nothing** — `settings.darkMode` is persisted but no dark-mode CSS variables or class switches exist. Parents who try it see no change. | Settings / Global | Bug |
| 3 | **No Restart option in Pause overlay** — the only exits are Resume or quit all the way Home. Parents frequently need a one-tap restart mid-game. | Pause Overlay | Feature |

---

## Medium Relevance

| # | Item | Screen | Type |
|---|------|---------|------|
| 4 | **Dead vertical space on Home** — ~350px of empty cream between "Change theme" and the parent bar; content doesn't anchor well on tall phones. | Home | Layout |
| 5 | **Parent bar icons are near-invisible** — 🏆 and ⚙️ use `text-charcoal-300` with no labels. Hard for parents to discover. | Home | Visual |
| 6 | **No difficulty description on tiles** — a first-time player can't tell what Baby Bear vs Papa Bear means until they start. A one-line hint (e.g. "12 cards · easy") would help. | Home | Feature |
| 7 | **Tap to Start content is bottom-heavy** — the label, headline, and hint cluster in the lower 40% of a large blank screen. Back arrow is stranded alone at top-left. | Tap to Start | Layout |
| 8 | **Card back face is plain** — solid indigo + white `?` is functional but low-delight. A subtle pattern or the Twinzy 🐾 logo on the back would enrich the unrevealed state. | Game Board | Visual |
| 9 | **No pairs-found counter for Mama/Papa Bear** — Baby Bear has the star bar; harder modes only show moves + timer. A "4 / 8 pairs found" indicator gives parents and children clear progress. | Game Board | Feature |
| 10 | **3-second win-screen stat delay feels long on repeat plays** — intentional for first-time celebration, but every subsequent game makes parents wait 3 full seconds for stats and CTAs. | Win Screen | UX Flow |
| 11 | **"Play Again" routes through Tap to Start** — the intermediate screen adds friction on replays. For a child-focused flow, Play Again could skip straight to a new game. | Win Screen | UX Flow |
| 12 | **Leaderboard tab labels tight with three tabs** — "Baby Bear 🐻 / Mama Bear 🐻 / Papa Bear 🐻" are long strings; on a 375px phone they become cramped. | Leaderboard | Layout |
| 13 | **Volume slider with no mute toggle** — a parent needing to quickly silence the game must drag a slider, often one-handed. A tap-to-mute button would be faster. | Settings | UX Flow |
| 14 | **Blue saturation everywhere** — card backs, active buttons, selected states, and toggle-on states all share the same saturated indigo. Match success doesn't feel visually distinct from "button is pressed." | Global | Visual |
| 15 | **Two separate paths to theme customization** — "Change theme" on Home navigates to the theme picker; "Custom Theme Colors" in Settings navigates to the color picker. Relationship between them is unclear. | Home / Settings | UX Flow |

---

## Low Relevance

| # | Item | Screen | Type |
|---|------|---------|------|
| 16 | **Difficulty tiles feel hollow** — `min-h-28` tiles have a small dot grid + one label with lots of unused internal space. | Home | Layout |
| 17 | **ALL CAPS difficulty label on Tap to Start** — `tracking-widest uppercase` reads formal/corporate in a playful kids app. | Tap to Start | Copy |
| 18 | **Header imbalance in Baby Bear mode** — the star bar sits left with a large gap before the Pause button; the header looks lopsided. | Game Board | Layout |
| 19 | **No progress shown in Pause overlay** — a parent who pauses mid-game cannot see how far along the child was without resuming. | Pause Overlay | Feature |
| 20 | **No date on leaderboard scores** — impossible to tell whether a high score was set today or months ago. | Leaderboard | Feature |
| 21 | **"More coming soon" placeholder uses 🚀** — rocket emoji is thematically inconsistent in a bear-branded toddler app. A 🐾 or ✨ would fit better. | Theme Selector | Copy |
| 22 | **No per-difficulty leaderboard reset** — only "Reset All" exists; a parent may want to clear one difficulty without wiping others. | Settings | Feature |
