# PRD — Ajaia Docs

## 1. Overview
A lightweight collaborative document editor that lets users create, edit, share, and persist rich-text documents — shipped in a 4–6 hour timebox.

## 2. Problem Statement
Teams need a fast, no-friction way to create and share documents without the overhead of enterprise tooling setup. This tool should feel immediately usable with zero onboarding.

## 3. Goals
| Goal | Metric |
|------|--------|
| Ship a usable editor end-to-end | Create → Edit → Save → Reopen works fully |
| Demonstrate sharing model | Owner can share; recipient sees shared doc |
| File import works | .txt / .md file becomes an editable document |
| Persistence survives refresh | Docs reload with formatting intact |

## 4. Non-Goals
- Real-time multiplayer cursors (stretch only)
- Comments / suggestion mode
- Mobile-optimized layout
- Offline support
- Notifications / email invites

## 5. Users
**Scope:** Two seeded test accounts simulate the sharing flow.
- `alice@ajaia.com` — document owner persona
- `bob@ajaia.com` — document recipient persona

## 6. Core Features

### F1 — Document Management
- Create new blank document (auto-titled "Untitled Document")
- Rename document inline
- Delete document (owner only)
- List: "My Documents" + "Shared with Me" tabs

### F2 — Rich Text Editing
- Toolbar: Bold, Italic, Underline, H1/H2, Bullet list, Numbered list
- Auto-save every 3s on change (debounced)
- Manual save via Cmd/Ctrl+S
- Last saved timestamp shown in header

### F3 — File Upload / Import
- Upload `.txt` or `.md` file → converts to new editable document
- Upload `.docx` → extract plain text → new document
- Drag-and-drop supported on the dashboard
- Unsupported file types: show clear error toast

### F4 — Sharing
- Share modal: enter email of another user
- Permission options: View / Edit
- Shared doc appears in recipient's "Shared with Me" tab
- Badge on doc card: "Owner" vs "Shared"
- Revoke access (owner only)

### F5 — Persistence
- Supabase Postgres stores all documents and shares
- Content stored as Tiptap JSON (portable, diffable)
- RLS (Row Level Security) policies enforce access

## 7. Prioritization (MoSCoW)
| Feature | Priority |
|---------|----------|
| Create / Edit / Save | Must |
| Persistence + Reopen | Must |
| Basic rich text (B/I/U, lists, headings) | Must |
| Sharing model (grant + view) | Must |
| File upload (.txt/.md) | Must |
| Auth (mocked/seeded OK) | Must |
| .docx import | Should |
| Revoke sharing | Should |
| Auto-save | Should |
| Real-time collab | Won't (this timebox) |
| Comments | Won't (this timebox) |

## 8. Success Criteria
- Reviewer can sign in as Alice, create a doc, share with Bob
- Reviewer signs in as Bob, sees shared doc, opens and reads it
- File import produces a new editable document
- Hard refresh does not lose any document content
