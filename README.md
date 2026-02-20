# Vim Shortcut Visualizer

A React + TypeScript web app that visualizes Vim key behavior in real time.

## Features

- Full QWERTY keyboard visualization with active key highlights
- Mode switching across `normal`, `insert`, `visual`, and `command`
- Sequence engine for multi-key Vim commands (counts, operators, text objects, prefixes)
- Practice view with live sequence buffer and resolved action panel
- Learning view with prompts, hint, score, and difficulty controls
- Quiz view with setup, timer, scoring, and retry-missed flow

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Vitest

## Scripts

- `npm run dev`: start development server
- `npm run build`: type-check + production build
- `npm run preview`: preview built app
- `npx vitest run`: run tests

## Notes

- Best experienced with a physical keyboard.
- Browser/system shortcuts (for example, some `Ctrl+...` shortcuts) are intentionally not overridden.
