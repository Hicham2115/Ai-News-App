# AI News Digest

Sends you an AI news email every day and a bigger recap every Monday. Pulls from OpenAI,
Anthropic, Google AI, TechCrunch AI, VentureBeat AI, and The Verge AI's RSS feeds, then
emails whatever's new via [Resend](https://resend.com).

## 1. Local setup

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

- **RESEND_API_KEY** — sign up at resend.com (free), create an API key.
- **FROM_EMAIL** — Resend gives you `onboarding@resend.dev` to test with immediately, no
  domain needed. To send from your own domain, verify it in Resend first.
- **RECIPIENT_EMAIL** — your inbox.
- **CRON_SECRET** — any random string (e.g. `openssl rand -hex 32`).
- **DASHBOARD_USER / DASHBOARD_PASS** — optional, protects the dashboard page.

Run it:

```bash
npm run dev
```

Visit `http://localhost:3000` — you'll see two buttons to send a digest immediately, useful
for testing before you rely on the cron schedule.

## 2. Deploy to Vercel

```bash
npx vercel
```

Then in the Vercel dashboard, go to your project → **Settings → Environment Variables** and
add every variable from `.env.example`. Redeploy after adding them.

Vercel reads `vercel.json` and sets up two cron jobs automatically:

- `/api/cron/daily` — every day at 07:00 UTC
- `/api/cron/weekly` — every Monday at 07:00 UTC

Adjust the `schedule` cron strings in `vercel.json` if you want a different time (they're in
UTC, so shift for Morocco time — e.g. `0 8 * * *` for 8am UTC ≈ 9am Morocco in summer/DST).

> Note: Vercel's Hobby (free) plan limits cron jobs to running once per day per job, which
> fits this project fine as-is.

## 3. How the auth works

- **Cron routes** (`/api/cron/*`) check the `Authorization` header against `CRON_SECRET`.
  Vercel automatically sends this header when it invokes your cron jobs, as long as the env
  var is named exactly `CRON_SECRET`.
- **Dashboard + manual trigger** are protected by simple Basic Auth (via `middleware.ts`) if
  you set `DASHBOARD_USER`/`DASHBOARD_PASS` — same pattern used on your other Vercel projects.

## 4. Customizing sources

Edit the `FEEDS` array in `lib/news.ts` to add/remove RSS sources. Any public RSS/Atom feed
works — just add `{ name: "...", url: "..." }`.

## Stack

Next.js 14 (App Router), TanStack Query + Mutation for the dashboard's send-now buttons,
shadcn/ui components, sonner for toasts, lucide-react icons, Zod for request validation,
Resend for email, rss-parser for feeds.
