# Phase 0: Scaffold & Setup - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-06-07
**Phase:** 00-scaffold-setup
**Areas discussed:** Supabase schema & seed strategy, Environment setup

---

## Supabase Schema & Seed Strategy

### Schema application

| Option | Description | Selected |
|--------|-------------|----------|
| SQL migration file in repo | `supabase/migrations/001_init.sql`, run manually in Supabase SQL editor | ✓ |
| Supabase CLI migrations | `supabase db push` — requires CLI installed | |
| Hand-build in Supabase dashboard | No file, just screenshots | |

**User's choice:** SQL migration file checked into repo, run manually in SQL editor
**Notes:** Preferred for portability and documentation; no CLI dependency for reviewers

### Seeded user creation

| Option | Description | Selected |
|--------|-------------|----------|
| SQL seed script | `supabase/seed.sql` run in SQL editor | |
| Supabase dashboard | Manual user creation via Auth UI | |
| `scripts/seed.ts` API script | Run with `npx tsx scripts/seed.ts` using service role key | ✓ |

**User's choice:** `scripts/seed.ts` using service role key
**Notes:** Programmatic, reproducible, documentable in README

---

## Environment Setup

### Env var management

| Option | Description | Selected |
|--------|-------------|----------|
| `.env.local` + Vercel dashboard | Standard Next.js approach, `.env.local` gitignored | ✓ |
| `.env.example` + `.env.local` + Vercel | Better reviewer onboarding, committed example file | |
| Single `.env` file | Simpler but risky | |

**User's choice:** `.env.local` for local dev, Vercel dashboard for prod

### Required env vars

| Option | Description | Selected |
|--------|-------------|----------|
| 3 vars | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | ✓ |
| 2 vars | URL + anon key only (service role for seed only) | |
| 4 vars | Above 3 + `NEXTAUTH_SECRET` | |

**User's choice:** 3 vars — URL, anon key, service role key (service role used in both seed script and server API routes)

---

## Agent's Discretion

- shadcn/ui component pre-installation selection
- GitHub + Vercel wiring timing

## Deferred Ideas

None.
