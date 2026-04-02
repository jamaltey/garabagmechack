# Mechack 9030 Frontend

Single-page React + TypeScript + Vite rewrite of the original `web.html` site for FRC Team 9030 Mechack.

## Stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4 via `@tailwindcss/vite`
- Orbitron + Space Grotesk via `@fontsource`

## Features

- Single-page landing experience with anchored navigation
- Tailwind-first styling with custom CSS for particles, cursor glow, ticker, and reveal effects
- LocalStorage-backed emblem upload
- LocalStorage-backed gallery uploads for slots 1-5
- Lightbox for gallery images
- Animated counters and reveal-on-scroll sections
- Single-open FAQ accordion
- Frontend-only contact form with validation and localStorage message persistence

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Notes

- Contact submissions are saved to browser localStorage under `mh9030_messages`.
- Emblem and gallery images are also stored locally in the browser.
