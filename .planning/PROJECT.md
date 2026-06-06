# PROJECT.md — Ajaia Docs

## What This Is

A lightweight collaborative document editor (Google Docs-lite) built as a full-stack assignment. Users can create, edit, save, share, and import rich-text documents. The scope is intentionally narrow — ship a complete, demonstrable vertical slice within a 4–6 hour build window.

## Core Value

**Create → Edit → Save → Share → Reopen** — the full document lifecycle, end-to-end, with no friction for the reviewer.

## Context

- **Type:** Greenfield, full-stack assignment
- **Timeline:** 4–6 hour build window
- **Audience:** Assignment reviewers (simulated multi-user sharing via seeded accounts is acceptable)
- **Test users:** `alice@ajaia.com` (owner persona), `bob@ajaia.com` (recipient persona)
- **Deployment:** Vercel + Supabase cloud (free tier — no reviewer account setup required)

## Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tiptap v2, Tailwind CSS, shadcn/ui
- **Backend:** Next.js API Routes (serverless)
- **DB + Auth:** Supabase (Postgres + Auth + RLS + Realtime)
- **File Parsing:** mammoth (.docx), native Node (txt/md)
- **Testing:** Vitest

## Core Entities

```
User        { id, email, name }
Document    { id, title, content (JSON/HTML), owner_id, created_at, updated_at }
Share       { id, document_id, shared_with_user_id, permission: 'view'|'edit' }
```

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] User can create an account and log in with email/password
- [ ] Session persists across page reloads via Supabase cookie
- [ ] Protected routes redirect unauthenticated users to /login
- [ ] User can create a new blank document (auto-titled "Untitled Document")
- [ ] User can rename a document inline
- [ ] User can delete their own document
- [ ] User can see "My Documents" and "Shared with Me" tabs on dashboard
- [ ] User can open and edit a document with rich text (B/I/U, H1/H2, bullet/numbered lists)
- [ ] Document auto-saves every 3s on change (debounced)
- [ ] User can manually save with Cmd/Ctrl+S
- [ ] Last-saved timestamp shown in editor header
- [ ] Document content persists across hard refresh (stored as Tiptap JSON in Supabase)
- [ ] User can upload a .txt or .md file and it becomes an editable document
- [ ] User can upload a .docx file and it becomes an editable document (plain text extraction)
- [ ] Drag-and-drop file upload supported on dashboard
- [ ] Unsupported file types show a clear error toast
- [ ] Owner can share a document with another user by email
- [ ] Permissions: View (read-only) or Edit (can modify)
- [ ] Shared document appears in recipient's "Shared with Me" tab
- [ ] Owner can revoke access from Share Modal
- [ ] RLS policies enforce access at the database level
- [ ] Error boundaries, 403/404 pages
- [ ] Toast notifications throughout
- [ ] Unit test: file-parser utility
- [ ] Integration test: share permission guard (API)
- [ ] App deploys to Vercel and works end-to-end

### Out of Scope

- Real-time multiplayer cursors — complexity not justified in 4–6h window
- Comments / suggestion mode — out of scope for assignment
- Mobile-optimized layout — desktop reviewer flow only
- Offline support — Supabase always-on assumed
- Email notifications / invites — seeded accounts make this unnecessary
- Redux / Zustand / tRPC — overkill for this scope

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Supabase over Prisma | Direct client sufficient, no extra setup friction | — Pending |
| Tiptap JSON stored as JSONB | Portable, diffable, native Supabase support | — Pending |
| Seeded accounts for sharing demo | Avoids email invite complexity in timebox | — Pending |
| Next.js API Routes (no separate server) | Co-located, no reviewer setup beyond Vercel | — Pending |
| shadcn/ui component library | Accessible, Tailwind-compatible, no paid deps | — Pending |

## Cutline

**Minimum shippable:** Phases 0–4 = auth, editor, persistence, file import.
Sharing (Phase 5) is the first thing to cut partially if needed. Document in SUBMISSION.md.

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-06-07 after initialization*
