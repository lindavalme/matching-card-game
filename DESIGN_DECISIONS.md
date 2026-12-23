# Design decisions

The direction is warm, physical and toylike: cards you want to pick up, on a calm background. Tokens live in `src/styles/globals.css`.

## Color

| Color | Hex | Used for |
|---|---|---|
| Green | `#34A36A` | Card backs, main button, selection |
| Dark green | `#1A5C3A` | Headings, win screen |
| Linen | `#FBF6EF` | App background |
| Sand | `#F0E8DC` | Quieter buttons and tracks |
| Brown | `#6E5542` | Secondary text |
| Coral | `#C84830` | Misses and destructive actions only |
| Amber | `#F5D840` | Celebration only: stars, gold stickers |

One green family keeps the screen calm, so the pictures on the cards stand out. Saving amber for rewards helps it feel earned.

## Type

Fredoka One for almost everything. Its round shapes match the cards. Small uppercase section labels use the system sans-serif.

## Shape and depth

Cards and buttons have a dark outline, a visible bottom edge and a light top highlight. Corners are round, from 14px on small chips to 28px on panels.

## Card states

| State | Looks like |
|---|---|
| Face down | Green with a single "?" |
| Face up | Cream with the picture |
| Match | Pale green with a ✓ |
| Miss | Same as face up, then a gentle wobble and flip back |

## Designing for a young player

- **Stars for progress.** One per pair, readable without numbers. Moves and time are hidden while playing and can be shown from Settings.
- **A first level that is easy to win.** Cub has three pairs. The first win matters most.
- **A wrong guess is not an error.** No red, no ✕, a low soft tone and a small wobble. Many toddlers read a harsh shake as "no."
- **Voice carries the instructions.** Cards say their name when flipped, a match gets a cheer, and a quiet player gets a spoken nudge. Spoken instructions fade out after five games.
- **Quiet is one tap away.** A speaker button on Home mutes everything.
- **Press and hold** for Settings, Restart and Home. A ring fills around the button while it is held, and a quick tap shows a "press and hold" hint. Keyboard and screen reader users can activate these right away.
- **Short waits.** The win screen follows the last match after about 1.6 seconds, with a wave across the board.
- **No reading required** to start: one big Play button.

## Illustrations

Cards use flat illustrations on a 100 × 100 grid with the same dark outline and thick shapes. Each picture has its own silhouette and its own main color, so pairs are easy to tell apart at a glance. In dark mode the card faces stay light so the outlines still read.

## Icons

Interface icons come from [Phosphor](https://phosphoricons.com) (`@phosphor-icons/react`). Things you tap use the fill weight so they read at a glance; arrows and check marks use bold. Card pictures and the bear size names are my own content and stay as they are.

## For grown-ups

The grown-ups area (press and hold the gear) holds sound, voice, vibration, showing moves and time, and an optional break prompt after a set number of wins. It is separate from play so a child never meets it.

## Layout

On phones the game fills the screen and the board sizes itself to the space left. On wide screens it sits in a frame beside a short introduction.

## Stickers, not scores

An earlier version had a leaderboard ranked by fewest moves. A 3-year-old can't read it and can't control it, so I replaced it with a sticker book.

- **Every win counts.** Any finished game earns a sticker, however many moves it took. Nothing is ranked and nothing is lost.
- **Collecting fits the age.** The stickers are the card pictures, so a child who matched the dog gets the dog.
- **A page to play with.** Stickers can be dragged onto a scene and moved around. Dragging works with a finger, a mouse and the arrow keys, and a plain tap also places a sticker.
- **Scenes open with wins.** Meadow at the start, then Beach (3 wins), Night sky (6) and Under the sea (10). Locked scenes show a lock and how many wins are left.
- **Big buttons first, gestures second.** A 3-year-old can't pinch reliably, so tapping a sticker shows large size and turn buttons. The two-finger pinch and twist is there for grown-ups.
- **Held stickers float above the fingertip** so a small finger doesn't hide the sticker it is moving.

## Offline and install

Twinzy is often used on a phone in a car, a waiting room or a plane. The app saves itself after the first visit, including every voice clip (about 0.6 MB), so it opens and plays with no connection. It can be added to the home screen and opens full screen. The only things that need a connection are the Google font on the first visit and the analytics script.

## Board suggestions

After three games on one size, Twinzy may suggest another. Bigger: more than 85% of turns were matches and pairs took under 8 seconds each. Smaller: fewer than 50% of turns were matches. It is only ever a suggestion.

## Accessibility

- Cards are at least 75px on a 375px-wide phone
- State is never shown by color alone
- Secondary text is at least 4.5:1 contrast in light and dark
- Full keyboard play, labeled cards, and a setting to turn motion off
