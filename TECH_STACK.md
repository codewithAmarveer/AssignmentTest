# TECH_STACK.md

## Overview
Full-stack Next.js app with Supabase as the backend-as-a-service. Chosen for: fast setup, built-in auth, Postgres with RLS, and free tier reviewers can access without a paid account.

---

## Frontend
| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | Next.js 14 (App Router) | SSR + API routes in one repo, Vercel native |
| Language | TypeScript | Type safety, better DX |
| Rich Text Editor | **Tiptap v2** | Headless, extensible, good DX, actively maintained |
| Styling | Tailwind CSS v3 | Utility-first, fast iteration |
| UI Components | shadcn/ui | Accessible, unstyled base, Tailwind-compatible |
| File Upload | react-dropzone | Simple, battle-tested |
| State (client) | React useState / useContext | Scope is small; no Redux needed |
| HTTP Client | Native fetch (Next.js) | No extra dependency needed |
| Toast notifications | sonner | Lightweight, clean API |

## Backend
| Layer | Choice | Reason |
|-------|--------|--------|
| API | Next.js API Routes (App Router) | Co-located, no separate server |
| Auth | Supabase Auth | Free, email/password, session cookies |
| Database | Supabase Postgres | Managed Postgres, RLS, free tier |
| ORM / Query | Supabase JS client (`@supabase/supabase-js`) | Direct, typed, works with RLS |
| File parsing | `mammoth` (.docx), native Node (`fs`) for .txt/.md | No heavy deps |

## Infrastructure
| Layer | Choice | Reason |
|-------|--------|--------|
| Deployment | Vercel | Free tier, instant CI/CD from GitHub |
| DB Hosting | Supabase cloud (free tier) | No reviewer setup required |
| Env management | Vercel env vars | Standard |

## Testing
| Layer | Choice |
|-------|--------|
| Unit / Integration | Vitest |
| Test target | API route logic + share permission guard |

---

## Key Dependency Versions
```json
{
  "next": "14.x",
  "typescript": "5.x",
  "@tiptap/react": "2.x",
  "@tiptap/starter-kit": "2.x",
  "@supabase/supabase-js": "2.x",
  "@supabase/ssr": "0.x",
  "tailwindcss": "3.x",
  "react-dropzone": "14.x",
  "mammoth": "1.x",
  "sonner": "1.x",
  "vitest": "1.x"
}
```

---

## What Was Explicitly Rejected
| Option | Rejected Because |
|--------|-----------------|
| Prisma | Adds setup friction; Supabase client sufficient for this scope |
| PlanetScale / Neon | Reviewer would need account; Supabase free is simpler |
| Slate.js | Lower-level, more boilerplate than Tiptap |
| tRPC | Overhead not justified for ~8 API routes |
| Redux / Zustand | Overkill for this scope |
| Socket.io | Real-time collab is out of scope |
