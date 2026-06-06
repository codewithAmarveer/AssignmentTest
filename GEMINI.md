# GEMINI.md — AI Context File

## Project
**Ajaia Docs** — A lightweight collaborative document editor (Google Docs-lite) built as a full-stack assignment.

## Role
You are an AI pair programmer helping build and maintain this project. Always prioritize:
1. Shipping working features over perfect abstractions
2. Clear, readable code over clever code
3. Consistent UX patterns throughout the app

## Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, Tiptap (rich text editor), Tailwind CSS
- **Backend**: Next.js API Routes (serverless)
- **DB**: Supabase (Postgres + Auth + Realtime)
- **Deployment**: Vercel

## Key Constraints
- No paid external dependencies for reviewers
- Must work end-to-end within a 4–6 hour build window
- Simulated multi-user sharing via seeded accounts is acceptable

## Core Entities
```
User        { id, email, name }
Document    { id, title, content (JSON/HTML), owner_id, created_at, updated_at }
Share       { id, document_id, shared_with_user_id, permission: 'view'|'edit' }
```

## What AI Should Help With
- Boilerplate: API routes, Supabase queries, type definitions
- Tiptap editor config and extension setup
- File parsing logic (.txt, .md, .docx)
- UI components consistent with the design system (Tailwind)
- Test scaffolding (Vitest / Jest)

## What AI Should NOT Do
- Auto-generate auth logic without review
- Pick libraries not in TECH_STACK.md
- Skip error handling in API routes
- Generate UI that diverges from FRONTEND_GUIDELINES.md

## Coding Conventions
- All API routes return `{ data, error }` shape
- Use `snake_case` for DB columns, `camelCase` for TS
- Components in `/components`, pages in `/app`
- Co-locate tests: `*.test.ts` next to source

<!-- GSD:project-start source:PROJECT.md -->
## Project

**PROJECT.md — Ajaia Docs**

A lightweight collaborative document editor (Google Docs-lite) built as a full-stack assignment. Users can create, edit, save, share, and import rich-text documents. The scope is intentionally narrow — ship a complete, demonstrable vertical slice within a 4–6 hour build window.

**Core Value:** **Create → Edit → Save → Share → Reopen** — the full document lifecycle, end-to-end, with no friction for the reviewer.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:STACK.md -->
## Technology Stack

Technology stack not yet documented. Will populate after codebase mapping or first phase.
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.agent/skills/`, `.agents/skills/`, `.cursor/skills/`, or `.github/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
