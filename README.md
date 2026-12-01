# Savings & Spending

A zero-friction, grandparent- and kid-friendly personal spending and saving tracker built with **Next.js (App Router)**, **React**, **Tailwind CSS**, **Lucide Icons**, and **Neon Serverless Postgres** via **Drizzle ORM**.

## Highlights

- **Single-Screen Dashboard:** Big, bold **Safe to Spend** and emerald **Total Saved** balances at the top, followed by 3 huge tactile buttons (`− Spent`, `+ Added`, `Save Money`), visual **Savings Jars**, and a chronological **Recent Activity** feed.
- **Under-5-Second Entry:** Enter an amount (or tap a quick dollar chip) and tap a category — note is completely optional.
- **Instant Feedback + Undo:** Every action updates balances immediately with an **Undo** toast in case of typos.
- **Exact Integer Cents Math:** Every dollar amount is stored strictly in integer cents (`amount_cents`, `target_cents`, `current_cents`) to eliminate floating-point bugs.
- **Instant Demo Mode + Neon Cloud Sync:** Works immediately on first open using local storage with friendly sample data and a one-click **Clear Sample Data** button. Once you add your Neon `DATABASE_URL` and sign in, any entries you added locally sync seamlessly into Neon Postgres.
- **Dark / Light Mode & CSV Export:** One-tap theme toggle and formula-safe CSV backup download.

## Quick Start (Instant Demo Mode)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app works immediately with zero database setup required.

## Connecting Neon Serverless Postgres

1. Create a free Postgres database at [neon.tech](https://neon.tech).
2. Copy `.env.example` to `.env.local` and paste your Neon connection string:

```env
DATABASE_URL="postgresql://neondb_owner:...@ep-....aws.neon.tech/neondb?sslmode=require"
SESSION_SECRET="replace-with-a-random-32-character-secret"
```

3. Apply the included SQL migration (`drizzle/0000_eminent_may_parker.sql`) to your Neon database:

```bash
npm run db:migrate
```

4. Start the app (`npm run dev`), tap **Sign In** in the top right, and create an account. Any personal entries you logged in Demo Mode will sync directly into Neon.

## Useful Scripts

- `npm run dev` — Start the development server
- `npm run build` — Create a production build
- `npm run start` — Serve the production build
- `npm run typecheck` — Run TypeScript type checking
- `npm test` — Run integer-cents currency & CSV unit tests
- `npm run db:generate` — Generate Drizzle SQL migrations from `src/db/schema.ts`
- `npm run db:migrate` — Apply migrations to Neon Serverless Postgres
- `npm run db:push` — Push schema changes directly to Neon during prototyping
