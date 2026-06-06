# REQUIREMENTS.md — Ajaia Docs

*Derived from PRD.md, GEMINI.md, APP_FLOW.md, and TECH_STACK.md*

---

## v1 Requirements

### Authentication (AUTH)

- [ ] **AUTH-01**: User can log in with email/password via Supabase Auth
- [ ] **AUTH-02**: Session persists across page reloads (Supabase cookie-based)
- [ ] **AUTH-03**: Unauthenticated users accessing `/dashboard` or `/doc/[id]` are redirected to `/login`
- [ ] **AUTH-04**: Two seeded test accounts exist: `alice@ajaia.com` and `bob@ajaia.com`

### Document Management (DOC)

- [ ] **DOC-01**: User can create a new blank document (auto-titled "Untitled Document") from dashboard
- [ ] **DOC-02**: User can rename a document inline (click title → edit → blur/enter saves)
- [ ] **DOC-03**: User can delete their own document (owner only)
- [ ] **DOC-04**: Dashboard shows "My Documents" tab with all documents owned by the user
- [ ] **DOC-05**: Dashboard shows "Shared with Me" tab with documents shared to the user
- [ ] **DOC-06**: Each document card shows: title, last-updated time, and owner/shared badge

### Rich Text Editing (EDIT)

- [ ] **EDIT-01**: Editor toolbar supports: Bold, Italic, Underline, H1, H2, Bullet List, Numbered List
- [ ] **EDIT-02**: Document auto-saves every 3 seconds on content/title change (debounced)
- [ ] **EDIT-03**: User can manually save with Cmd/Ctrl+S
- [ ] **EDIT-04**: Header shows "Saved ✓" / "Saving..." status indicator
- [ ] **EDIT-05**: Document content (Tiptap JSON) survives hard page refresh (stored in Supabase JSONB)
- [ ] **EDIT-06**: Shared users with "Edit" permission can modify document content

### File Import (IMPORT)

- [ ] **IMPORT-01**: User can upload a `.txt` or `.md` file which converts to a new editable document
- [ ] **IMPORT-02**: User can upload a `.docx` file → plain text extracted → new editable document
- [ ] **IMPORT-03**: File upload supports drag-and-drop on dashboard
- [ ] **IMPORT-04**: Unsupported file types show an error toast: "Only .txt, .md, and .docx files are supported"
- [ ] **IMPORT-05**: Successful import redirects to the new document in the editor

### Sharing (SHARE)

- [ ] **SHARE-01**: Document owner can open Share Modal and enter another user's email
- [ ] **SHARE-02**: Owner can set permission: View (read-only) or Edit (can modify)
- [ ] **SHARE-03**: Shared document appears in recipient's "Shared with Me" tab after sharing
- [ ] **SHARE-04**: Share Modal shows current "People with access" list
- [ ] **SHARE-05**: Owner can revoke access from the Share Modal (removes from recipient's dashboard)
- [ ] **SHARE-06**: Supabase RLS policies enforce access — users can only read/write docs they own or have shares for

### Error Handling & UX (UX)

- [ ] **UX-01**: 403 page shown when user tries to access a document without permission
- [ ] **UX-02**: 404 page shown for non-existent documents
- [ ] **UX-03**: Toast notifications used throughout for success/error feedback (via Sonner)
- [ ] **UX-04**: "No user found with this email" inline error in Share Modal
- [ ] **UX-05**: Doc load failure shows error state with "Back to Dashboard" link

### Testing (TEST)

- [ ] **TEST-01**: Vitest configured and runnable with `npm test`
- [ ] **TEST-02**: Unit test for file-parser utility (txt, md, docx cases)
- [ ] **TEST-03**: API integration test for share permission guard (unauthorized access rejected)

### Deployment (DEPLOY)

- [ ] **DEPLOY-01**: App deployed to Vercel with all env vars set
- [ ] **DEPLOY-02**: Smoke test passes: create doc → share → import file → hard refresh → all persist

---

## v2 Requirements (Deferred)

- Real-time multiplayer cursors (WebSocket / Supabase Realtime)
- Comment threads / suggestion mode
- Email notifications for sharing
- Mobile-optimized layout
- Offline/PWA support
- .pptx / .pdf import
- Document version history

---

## Out of Scope

| Exclusion | Reason |
|-----------|--------|
| Real-time collaboration | Complexity not justified in 4–6h window; seeded sharing demo is sufficient |
| Email notifications | Seeded accounts make email invites unnecessary for demo |
| Mobile layout | Desktop reviewer flow only |
| Offline support | Supabase always-on is assumed for this assignment |
| tRPC / Prisma / Redux | Overkill for ~8 API routes and small client state |

---

## Traceability

| REQ-ID | Phase |
|--------|-------|
| AUTH-01 to AUTH-04 | Phase 1 |
| DOC-01 to DOC-06 | Phase 2 |
| EDIT-01 to EDIT-06 | Phase 3 |
| IMPORT-01 to IMPORT-05 | Phase 4 |
| SHARE-01 to SHARE-06 | Phase 5 |
| UX-01 to UX-05 | Phase 6 |
| TEST-01 to TEST-03 | Phase 6 |
| DEPLOY-01 to DEPLOY-02 | Phase 7 |
