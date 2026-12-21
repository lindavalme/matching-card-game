# Twinzy: a memory game for a 3-year-old

[Play it](https://twinzy-matching.vercel.app)

<img src="images/phone-home.png" alt="Twinzy home screen" width="260"> <img src="images/game.png" alt="A Papa Bear game in progress" width="260"> <img src="images/phone-win.png" alt="Win screen" width="260">

## Overview

Twinzy is a card matching game for phones and the web. I designed it and built it with Claude Code, using it to move from a Figma design system to working React.

## The problem

My main player is 3. They can't read, their taps aren't precise, and they can tap anything on screen at any moment. A grown-up is usually nearby and needs to pause, start over or turn the sound off without a hunt.

The second audience is anyone reviewing my work, so it also had to hold up as a designed product.

## Goals

1. A child can start and finish a game without reading.
2. Every tap gives a clear response.
3. Grown-up controls are easy to find and hard to trigger by accident.
4. One consistent design system, in light and dark.

## Design decisions

**Cards you want to press.** Each card has a visible edge and a highlight, so it reads like a physical tile. Buttons use the same construction.

**One color family.** Forest green on warm linen. Coral only means "not a match" (or a destructive action), and amber only means "well done."

**Never color alone.** A match gets a new fill and a ✓, and the card shrinks slightly so the remaining cards stand out. A wrong guess is only a wobble, with no red and no ✕, because a harsh "error" signal is the wrong message for a child.

**Board sizes as a family.** "Cub, Baby, Mama and Papa Bear" means more to a small child than "easy, medium, hard." Dot grids show the size at a glance. Cub has three pairs so a first game ends in a win.

**Voice for the instructions.** A 3-year-old can't read the screen, so the game speaks: each card says its name, a match gets a cheer, and a pause gets a gentle nudge. I started with the browser's built-in speech, but its quality depends on the device, so I switched to short recorded clips made with Kokoro, an open text-to-speech model. The browser voice is still the fallback.

**Friendly type.** Fredoka One has round shapes that match the cards.

## Iteration: preparing it for release

I reviewed every screen on a phone and fixed what got in the way.

| What I found | What I changed |
|---|---|
| Progress was shown as moves and time, which mean little to a 3-year-old | A star fills for each pair found |
| One tap could quit a game or open Settings | Press and hold to quit, restart or open Settings |
| No way to start over without going Home | Added Restart to the pause menu |
| The Sound switch in the pause menu did nothing | Connected it to the sound setting |
| A testing shortcut, "Force Win," was still visible | Removed it |
| It needed a connection and could not be added to a home screen | A web manifest, icons and a service worker that saves the app and voice clips for offline play |
| A leaderboard ranked games by moves and time, which a 3-year-old can't read or control | Replaced it with a sticker book: every win earns a sticker to place on a scene |
| Some light text was as faint as 1.5:1 contrast | Secondary text is now above 4.5:1 |
| A pause after the last match felt like nothing was happening | Shorter wait, and the cards do a little wave |
| Home was mostly empty space | Added a card illustration that shows the game at a glance |
| On desktop it was a stretched phone screen | A framed play area with a short introduction |
| The smallest board still had 6 pairs | Added Cub, a 3-pair first level |
| Emoji looked different on every device and were small | Drew a set of 24 flat illustrations with one outline style |
| A wrong guess turned red with an ✕ and a hard shake | A neutral card, a small wobble and a softer sound |
| Moves and a running clock sat on screen during play | Hidden by default, with an option for grown-ups |
| Nothing helped a player who stopped | A spoken nudge after a few seconds, naming the open card |
| Sound was only reachable from Settings or the pause menu | A mute button on Home, and sound, voice and break options for grown-ups |

**Before and after: Home**

<img src="images/before-home.png" alt="Home screen before" width="260"> <img src="images/phone-home.png" alt="Home screen after" width="260">

**Before and after: Pause**

<img src="images/before-pause.png" alt="Pause menu before" width="260"> <img src="images/phone-pause.png" alt="Pause menu after" width="260">

**On desktop**

<img src="images/desktop-home.png" alt="Twinzy on a desktop screen" width="640">

I also cut back. Early versions had photo themes. The public version ships with three illustrated themes: Animals, Food and Vehicles.

## Accessibility

- Cards are at least 75px on a 375px-wide phone, even on the 24-card board
- Card states use shape and symbols as well as color
- Arrow keys move between cards, Enter or Space flips, Escape pauses
- Cards and progress stars are labeled for screen readers
- Motion can be turned off in the app

## What I learned

The small details carry the experience for a young player: how big a target is, whether something happens right away, and what an accidental tap can undo.

## What's next

- Watch my player use the star progress and press-and-hold, and adjust from there
- Check the press-and-hold timing with a few parents
- Try one new theme
