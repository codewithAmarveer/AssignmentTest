# FRONTEND_GUIDELINES.md

## Design Principles
1. **Clarity over decoration** — every element earns its place
2. **Familiar patterns** — feel like Google Docs lite, not a custom experiment
3. **Fast feedback** — every action has an immediate visual response

---

## Layout Structure
```
/dashboard
┌─────────────────────────────────────┐
│ Header: Logo + User avatar/logout   │
├─────────────────────────────────────┤
│ Tabs: My Documents | Shared with Me │
│ Action bar: [New Doc] [Upload File] │
│                                     │
│ Document Grid (cards)               │
│ ┌──────┐ ┌──────┐ ┌──────┐         │
│ │ Doc  │ │ Doc  │ │ Doc  │         │
│ └──────┘ └──────┘ └──────┘         │
└─────────────────────────────────────┘

/doc/[id]
┌─────────────────────────────────────┐
│ ← Back | [Title — editable] | Share │
│ Auto-save status (right)            │
├─────────────────────────────────────┤
│ Toolbar: B I U | H1 H2 | • 1.      │
├─────────────────────────────────────┤
│                                     │
│   Editor content area (centered,    │
│   max-w-3xl, white, shadow)         │
│                                     │
└─────────────────────────────────────┘
```

---

## Color Palette (Tailwind tokens)
| Role | Token | Hex |
|------|-------|-----|
| Background | `bg-gray-50` | #F9FAFB |
| Surface (cards, editor) | `bg-white` | #FFFFFF |
| Primary action | `bg-blue-600` | #2563EB |
| Primary hover | `bg-blue-700` | #1D4ED8 |
| Text primary | `text-gray-900` | #111827 |
| Text secondary | `text-gray-500` | #6B7280 |
| Border | `border-gray-200` | #E5E7EB |
| Destructive | `text-red-600` | #DC2626 |
| Success toast | green | sonner default |
| Error toast | red | sonner default |

---

## Typography
- Font: System font stack (no external font load needed for speed)
- Editor body: `text-base` (16px), `leading-relaxed`
- H1 in editor: `text-3xl font-bold`
- H2 in editor: `text-2xl font-semibold`
- Document title (header): `text-lg font-medium`, editable input, no visible border until focused

---

## Component Rules

### Document Card
- Show: title, last updated relative time, owner badge or "Shared" badge
- Hover: subtle shadow lift (`hover:shadow-md`)
- Click: entire card is clickable → navigate to editor
- Max title lines: 2 (truncate with ellipsis)

### Toolbar (Editor)
- Buttons: icon-only with Tailwind, active state = `bg-gray-200 rounded`
- Groups separated by a 1px vertical divider
- Sticky at top of editor area on scroll

### Share Modal
- Dialog (shadcn/ui `Dialog`)
- Input: email field + permission select (View / Edit) + Share button
- Below: "People with access" list — avatar initial + email + permission + Remove button
- Owner row: non-removable, labeled "Owner"

### Upload Zone
- Dashed border `border-dashed border-2 border-gray-300`
- On hover/drag-over: `border-blue-400 bg-blue-50`
- Label: "Drop .txt or .md file, or click to browse"
- Progress: simple spinner while uploading

---

## Interaction Patterns
| Action | Feedback |
|--------|----------|
| Save (auto) | "Saving..." → "Saved just now" in header |
| Save (manual Ctrl+S) | Same as above |
| Share success | Toast: "Shared with bob@ajaia.com" |
| Share fail (user not found) | Inline red text below email input |
| File import success | Redirect to new doc + Toast: "Imported successfully" |
| File type rejected | Toast error: "Only .txt and .md files are supported" |
| Delete doc | Confirmation dialog before delete |

---

## Accessibility
- All interactive elements keyboard-accessible
- Focus rings visible (`focus-visible:ring-2`)
- Modals trap focus
- Buttons have `aria-label` where icon-only

---

## File / Folder Conventions
```
/app
  /dashboard         → dashboard page
  /doc/[id]          → editor page
  /login             → login page
  /api/...           → API routes

/components
  /editor            → Tiptap wrapper, Toolbar
  /dashboard         → DocCard, UploadZone, ShareModal
  /ui                → shadcn primitives (Button, Dialog, Input...)

/lib
  /supabase          → client + server Supabase instances
  /utils             → helpers (debounce, file-parser, etc.)

/types
  index.ts           → Document, Share, User types
```
