# aibuilders.mohdaslam.dev

Mohamed Aslam's page as a Community Host for AI Builders: the role, the
AI Builders events run, and partners. Static, one page, deployed as its own
Vercel project like `apps/emcee`.

- Dev: `npm run dev:aibuilders` from the repo root (port 3004)
- Content: `content/events.ts` restates the AI Builders entries of the
  portfolio's event record. `test/events.test.ts` fails if they drift — add
  new events to `apps/site/content/data/events` first, then here.

## Deploying

1. New Vercel project from this repo, Root Directory `apps/aibuilders`.
2. Set `NEXT_PUBLIC_SITE_URL=https://aibuilders.mohdaslam.dev`.
3. Add the domain `aibuilders.mohdaslam.dev` to the project.
