# FLUX

**Assign with certainty. Always.**

FLUX is an intelligent task assignment platform for engineering managers. It sits on top of your existing tracker (Jira, Linear, GitHub Issues) and answers one question before you ask it: **who should own this ticket?**

![FLUX — marketing landing page](docs/screenshots/preview.png)

Instead of guessing from gut feel or a stale spreadsheet, FLUX combines live team load, historical efficiency by ticket type, and ranked recommendations with plain-English rationale. Managers get a control-room view of capacity; assignments get faster and more accurate over time.

---

## What it does

| Without FLUX | With FLUX |
|---|---|
| You guess who to assign | Ranked assignee suggestions with rationale |
| Capacity lives in spreadsheets | Real-time load bars per team member |
| Historical performance is buried | Efficiency profiles are first-class UI |
| AI is bolted on as a chatbot | Intelligence is built into the assign flow |

**Core flows (target product):**

1. **Command center** - team pulse, active tickets, bottleneck radar
2. **Assignment modal** - AI-suggested owner, alternatives, override + learning loop
3. **Member profiles** - load, velocity, efficiency by ticket type
4. **Analytics** - assignment accuracy, capacity forecast, exports

---

## Current status

This repo is **Phase 0** - foundation and UI shell, not the full product yet.

**Working today:**

- Turborepo monorepo (`pnpm`, Biome, TypeScript strict)
- Next.js app with marketing landing page and authenticated-style app shell
- `@flux/ui` design system (Void/Obsidian palette, Arc Blue, load bars, primitives)
- `@flux/types` shared interfaces (tickets, members, assignments)
- `@flux/db` Drizzle schema for Postgres (Neon-ready)

**Not wired yet:**

- Clerk auth, Hono API on Cloudflare Workers, live Neon database
- Jira / Linear / GitHub integrations
- AI assignment engine (Anthropic + Vercel AI SDK)
- Real-time load via SSE, Stripe billing, email (Resend)

Use this as the starting point to build toward the full blueprint.

---

## Repo layout

```
flux/
  apps/
    web/              Next.js 15+ App Router (marketing + dashboard)
  packages/
    ui/               Design tokens + components (@flux/ui)
    types/            Shared TypeScript types (@flux/types)
    db/               Drizzle schema + client (@flux/db)
  tooling/            Shared tsconfig
```

---

## Getting started

**Requirements:** Node 20+, pnpm 10+

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) (Next may pick another port if 3000 is busy).

| Command | Description |
|---|---|
| `pnpm dev` | Start dev server (Turbo + Next) |
| `pnpm build` | Production build |
| `pnpm check` | Biome lint + format check |
| `pnpm check:fix` | Auto-fix with Biome |
| `pnpm db:generate` | Generate Drizzle migrations |
| `pnpm db:studio` | Open Drizzle Studio |

---

## Design direction

Dark-first **precision data brutalism** - dense, intentional UI for managers in focus mode. Color communicates data state (healthy load, warming up, overloaded), not decoration. Typography: Geist for display, Inter for UI, JetBrains Mono for ticket IDs and metrics.

---

## License

Private - not yet licensed for public distribution.
