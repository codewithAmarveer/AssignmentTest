# IMPLEMENTATION_PLAN.md

## Strategy
Time-boxed to 4–6 hours. Build vertically (full slice per feature) not horizontally. Ship the must-haves first, stop cleanly at the timebox.

---

## Phase Breakdown

### Phase 0 — Scaffold (30 min)
- [ ] `npx create-next-app@latest ajaia-docs --typescript --tailwind --app`
- [ ] Install deps: `@tiptap/react @tiptap/starter-kit @supabase/supabase-js @supabase/ssr sonner react-dropzone mammoth`
- [ ] Install shadcn/ui: `npx shadcn-ui@latest init` → add `button dialog input select`
- [ ] Set up Supabase project → copy env vars
- [ ] Run DB migrations (schema from BACKEND_STRUCTURE.md)
- [ ] Create seeded users via seed script
- [ ] Push to GitHub, connect Vercel

**GSD tasks:** `gsd task "Scaffold Next.js project"`, `gsd task "Set up Supabase schema + seed"`

---

### Phase 1 — Auth (30 min)
- [ ] `/app/login/page.tsx` — email/password form
- [ ] Supabase `signInWithPassword` + redirect to `/dashboard`
- [ ] Middleware: protect `/dashboard` and `/doc/[id]` routes
- [ ] `/lib/supabase/client.ts` and `server.ts`

**GSD tasks:** `gsd task "Login page + Supabase auth middleware"`

---

### Phase 2 — Dashboard + Document List (30 min)
- [ ] `GET /api/documents` → returns owned + shared
- [ ] `/app/dashboard/page.tsx` → two tabs (My Docs / Shared)
- [ ] `DocCard` component (title, updated time, badge)
- [ ] "New Document" button → POST → redirect

**GSD tasks:** `gsd task "Dashboard page + document list API"`

---

### Phase 3 — Editor (60 min) ← Core, most time here
- [ ] `GET /api/documents/[id]`
- [ ] `PATCH /api/documents/[id]`
- [ ] `/app/doc/[id]/page.tsx`
- [ ] `Editor` component wrapping Tiptap
  - StarterKit (bold, italic, underline, headings, lists)
  - `Underline` extension (separate from StarterKit)
- [ ] `Toolbar` component — buttons wired to Tiptap commands
- [ ] Inline title editing (controlled input)
- [ ] Auto-save: `useEffect` + debounce 3s on content/title change
- [ ] "Saved" / "Saving..." status in header

**GSD tasks:** `gsd task "Editor page with Tiptap + autosave"`

---

### Phase 4 — File Import (45 min)
- [ ] `POST /api/documents/import` — multipart, parse file, create doc
- [ ] `/lib/utils/file-parser.ts` — handle .txt, .md
- [ ] `UploadZone` component on dashboard (react-dropzone)
- [ ] Wire to import API → redirect to new doc
- [ ] Error toast for unsupported types

**GSD tasks:** `gsd task "File import API + upload zone UI"`

---

### Phase 5 — Sharing (45 min)
- [ ] `GET/POST /api/documents/[id]/share`
- [ ] `DELETE /api/documents/[id]/share/[shareId]`
- [ ] `GET /api/users/search`
- [ ] `ShareModal` component
- [ ] Wire "Share" button in editor header
- [ ] Dashboard: "Shared with Me" tab now populated
- [ ] RLS policies verified

**GSD tasks:** `gsd task "Share modal + sharing API + RLS"`

---

### Phase 6 — Polish + Tests (30 min)
- [ ] Error boundaries + 403 / 404 pages
- [ ] Toast notifications wired throughout
- [ ] `vitest` setup
- [ ] Test: file-parser util (unit)
- [ ] Test: share permission guard (API integration)
- [ ] README.md

**GSD tasks:** `gsd task "Error handling + tests + README"`

---

### Phase 7 — Deploy + Verify (15 min)
- [ ] Push final code → Vercel auto-deploys
- [ ] Set env vars in Vercel dashboard
- [ ] Smoke test: create doc, share, import file, refresh — all work
- [ ] Record Loom walkthrough

---

## GSD Usage Pattern
```bash
# Plan phase
gsd plan "Build Ajaia Docs — Phase 3: Editor"

# Execute task
gsd task "Tiptap editor with toolbar and autosave"

# Review / iterate
gsd review "Editor autosave logic"
```

---

## Risk / Mitigation
| Risk | Mitigation |
|------|-----------|
| Tiptap JSON ↔ Supabase JSONB mismatch | Test round-trip in Phase 3 before autosave |
| Supabase RLS blocks legitimate requests | Test each policy with both user accounts before Phase 5 |
| .docx parsing edge cases | Graceful fallback: extract raw text, show warning toast |
| Time overrun | Stop at Phase 5 (sharing). Phase 6 polish is cuttable. Note what's incomplete in README. |

---

## Cutline (if time runs out)
**Minimum shippable:** Phases 0–4 complete = editor, persistence, file import, auth.
Sharing (Phase 5) is the first thing to cut partially — implement grant access, skip revoke if needed.
Document that clearly in SUBMISSION.md.
