# Twinzy

A memory game designed for a 3-year-old: big cards, bright feedback, and no reading needed to play.

**[Play it](https://twinzy-matching.vercel.app)** · **[Read the case study](docs/CASE_STUDY.md)**

<img src="docs/images/demo.png" alt="A short game of Twinzy: flipping cards, filling stars, and the win screen" width="300">

## What's in it

- Four board sizes, starting with Cub (3 pairs, a first win in under a minute), then Baby Bear (6), Mama Bear (8) and Papa Bear (12)
- Three themes, Animals, Food and Vehicles, with illustrated cards
- A friendly voice that says each card's name, cheers on a match, and nudges if a player pauses for a while
- A star for every pair found, so progress makes sense without numbers
- A sticker book: every win earns a sticker to drag onto a scene, and more wins open new scenes
- Press-and-hold for Settings, Restart and Home, so small fingers don't end a game by accident
- A grown-ups area with sound, voice, a moves-and-time display, and an optional "time for a break" prompt
- Light and dark mode, keyboard play, and reduced-motion support
- Installs to a phone's home screen and plays offline, voice included
- A gentle nudge to try a bigger or smaller board, based on your last three games

## How I built it

The design system started in Figma, and I built the app with Claude Code. Colors, type and spacing live as tokens in one file, `src/styles/globals.css`.

React 19, Vite, Tailwind CSS v4, Zustand, Framer Motion and Storybook. The sound effects are made with the Web Audio API and the confetti is drawn on a canvas, so there are no particle libraries. The voice is a set of short recorded clips that I generated with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0), with the browser's built-in speech as a fallback. It runs entirely in the browser, and stickers stay on your device. A small service worker saves the app and the voice clips after the first visit, so it works without a connection.

## Run it

```bash
npm install
npm run dev        # the game, at http://localhost:5173
npm run storybook  # the component library, at http://localhost:6006
npm run build
npm test           # smoke tests: a Cub game to the win screen, the sticker book, and offline play
```

`npm test` needs a Chromium for Playwright (`npx playwright install chromium`), or set `CHROMIUM_PATH` to an existing one.

## More

- [Case study](docs/CASE_STUDY.md): the problem, the choices and what changed
- [Design decisions](DESIGN_DECISIONS.md): color, type, layout and accessibility
- [How the game works](GAMEPLAY.md): rules and scoring
