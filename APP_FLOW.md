# APP_FLOW.md — Application Flow

## Screen Map
```
/login
  └── /dashboard
        ├── [My Documents tab]
        │     ├── New Document button → /doc/new (creates + redirects)
        │     ├── Upload File (drag or click)
        │     └── Doc Card → /doc/[id]
        ├── [Shared with Me tab]
        │     └── Doc Card → /doc/[id] (read or edit based on permission)
        └── /doc/[id]
              ├── Editor (Tiptap)
              ├── Rename (inline click on title)
              ├── Share button → Share Modal
              └── Back → /dashboard
```

---

## Flow 1 — New Document
```
Dashboard
  → Click "New Document"
  → POST /api/documents (creates record, returns id)
  → Redirect to /doc/[id]
  → Editor loads empty, cursor ready
  → User types / formats
  → Auto-save fires (3s debounce) → PATCH /api/documents/[id]
  → "Saved" indicator updates
```

## Flow 2 — Reopen Document
```
Dashboard
  → Click doc card
  → GET /api/documents/[id]
  → Editor loads with saved content (Tiptap JSON → rendered)
  → User continues editing
```

## Flow 3 — File Import
```
Dashboard
  → Drag .txt / .md file onto upload zone (or click to browse)
  → POST /api/documents/import (multipart)
  → Server parses file → creates document record
  → Redirect to /doc/[id] with content pre-filled
  → Toast: "Document imported successfully"
```

## Flow 4 — Share Document
```
/doc/[id] (owner only)
  → Click "Share" button
  → Share Modal opens
  → Enter email (e.g. bob@ajaia.com)
  → Select permission: View | Edit
  → Click "Share"
  → POST /api/documents/[id]/share
  → Success: Bob's email shown in "People with access" list
  → Bob logs in → sees doc in "Shared with Me" tab
```

## Flow 5 — Revoke Access
```
Share Modal → "People with access" list
  → Click "Remove" next to user
  → DELETE /api/documents/[id]/share/[shareId]
  → User removed from list
  → Bob no longer sees doc in dashboard
```

## Flow 6 — Auth (Seeded / Supabase)
```
/login
  → Email + password form
  → Supabase signInWithPassword
  → Redirect to /dashboard
  → Session persisted via Supabase cookie
```

---

## API Route Map
| Method | Route | Purpose |
|--------|-------|---------|
| POST | `/api/documents` | Create new document |
| GET | `/api/documents` | List user's documents |
| GET | `/api/documents/[id]` | Get single document |
| PATCH | `/api/documents/[id]` | Update title or content |
| DELETE | `/api/documents/[id]` | Delete document (owner) |
| POST | `/api/documents/import` | Import file → document |
| POST | `/api/documents/[id]/share` | Grant access |
| GET | `/api/documents/[id]/share` | List shares for doc |
| DELETE | `/api/documents/[id]/share/[shareId]` | Revoke access |
| GET | `/api/users/search?email=` | Find user by email for sharing |

---

## State Transitions — Document
```
[Draft: unsaved changes]
  → auto-save / Ctrl+S → [Saved]
  → navigate away with unsaved → warn dialog (optional, nice-to-have)
```

## Error States
| Scenario | Behavior |
|----------|----------|
| File type not supported | Toast: "Only .txt and .md files are supported" |
| Share email not found | Inline error: "No user found with this email" |
| Doc load fails | Error page with "Back to Dashboard" |
| Unauthenticated access | Redirect to /login |
| No permission on doc | 403 page |
