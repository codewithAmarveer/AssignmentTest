# Roadmap: Ajaia Docs

## Overview

Build a lightweight Google Docs-lite editor end-to-end. The journey goes: project scaffold → authentication → dashboard + document management → rich text editing → file import → sharing → polish/tests → deploy. Each phase delivers a working vertical slice. Phases 4 and 5 can run in parallel after Phase 3 completes.

## Phases

**Phase Numbering:**
- Integer phases (0, 1, 2...): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

- [ ] **Phase 0: Scaffold & Setup** - Working Next.js app connected to Supabase with DB schema applied
- [ ] **Phase 1: Authentication** - Login/logout flow, middleware, seeded users
- [ ] **Phase 2: Dashboard & Document List** - Dashboard UI + document CRUD API
- [ ] **Phase 3: Rich Text Editor** - Tiptap editor with toolbar and autosave
- [ ] **Phase 4: File Import** - Upload zone + file parsing API
- [ ] **Phase 5: Sharing** - Share modal, API, RLS, recipient view
- [ ] **Phase 6: Polish & Tests** - Error pages, toasts, Vitest setup, tests
- [ ] **Phase 7: Deploy & Verify** - Vercel deploy, env vars, smoke test

## Phase Details

### Phase 0: Scaffold & Setup
**Goal**: Working Next.js 14 project with Supabase connected, dev server running, shadcn/ui initialized, and DB schema applied.
**Depends on**: Nothing (first phase)
**Requirements**: [foundational — enables all other phases]
**Success Criteria** (what must be TRUE):
  1. `npm run dev` starts without errors on localhost:3000
  2. Supabase dashboard shows `documents` and `shares` tables with RLS enabled
  3. `alice@ajaia.com` and `bob@ajaia.com` exist in Supabase Auth users
**Plans**: 3 plans

Plans:
- [ ] 00-01: Create Next.js 14 app with TypeScript and Tailwind, install all dependencies (Tiptap, Supabase, shadcn, mammoth, sonner, react-dropzone)
- [ ] 00-02: Initialize Supabase project, run DB schema migrations (documents, shares tables with RLS), create seeded users
- [ ] 00-03: Set up env vars, push to GitHub, connect Vercel

### Phase 1: Authentication
**Goal**: Users can log in with email/password and be redirected appropriately. Unauthenticated routes are protected.
**Depends on**: Phase 0
**Requirements**: [AUTH-01, AUTH-02, AUTH-03, AUTH-04]
**Success Criteria** (what must be TRUE):
  1. Visiting `/dashboard` while logged out redirects to `/login`
  2. Logging in as `alice@ajaia.com` successfully redirects to `/dashboard`
  3. Session persists across page reloads (cookie visible in DevTools)
**Plans**: 2 plans

Plans:
- [ ] 01-01: Create `/app/login/page.tsx` with email/password form → Supabase `signInWithPassword` → redirect to `/dashboard`. Create `/lib/supabase/client.ts` and `server.ts`.
- [ ] 01-02: Implement Next.js middleware to protect `/dashboard` and `/doc/[id]` routes — redirect unauthenticated users to `/login`

### Phase 2: Dashboard & Document List
**Goal**: Dashboard displays owned and shared documents in two tabs. Users can create and delete documents.
**Depends on**: Phase 1
**Requirements**: [DOC-01, DOC-02, DOC-03, DOC-04, DOC-05, DOC-06]
**Success Criteria** (what must be TRUE):
  1. Alice's dashboard shows her documents under "My Documents" tab
  2. Clicking "New Document" creates a record and redirects to the editor
  3. Deleting a document removes it from the list (owner only)
  4. Doc cards show title, last-updated timestamp, and Owner/Shared badge
**Plans**: 3 plans

Plans:
- [ ] 02-01: Build `GET /api/documents`, `POST /api/documents`, and `DELETE /api/documents/[id]` API routes
- [ ] 02-02: Build `/app/dashboard/page.tsx` with "My Documents" and "Shared with Me" tabs, `DocCard` component
- [ ] 02-03: Wire "New Document" button → POST → redirect to `/doc/[id]`. Inline rename via `PATCH /api/documents/[id]`.

### Phase 3: Rich Text Editor
**Goal**: Tiptap editor with formatting toolbar, inline title editing, autosave, and manual save. Content survives hard refresh.
**Depends on**: Phase 2
**Requirements**: [EDIT-01, EDIT-02, EDIT-03, EDIT-04, EDIT-05, EDIT-06]
**Success Criteria** (what must be TRUE):
  1. Toolbar buttons correctly toggle bold, italic, underline, headings, and list types
  2. After typing, "Saving..." appears, then "Saved ✓" within 4 seconds
  3. Hard refresh of `/doc/[id]` reloads the document with all formatting intact
  4. Edit-permission share recipient can modify content; view-only recipient cannot
  5. Renaming inline updates the document title in real time
**Plans**: 3 plans

