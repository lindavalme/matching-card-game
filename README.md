# Twinzy

A memory game designed for a 3-year-old: big cards, bright feedback, and no reading needed to play.

**[Play it](https://twinzy-matching.vercel.app)** · **[Read the case study](docs/CASE_STUDY.md)**

<img src="docs/images/demo.png" alt="A short game of Twinzy: flipping cards, filling stars, and the win screen" width="300">

## What's in it

- Three board sizes: Baby Bear (6 pairs), Mama Bear (8) and Papa Bear (12)
- Two themes: Animals and Food
- A star for every pair found, so progress makes sense without numbers
- Press-and-hold for Settings, Restart and Home, so small fingers don't end a game by accident
- Light and dark mode, keyboard play, and reduced-motion support
- A gentle nudge to try a bigger or smaller board, based on your last three games

## How I built it

The design system started in Figma, and I built the app with Claude Code. Colors, type and spacing live as tokens in one file, `src/styles/globals.css`.

React 19, Vite, Tailwind CSS v4, Zustand, Framer Motion and Storybook. The sounds are made with the Web Audio API and the confetti is drawn on a canvas, so there are no audio files or particle libraries. It runs entirely in the browser, and scores stay on your device.

## Run it

```bash
npm install
npm run dev        # the game, at http://localhost:5173
npm run storybook  # the component library, at http://localhost:6006
npm run build
```

## More

- [Case study](docs/CASE_STUDY.md): the problem, the choices and what changed
- [Design decisions](DESIGN_DECISIONS.md): color, type, layout and accessibility
- [How the game works](GAMEPLAY.md): rules and scoring
