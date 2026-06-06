# BACKEND_STRUCTURE.md

## Architecture
Next.js API Routes (App Router) + Supabase Postgres. No separate backend service — keeps deployment and local setup simple.

---

## Database Schema

### `users` (managed by Supabase Auth — `auth.users`)
Extended via a public profile table:
```sql
create table public.profiles (
  id uuid references auth.users(id) primary key,
  email text not null,
  name text
);
```

### `documents`
```sql
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null default 'Untitled Document',
  content jsonb,                        -- Tiptap JSON
  owner_id uuid references auth.users(id) not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

### `shares`
```sql
create table public.shares (
  id uuid primary key default gen_random_uuid(),
  document_id uuid references public.documents(id) on delete cascade,
  shared_with uuid references auth.users(id) on delete cascade,
  permission text check (permission in ('view', 'edit')) default 'view',
  created_at timestamptz default now(),
  unique(document_id, shared_with)
);
```

---

## Row Level Security (RLS) Policies

### `documents`
```sql
-- Owner can do everything
create policy "owner_all" on documents
  for all using (owner_id = auth.uid());

-- Shared users can select
create policy "shared_select" on documents
  for select using (
    exists (
      select 1 from shares
      where shares.document_id = documents.id
      and shares.shared_with = auth.uid()
    )
  );

-- Shared edit users can update
create policy "shared_update" on documents
  for update using (
    exists (
      select 1 from shares
      where shares.document_id = documents.id
      and shares.shared_with = auth.uid()
      and shares.permission = 'edit'
    )
  );
```

### `shares`
```sql
-- Owner of the document can manage shares
create policy "owner_manage_shares" on shares
  for all using (
    exists (
      select 1 from documents
      where documents.id = shares.document_id
      and documents.owner_id = auth.uid()
    )
  );

-- Shared user can see their own share rows
create policy "shared_user_select" on shares
  for select using (shared_with = auth.uid());
```

---

## API Routes

All routes use the Supabase server client (reads session from cookie).
All responses: `{ data: T | null, error: string | null }`.

### `POST /api/documents`
- Creates blank document with `owner_id = current user`
- Returns `{ data: { id } }`

### `GET /api/documents`
- Returns owned docs + shared docs (separate query, combined with `source` flag)
- `source: 'owned' | 'shared'`

### `GET /api/documents/[id]`
- Validates user is owner OR has share record
- Returns full document (title + content)

### `PATCH /api/documents/[id]`
- Accepts `{ title?, content? }`
- Validates user is owner OR has `edit` permission
- Updates `updated_at`

### `DELETE /api/documents/[id]`
- Owner only
- Cascades: deletes shares

### `POST /api/documents/import`
- Multipart form: `file` field
- Server reads file, parses to plain text (or Tiptap JSON for .md)
- Creates document record, returns `{ data: { id } }`
- Max file size: 5MB

### `GET /api/documents/[id]/share`
- Owner only
- Returns list of `{ shareId, email, permission }`

### `POST /api/documents/[id]/share`
- Body: `{ email, permission }`
- Lookup user by email in `profiles`
- Insert share record
- Error if user not found or already shared

### `DELETE /api/documents/[id]/share/[shareId]`
- Owner only
- Deletes share record

### `GET /api/users/search?email=`
- Returns `{ id, email, name }` for exact email match
- Used client-side for sharing UI validation

---

## File Import Logic
```
/lib/utils/file-parser.ts

parseFile(buffer, filename, mimeType):
  .txt / .md → read as utf-8 string
              → wrap in basic Tiptap JSON paragraph nodes
  .docx      → mammoth.extractRawText()
              → same Tiptap JSON wrapping
  other      → throw UnsupportedFileTypeError
```

---

## Seeded Accounts
```
alice@ajaia.com / password: Test1234!
bob@ajaia.com   / password: Test1234!
```
Seed script: `/scripts/seed.ts` — run once against Supabase project.

---

## Environment Variables
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=     # server-side only (seed script, import route)
```