Plans:
- [ ] 03-01: Build `GET /api/documents/[id]` and `PATCH /api/documents/[id]` with access guard (owner or share)
- [ ] 03-02: Build `/app/doc/[id]/page.tsx` with `Editor` component (Tiptap StarterKit + Underline) and `Toolbar` component
- [ ] 03-03: Implement inline title editing, autosave (useEffect + 3s debounce), manual save (Cmd/Ctrl+S), status indicator

### Phase 4: File Import
**Goal**: Users can drag/click to upload .txt, .md, or .docx files which become new editable documents.
**Depends on**: Phase 3
**Requirements**: [IMPORT-01, IMPORT-02, IMPORT-03, IMPORT-04, IMPORT-05]
**Success Criteria** (what must be TRUE):
  1. Dragging a `.txt` file onto the dashboard creates a new document and redirects to it in the editor
  2. Uploading a `.md` file produces a document with the markdown content as text
  3. Uploading a `.docx` file extracts readable text into a new document
  4. Dropping an unsupported file type shows an error toast
**Plans**: 2 plans

Plans:
- [ ] 04-01: Build `POST /api/documents/import` (multipart) and `/lib/utils/file-parser.ts` for .txt, .md, .docx
- [ ] 04-02: Build `UploadZone` component on dashboard using react-dropzone, wire to import API, redirect on success

### Phase 5: Sharing
**Goal**: Owner can share a document with another user by email, set permissions, and revoke access. Recipient sees document in "Shared with Me" tab.
**Depends on**: Phase 3
**Requirements**: [SHARE-01, SHARE-02, SHARE-03, SHARE-04, SHARE-05, SHARE-06]
**Success Criteria** (what must be TRUE):
  1. Alice shares doc with `bob@ajaia.com` (Edit) → Share Modal shows Bob in access list
  2. Bob logs in → doc appears in "Shared with Me" tab
  3. Bob can open and edit the doc (Edit permission)
  4. Alice revokes Bob's access → doc disappears from Bob's "Shared with Me" tab
  5. Bob attempting to access the doc URL directly after revoke gets a 403
**Plans**: 3 plans

Plans:
- [ ] 05-01: Build sharing APIs: `POST/GET /api/documents/[id]/share`, `DELETE /api/documents/[id]/share/[shareId]`, `GET /api/users/search`
- [ ] 05-02: Build `ShareModal` component: email input → search user → select View/Edit permission → Share button → access list
- [ ] 05-03: Wire "Share" button in editor header, verify shared docs appear in recipient dashboard, validate RLS policies

### Phase 6: Polish & Tests
**Goal**: Error pages, consistent toast notifications, Vitest setup, and key tests passing.
**Depends on**: Phase 4, Phase 5
**Requirements**: [UX-01, UX-02, UX-03, UX-04, UX-05, TEST-01, TEST-02, TEST-03]
**Success Criteria** (what must be TRUE):
  1. Accessing `/doc/[id]` without permission shows 403 page (not a blank screen)
  2. All major actions (create, save, share, import, delete) produce a toast notification
  3. `npm test` runs and all tests pass
  4. Share modal shows inline error for unknown email
**Plans**: 3 plans

Plans:
- [ ] 06-01: Add error boundaries, 403 page, 404 page. Wire doc load failure to error state with "Back to Dashboard" link.
- [ ] 06-02: Audit all API routes and UI interactions — wire Sonner toasts for all success/error states
- [ ] 06-03: Set up Vitest config. Write `file-parser.test.ts` (unit). Write `share-guard.test.ts` (API integration).

### Phase 7: Deploy & Verify
**Goal**: App live on Vercel, env vars configured, end-to-end smoke test passes.
**Depends on**: Phase 6
**Requirements**: [DEPLOY-01, DEPLOY-02]
**Success Criteria** (what must be TRUE):
  1. Vercel deployment URL loads the app without errors
  2. Smoke test completes successfully end-to-end on the deployed URL
**Plans**: 2 plans

Plans:
- [ ] 07-01: Push final code to GitHub → Vercel auto-deploys. Set all env vars in Vercel dashboard.
- [ ] 07-02: Run smoke test: sign in as Alice → create doc → share with Bob → import file → hard refresh → all persist. Write SUBMISSION.md.

## Progress

**Execution Order:**
Phases execute in order: 0 → 1 → 2 → 3 → (4 ‖ 5) → 6 → 7

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 0. Scaffold & Setup | 0/3 | Not started | - |
| 1. Authentication | 0/2 | Not started | - |
| 2. Dashboard & Doc List | 0/3 | Not started | - |
| 3. Rich Text Editor | 0/3 | Not started | - |
| 4. File Import | 0/2 | Not started | - |
| 5. Sharing | 0/3 | Not started | - |
| 6. Polish & Tests | 0/3 | Not started | - |
| 7. Deploy & Verify | 0/2 | Not started | - |

## Cutline

**Minimum shippable (if time runs out):** Phases 0–4 complete.
Sharing (Phase 5) is the first cut — implement grant-access, skip revoke if needed.
Document gaps clearly in SUBMISSION.md.
