# SpendWise

A zero-friction, grandparent- and kid-friendly personal spending and saving tracker built with **Next.js (App Router)**, **React**, **Tailwind CSS**, and **Lucide Icons**. No sign-in required — everything saves directly in your browser.

## Highlights

- **Single-Screen Dashboard:** Bold **Safe to Spend** and emerald **Total Saved** balances at the top, followed by 3 huge tactile buttons (`− Spent`, `+ Added`, `Save Money`), visual **Savings Jars**, and a chronological **Recent Activity** feed.
- **No Sign-In Needed:** Opens immediately with everything auto-saved in your browser's `localStorage`.
- **Save, Load & Erase Anytime:** Open **Save & Load** in the header to save named snapshots of your present numbers, load any previous save (with automatic safety backups so you can jump back to present work), download/restore `.json` backup files, erase the current screen, or erase all browser data.
- **Instant Feedback + Undo:** Every action updates balances immediately with an **Undo** toast in case of typos.
- **Exact Integer Cents Math:** All amounts are stored strictly in integer cents to eliminate floating-point math bugs.
- **Dark / Light Mode & CSV Export:** One-tap theme toggle and formula-safe CSV export (`spendwise-YYYY-MM-DD.csv`).

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Useful Scripts

- `npm run dev` — Start the development server
- `npm run build` — Create a production build
- `npm run start` — Serve the production build
- `npm run typecheck` — Run TypeScript type checking
- `npm test` — Run integer-cents currency, CSV, and browser Save/Load/Erase unit tests
