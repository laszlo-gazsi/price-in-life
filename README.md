# InTime

Convert any price into time. InTime turns a purchase amount into hours, days, or months of work based on your income and optional monthly budget, so you can see the real time cost of every decision.

![InTime preview](public/cover.png)

## Demo
- Demo: https://intime.gazsi.net/

## What's inside
- Time-to-earn calculator: choose income amount and cadence (hour, week, month, year) and see the work time required.
- Budget runway: add your average monthly budget to see how long that price could fund your spending.
- Saved scenarios: label and store comparisons locally, with quick delete.
- Multi-language: English, Romanian, Hungarian, German with instant switching and persisted choice.
- Dark/light theme toggle with local preference storage.
- SEO and social cards ready to share (Open Graph, Twitter, canonical links).
- Built with Nuxt 4, Vue 3, Pinia, and Tailwind CSS.

## Quick start
- Prerequisite: Node 18+ and npm.
- Install and run the dev server:
  ```bash
  npm install
  npm run dev
  ```
- The app runs at http://localhost:3000.

## Production
- Build:
  ```bash
  npm run build
  ```
- Preview the production build locally:
  ```bash
  npm run preview
  ```

## Project structure (high level)
- `app.vue` — page layout, SEO tags, wiring to stores and components.
- `components/` — header, inputs, results card, save modal, saved list, typography primitives.
- `stores/` — Pinia stores for calculator logic, saved calculations (localStorage), theme, and i18n.
- `translations/` — locale strings for `en`, `ro`, `hu`, `de`.
- `assets/css/` — global styles and theme tokens.
