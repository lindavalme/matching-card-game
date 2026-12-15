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
| Amber | `#F5D840` | Celebration only: stars, high score, gold medal |

One green family keeps the screen calm, so the pictures on the cards stand out. Saving amber for rewards helps it feel earned.

## Type

Fredoka One for almost everything. Its round shapes match the cards. Small uppercase section labels use the system sans-serif.

## Shape and depth

Cards and buttons have a dark outline, a visible bottom edge and a light top highlight. Corners are round, from 14px on small chips to 28px on panels.

## Card states

| State | Looks like |
|---|---|
| Face down | Green with a "?" and dots |
| Face up | Cream with the picture |
| Match | Pale green with a ✓ |
| Miss | Pale coral with an ✕, then a shake |

## Designing for a young player

- **Stars for progress.** One per pair, readable without numbers. Moves and time stay, mostly for grown-ups.
- **Press and hold** for Settings, Restart and Home. A quick tap does nothing. Keyboard and screen reader users can activate these right away.
- **Short waits.** The win screen follows the last match after about 1.6 seconds, with a wave across the board.
- **No reading required** to start: one big Play button.

## Layout

On phones the game fills the screen and the board sizes itself to the space left. On wide screens it sits in a frame beside a short introduction.

## Scores

Fewest moves first, fastest time breaks ties. Moves reward remembering where things are, which is what the game practices. The top three get medals.

## Board suggestions

After three games on one size, Twinzy may suggest another. Bigger: more than 85% of turns were matches and pairs took under 8 seconds each. Smaller: fewer than 50% of turns were matches. It is only ever a suggestion.

## Accessibility

- Cards are at least 75px on a 375px-wide phone
- State is never shown by color alone
- Secondary text is at least 4.5:1 contrast in light and dark
- Full keyboard play, labeled cards, and a setting to turn motion off
