# Phase 0: Scaffold & Setup - Context

**Gathered:** 2026-06-07
**Status:** Ready for planning

<domain>
## Phase Boundary

Set up the full project infrastructure: Next.js 14 app, Supabase connection, DB schema, seeded test users, and initial Vercel link. No feature work. This phase produces a running dev server with a working database and two authenticated test accounts.

</domain>

<decisions>
## Implementation Decisions

### Supabase Schema & Seed Strategy
- **D-01:** DB schema applied via SQL migration file checked into repo at `supabase/migrations/001_init.sql` — run manually in Supabase SQL editor (no Supabase CLI required)
- **D-02:** Seeded test users (`alice@ajaia.com`, `bob@ajaia.com`) created via a `scripts/seed.ts` file, run with `npx tsx scripts/seed.ts` using the service role key

### Environment Setup
- **D-03:** `.env.local` for local dev (gitignored) + Vercel dashboard for prod — standard Next.js approach
- **D-04:** Three env vars needed on day 1:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY` (used in seed script and server-side API routes)

### Agent's Discretion
- shadcn/ui component selection (which components to pre-install): agent decides based on what Phase 1–3 will need (at minimum: `button`, `dialog`, `input`)
- GitHub + Vercel wiring timing: agent decides (likely set up in Plan 00-03)

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Planning
- `.planning/PROJECT.md` — Project context, core entities, stack decisions
- `.planning/REQUIREMENTS.md` — Full v1 requirements with REQ-IDs
- `.planning/ROADMAP.md` — Phase structure and success criteria

### Existing Project Docs
- `TECH_STACK.md` — Full stack decisions with rationale and rejected alternatives
- `BACKEND_STRUCTURE.md` — DB schema, API route map, RLS policy design

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None yet (greenfield — no code exists)

### Established Patterns
- None yet — this phase establishes them

### Integration Points
- This phase creates the foundation. All subsequent phases connect to:
  - Next.js App Router structure
  - Supabase client (`/lib/supabase/client.ts`, `/lib/supabase/server.ts`)
  - `.env.local` env vars

</code_context>

<specifics>
## Specific Ideas

- No specific UI or visual preferences for this phase — it's all infrastructure
- Seed script approach preferred over dashboard manual setup (reproducible, documentable)
- Standard Next.js `.env.local` pattern — no exotic env management

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 00-scaffold-setup*
*Context gathered: 2026-06-07*
